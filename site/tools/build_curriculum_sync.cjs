'use strict';

// Generate pure declarative JSON curriculum packages and a versioned,
// SHA-256-verified (and optionally Ed25519-signed) manifest for automatic
// Android and web offline curriculum synchronization.
//
// Security & Google Play policy:
// - Outputs ONLY declarative JSON data (never executable JS or binaries).
// - Publishes ONLY approved student-facing Grade 9 & Grade 10 curriculum.
// - Preserves Grade 11/12 restrictions (Grade 12 = "development_in_progress").

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const prepareRecords = require('../assets/student-records.js');

const SOURCE_DIR = path.resolve(__dirname, '..');
const ACTIVE_GRADES = [9, 10];
const SCHEMA_VERSION = 1;
const MIN_APP_VERSION = '1.0.0';
const CLASSIC_SCRIPT_TAG = /<script(?: defer)? src="\.\/([^"?]+)(?:\?[^"<>]*)?"><\/script>/g;
const MATH_FILE = 'data/g9-clear-math.js';
const DIFFICULTY_FILE = 'data/problem-difficulty.js';

function sha256Hex(bufferOrString) {
  return crypto.createHash('sha256').update(bufferOrString).digest('hex');
}

function readSource(relPath) {
  return fs.readFileSync(path.join(SOURCE_DIR, relPath), 'utf8');
}

function loadVerifiedSourceData() {
  const html = readSource('index.html');
  const files = [...html.matchAll(CLASSIC_SCRIPT_TAG)].map(m => m[1]);
  const js = new Map(files.map(file => [file, readSource(file)]));

  const windowObj = {};
  const context = vm.createContext({ window: windowObj, console });
  for (const file of files.filter(f => f.startsWith('data/'))) {
    new vm.Script(js.get(file), { filename: file }).runInContext(context, { timeout: 5000 });
  }

  const classes = prepareRecords(windowObj);
  const fullCurriculum = windowObj.TRIGGLE_CURRICULUM;
  assert(fullCurriculum && Array.isArray(fullCurriculum.grades), 'Missing source TRIGGLE_CURRICULUM');

  const curriculum = {
    ...fullCurriculum,
    grades: fullCurriculum.grades.filter(row => ACTIVE_GRADES.includes(row.grade)),
  };

  // Extract Grade 9 clear-math declarative records
  const mathCode = js.get(MATH_FILE);
  const mathMatch = mathCode.match(/\bconst records=(\[[\s\S]*?\]);\r?\nconst texts=(\{[\s\S]*?\});\r?\nconst diagramLabels=/);
  assert(mathMatch, 'Grade 9 math source format changed');
  const g9MathRecords = JSON.parse(mathMatch[1]);

  // Extract difficulty metadata
  const diffCode = js.get(DIFFICULTY_FILE);
  const diffMatch = diffCode.match(/const metadata=(\{[\s\S]*?\n\});/);
  assert(diffMatch, 'Difficulty metadata format changed');
  const difficulty = JSON.parse(diffMatch[1]);

  // Extract video lessons (filtered to active grades)
  const rawVideos = JSON.parse(readSource('data/video-lessons.json'));
  const rawPlans = JSON.parse(readSource('data/video-production-plan.json'));

  return {
    classes,
    curriculum,
    g9MathRecords,
    difficulty,
    rawVideos,
    rawPlans,
    g9Ch5Overrides: windowObj.TriggleG9Ch5Overrides ? [...windowObj.TriggleG9Ch5Overrides] : [],
  };
}

function groupLessonsByChapter(classes, curriculum) {
  const lessons = new Map();
  const activeIds = new Map();
  const chapterMeta = [];

  for (const grade of ACTIVE_GRADES) {
    const gradeRow = curriculum.grades.find(row => row.grade === grade);
    assert(gradeRow, `Missing grade ${grade} in curriculum`);
    for (const chapter of gradeRow.chapters) {
      lessons.set(chapter.id, []);
      chapterMeta.push({ grade, chapter });
    }
    for (const item of classes[grade].items) {
      const chapter =
        gradeRow.chapters.find(row => (row.legacyQuestionIds || []).includes(item.id)) ||
        gradeRow.chapters.find(row => String(row.number) === String(item.chapter));
      assert(chapter, `Missing chapter mapping for ${item.id}`);
      lessons.get(chapter.id).push(item);
      activeIds.set(item.id, chapter.id);
    }
  }

  return { lessons, activeIds, chapterMeta };
}

function canonicalPayloadForSigning(manifestWithoutSig) {
  const clone = { ...manifestWithoutSig };
  delete clone.signature;
  return JSON.stringify(clone);
}

function assertDeclarativeSafety(jsonText, label) {
  assert(!/<script\b/i.test(jsonText), `${label}: forbidden <script tag detected`);
  assert(!/\bjavascript:/i.test(jsonText), `${label}: forbidden javascript: URI detected`);
  const parsed = JSON.parse(jsonText);
  assert(parsed && typeof parsed === 'object', `${label}: must parse as JSON object`);
  return parsed;
}

function buildCurriculumSync(outDir, options = {}) {
  const channel = options.channel || 'production';
  const withdrawnIds = Array.isArray(options.withdrawnIds) ? options.withdrawnIds : [];
  const withdrawnSet = new Set(withdrawnIds);
  const publishedAt = options.publishedAt || new Date().toISOString();
  const signingKeyPem = options.signingKeyPem || process.env.SAMACHEER_SYNC_SIGNING_KEY_PEM || '';

  const syncRoot = path.join(outDir, 'sync');
  const chaptersDir = path.join(syncRoot, 'chapters');
  fs.mkdirSync(chaptersDir, { recursive: true });

  const {
    classes,
    curriculum,
    g9MathRecords,
    difficulty,
    rawVideos,
    rawPlans,
    g9Ch5Overrides,
  } = loadVerifiedSourceData();

  const { lessons, activeIds, chapterMeta } = groupLessonsByChapter(classes, curriculum);

  const fileEntries = [];
  const writeDeclarativeJson = ({ id, relPath, kind, grade = null, chapterId = null, languages = ['en', 'ta'], data }) => {
    const text = JSON.stringify(data);
    assertDeclarativeSafety(text, relPath);
    const fullPath = path.join(syncRoot, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, text, 'utf8');
    const buf = Buffer.from(text, 'utf8');
    fileEntries.push({
      id,
      path: `sync/${relPath}`,
      sha256: sha256Hex(buf),
      bytes: buf.length,
      kind,
      grade,
      chapterId,
      languages,
    });
  };

  // 1. Curriculum metadata (Grades 9 & 10 only)
  writeDeclarativeJson({
    id: 'curriculum-meta',
    relPath: 'curriculum.json',
    kind: 'curriculum',
    data: {
      schemaVersion: SCHEMA_VERSION,
      curriculum,
    },
  });

  // 2. Per-chapter declarative curriculum bundles
  const gradeSummaries = {
    9: { status: 'released', chapters: [], totalQuestions: 0 },
    10: { status: 'released', chapters: [], totalQuestions: 0 },
    11: { status: 'restricted', chapters: [], totalQuestions: 0 },
    12: { status: 'development_in_progress', label: 'Development in progress', chapters: [], totalQuestions: 0 },
  };

  for (const { grade, chapter } of chapterMeta) {
    const rawItems = lessons.get(chapter.id) || [];
    const items = rawItems.filter(item => !withdrawnSet.has(item.id));
    const itemIdSet = new Set(items.map(i => i.id));
    const math = grade === 9 ? g9MathRecords.filter(r => itemIdSet.has(r.id)) : [];
    const filterDiff = obj =>
      Object.fromEntries(Object.entries(obj || {}).filter(([id]) => itemIdSet.has(id)));
    const chapterDifficulty = {
      entries: filterDiff(difficulty.entries),
      solutionReviews: filterDiff(difficulty.solutionReviews),
    };
    const overrides = chapter.id === 'g9-ch5' ? g9Ch5Overrides : undefined;

    writeDeclarativeJson({
      id: `chapter-${chapter.id}`,
      relPath: `chapters/${chapter.id}.json`,
      kind: 'chapter',
      grade,
      chapterId: chapter.id,
      data: {
        schemaVersion: SCHEMA_VERSION,
        grade,
        chapterId: chapter.id,
        title: chapter.title,
        items,
        math,
        overrides,
        difficulty: chapterDifficulty,
      },
    });

    gradeSummaries[grade].chapters.push({
      id: chapter.id,
      number: chapter.number,
      title: chapter.title,
      questionCount: items.length,
    });
    gradeSummaries[grade].totalQuestions += items.length;
  }

  // 3. Search indices (Grades 9 & 10)
  for (const grade of ACTIVE_GRADES) {
    const searchMap = Object.fromEntries(
      classes[grade].items
        .filter(item => !withdrawnSet.has(item.id))
        .map(item => [item.id, item.q])
    );
    writeDeclarativeJson({
      id: `search-g${grade}`,
      relPath: `search-g${grade}.json`,
      kind: 'search',
      grade,
      data: searchMap,
    });
  }

  // 4. Approved video references (Grades 9 & 10 only; media streamed on demand)
  const activeVideoLessons = (rawVideos.lessons || []).filter(v => activeIds.has(v.questionId) && !withdrawnSet.has(v.questionId));
  const activeVideoPlans = (rawPlans.plans || []).filter(v => activeIds.has(v.questionId) && !withdrawnSet.has(v.questionId)).map(({ questionId }) => ({ questionId }));
  writeDeclarativeJson({
    id: 'video-references',
    relPath: 'video-lessons.json',
    kind: 'media-index',
    data: {
      schemaVersion: SCHEMA_VERSION,
      lessons: activeVideoLessons,
      plans: activeVideoPlans,
    },
  });

  // Deterministic content hash across all files
  const combinedHash = sha256Hex(fileEntries.map(f => `${f.id}:${f.sha256}`).join('\n')).slice(0, 12);
  const datePrefix = publishedAt.slice(0, 10).replace(/-/g, '.');
  const curriculumVersion = options.curriculumVersion || `${datePrefix}-${combinedHash}`;

  const manifest = {
    product: 'Samacheer Maths',
    organization: 'VER labs',
    curriculumVersion,
    schemaVersion: SCHEMA_VERSION,
    minAppVersion: MIN_APP_VERSION,
    channel,
    publishedAt,
    languages: ['en', 'ta'],
    releaseVisibility: {
      grades: {
        '9': 'released',
        '10': 'released',
        '11': 'restricted',
        '12': 'development_in_progress',
      },
      grade12Notice: 'Development in progress',
      withdrawnIds,
    },
    grades: gradeSummaries,
    totals: {
      files: fileEntries.length,
      bytes: fileEntries.reduce((sum, f) => sum + f.bytes, 0),
      grade9Questions: gradeSummaries[9].totalQuestions,
      grade10Questions: gradeSummaries[10].totalQuestions,
    },
    files: fileEntries,
  };

  if (signingKeyPem) {
    const privateKey = crypto.createPrivateKey(signingKeyPem);
    const sig = crypto.sign(null, Buffer.from(canonicalPayloadForSigning(manifest), 'utf8'), privateKey);
    manifest.signature = {
      algorithm: 'Ed25519',
      keyId: options.keyId || 'verlabs-sync-2026-v1',
      value: sig.toString('base64'),
    };
  }

  const manifestPath = path.join(syncRoot, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  return { manifest, manifestPath, syncRoot };
}

function verifyCurriculumSync(outDir, options = {}) {
  const syncRoot = path.join(outDir, 'sync');
  const manifestPath = path.join(syncRoot, 'manifest.json');
  assert(fs.existsSync(manifestPath), `Missing manifest at ${manifestPath}`);
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  assert.equal(manifest.schemaVersion, SCHEMA_VERSION, 'Unsupported schemaVersion');
  assert(typeof manifest.curriculumVersion === 'string' && manifest.curriculumVersion.length > 0, 'Missing curriculumVersion');
  assert(typeof manifest.minAppVersion === 'string', 'Missing minAppVersion');
  assert(typeof manifest.publishedAt === 'string', 'Missing publishedAt');
  assert.deepEqual(manifest.languages, ['en', 'ta'], 'Expected bilingual en/ta');
  assert.equal(manifest.releaseVisibility?.grades?.['9'], 'released');
  assert.equal(manifest.releaseVisibility?.grades?.['10'], 'released');
  assert.equal(manifest.releaseVisibility?.grades?.['11'], 'restricted');
  assert.equal(manifest.releaseVisibility?.grades?.['12'], 'development_in_progress');
  assert(Array.isArray(manifest.files) && manifest.files.length >= 20, 'Incomplete manifest file roster');

  for (const entry of manifest.files) {
    assert(!entry.path.includes('..') && entry.path.startsWith('sync/'), `Unsafe path: ${entry.path}`);
    assert(entry.grade === null || entry.grade === 9 || entry.grade === 10, `Restricted grade in sync file: ${entry.id}`);
    const fullPath = path.join(outDir, entry.path);
    assert(fs.existsSync(fullPath), `Missing sync file: ${entry.path}`);
    const buf = fs.readFileSync(fullPath);
    assert.equal(buf.length, entry.bytes, `Byte size mismatch for ${entry.path}`);
    assert.equal(sha256Hex(buf), entry.sha256, `SHA-256 mismatch for ${entry.path}`);
    assertDeclarativeSafety(buf.toString('utf8'), entry.path);
  }

  if (options.publicKeyPem && manifest.signature) {
    const publicKey = crypto.createPublicKey(options.publicKeyPem);
    const ok = crypto.verify(
      null,
      Buffer.from(canonicalPayloadForSigning(manifest), 'utf8'),
      publicKey,
      Buffer.from(manifest.signature.value, 'base64')
    );
    assert(ok, 'Manifest Ed25519 signature verification failed');
  }

  return manifest;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const verifyFlag = args.includes('--verify');
  const positional = args.filter(a => !a.startsWith('--'));
  const target = positional[0];
  assert(target, 'Usage: node site/tools/build_curriculum_sync.cjs [--verify] PATH_TO_STAGED_SITE');
  const resolved = path.resolve(target);
  if (verifyFlag) {
    const m = verifyCurriculumSync(resolved);
    console.log(`VERIFIED sync manifest ${m.curriculumVersion}: ${m.totals.files} files, ${(m.totals.bytes / 1024).toFixed(1)} KB, G9=${m.totals.grade9Questions}, G10=${m.totals.grade10Questions}`);
  } else {
    const { manifest } = buildCurriculumSync(resolved);
    verifyCurriculumSync(resolved);
    console.log(`BUILT & VERIFIED sync manifest ${manifest.curriculumVersion}: ${manifest.totals.files} files, ${(manifest.totals.bytes / 1024).toFixed(1)} KB, G9=${manifest.totals.grade9Questions}, G10=${manifest.totals.grade10Questions}`);
  }
}

module.exports = { buildCurriculumSync, verifyCurriculumSync, canonicalPayloadForSigning, SCHEMA_VERSION, MIN_APP_VERSION };
