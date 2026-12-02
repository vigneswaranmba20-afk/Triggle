'use strict';

// Automatically extracts and verifies the Grade 9-10 student-facing video lesson
// catalog directly from repository concept modules. Emits:
//   1. site/data/video-showcase-catalog.json  (complete verified 12-lesson library, lazy-loaded)
//   2. site/data/video-spotlight-featured.js  (compact homepage featured + spotlight pick headers)
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const siteDir = path.resolve(__dirname, '..');
const jsonOutPath = path.join(siteDir, 'data/video-showcase-catalog.json');
const featuredOutPath = path.join(siteDir, 'data/video-spotlight-featured.js');

const SOURCES = [
  { grade: 9, chapterId: 'g9-ch5', file: 'data/g9-ch5-distance-concept.js', globalName: 'TRIGGLE_G9_CH5_PATH' },
  { grade: 10, chapterId: 'g10-ch2', file: 'data/g10-ch2-concepts.js', globalName: 'TRIGGLE_G10_CH2_PATH' },
  { grade: 10, chapterId: 'g10-ch3', file: 'data/g10-ch3-concepts.js', globalName: 'TRIGGLE_G10_CH3_PATH' },
  { grade: 10, chapterId: 'g10-ch4', file: 'data/g10-ch4-concepts.js', globalName: 'TRIGGLE_G10_CH4_PATH' },
  { grade: 10, chapterId: 'g10-ch5', file: 'data/g10-ch5-concepts.js', globalName: 'TRIGGLE_G10_CH5_PATH' },
  { grade: 10, chapterId: 'g10-ch7', file: 'data/g10-ch7-concepts.js', globalName: 'TRIGGLE_G10_CH7_PATH' },
];

const PRESENTATION = {
  'g9-ch5-distance-formula': {
    aspect: '16/9',
    motif: 'distance',
    summary: {
      en: 'See why the distance between two coordinate points comes directly from a right triangle.',
      ta: 'இரு புள்ளிகளுக்கு இடைப்பட்ட தொலைவு செங்கோண முக்கோணத்திலிருந்து எவ்வாறு பிறக்கிறது என்பதைப் பாருங்கள்.',
    },
  },
  'g10-ch2-ap-sum': {
    aspect: '9/16',
    motif: 'ap',
    summary: {
      en: 'Pair the first and last terms of an arithmetic progression to reveal the sum formula instantly.',
      ta: 'கூட்டுத்தொடரின் முதல், கடைசி உறுப்புகளை இணைத்து கூட்டுத்தொகை சூத்திரத்தைக் காணுங்கள்.',
    },
  },
  'g10-ch2-gp-sum': {
    aspect: '9/16',
    motif: 'gp',
    summary: {
      en: 'Watch shifted geometric terms line up and cancel cleanly to derive the G.P. sum shortcut.',
      ta: 'பெருக்குத்தொடர் உறுப்புகள் ஒன்றையொன்று நீக்கி சுருக்கமான சூத்திரத்தைத் தருவதைப் பாருங்கள்.',
    },
  },
  'g10-ch3-discriminant': {
    aspect: '9/16',
    motif: 'parabola',
    summary: {
      en: 'Slide a parabola vertically and watch Δ = b² − 4ac predict two, one, or zero real roots.',
      ta: 'பரவளையத்தை நகர்த்தி Δ = b² − 4ac மூலங்களின் தன்மையைக் கூறுவதைப் பாருங்கள்.',
    },
  },
  'g10-ch4-bpt-thales': {
    aspect: '9/16',
    motif: 'thales',
    summary: {
      en: 'Slide a parallel line across a triangle to see why both sides divide in identical proportions.',
      ta: 'முக்கோணத்தில் இணையான கோட்டை நகர்த்தி இரு பக்கங்களும் சம விகிதத்தில் பிரிவதை உணருங்கள்.',
    },
  },
  'g10-ch5-area-triangle': {
    aspect: '9/16',
    motif: 'triangle-area',
    summary: {
      en: 'Discover how coordinate trapeziums combine to give the exact area of any triangle.',
      ta: 'ஆயத்தொலைவுகளின் உதவியுடன் எந்த முக்கோணத்தின் பரப்பையும் எளிதாகக் கணக்கிடும் முறையைப் பாருங்கள்.',
    },
  },
  'g10-ch7-cylinder-surface-area': {
    aspect: '9/16',
    motif: 'cylinder',
    summary: {
      en: 'Unroll a 3D cylinder into a 2πr × h rectangle and two circular discs to see CSA and TSA come alive.',
      ta: 'உருளையின் வளைபரப்பை 2πr × h செவ்வகமாக விரித்து வளைபரப்பு, மொத்தப் புறப்பரப்பை நேரில் உணருங்கள்.',
    },
  },
  'g10-ch7-cone-slant-surface': {
    aspect: '9/16',
    motif: 'cone',
    summary: {
      en: 'Connect radius, height, and slant height to see why a cone unrolls into a circular sector.',
      ta: 'ஆரம், உயரம், சாயுயரம் ஆகியவற்றை இணைத்து கூம்பின் புறப்பரப்பு சூத்திரத்தைப் புரிந்துகொள்ளுங்கள்.',
    },
  },
  'g10-ch7-frustum-surface-volume': {
    aspect: '9/16',
    motif: 'frustum',
    summary: {
      en: 'Slice the top off a cone to derive the frustum’s slant height, surface area, and volume visually.',
      ta: 'கூம்பின் மேற்பகுதியை நீக்கி இடைக்கண்டத்தின் புறப்பரப்பு, கன அளவைக் காட்சியாக அறியுங்கள்.',
    },
  },
  'g10-ch7-volumes-cylinder-cone': {
    aspect: '9/16',
    motif: 'volume-ratio',
    summary: {
      en: 'See why three equal cones fill one matching cylinder and how scaling changes volume.',
      ta: 'சம அடிப்பரப்பும் உயரமும் கொண்ட மூன்று கூம்புகள் ஓர் உருளையை நிரப்புவதை நேரடியாகப் பாருங்கள்.',
    },
  },
  'g10-ch7-combined-solids': {
    aspect: '9/16',
    motif: 'combined',
    summary: {
      en: 'Distinguish exposed surface area from total volume when two 3D solids are joined together.',
      ta: 'இரு திண்மங்கள் இணையும்போது வெளிப்புறப் பரப்பும் மொத்த கன அளவும் எவ்வாறு மாறுகின்றன என்பதைப் பாருங்கள்.',
    },
  },
  'g10-ch7-conversion-volume-conservation': {
    aspect: '9/16',
    motif: 'conservation',
    summary: {
      en: 'Watch a solid melt and reshape while its total volume stays conserved through every step.',
      ta: 'ஒரு திண்மம் உருகி வேறு வடிவம் எடுக்கும்போது அதன் மொத்த கன அளவு மாறாமல் இருப்பதைப் பாருங்கள்.',
    },
  },
};

// Maintainable homepage featured configuration: edit featuredId or spotlightIds
// and run `node site/tools/build_video_showcase_catalog.cjs` to rotate featured videos.
const FEATURED_ID = 'g10-ch7-cylinder-surface-area';
const SPOTLIGHT_IDS = [
  'g10-ch7-cylinder-surface-area',
  'g10-ch2-gp-sum',
  'g10-ch2-ap-sum',
  'g10-ch3-discriminant',
];

function buildCatalog() {
  const win = {};
  const ctx = vm.createContext({ window: win, console });
  const run = rel => {
    const code = fs.readFileSync(path.join(siteDir, rel), 'utf8');
    new vm.Script(code, { filename: rel }).runInContext(ctx, { timeout: 5000 });
  };
  run('data/curriculum.js');
  for (const s of SOURCES) run(s.file);

  const lessons = [];
  const seen = new Set();
  for (const s of SOURCES) {
    const gradeObj = win.TRIGGLE_CURRICULUM.grades.find(g => g.grade === s.grade);
    assert(gradeObj, `Missing grade ${s.grade} in curriculum.js`);
    const ch = gradeObj.chapters.find(c => c.id === s.chapterId);
    assert(ch, `Missing chapter ${s.chapterId} in curriculum.js`);
    const pathObj = win[s.globalName];
    const stages = Array.isArray(pathObj?.stages) ? pathObj.stages : [];
    stages.forEach((stage, stageIndex) => {
      const tracks = {};
      if (stage?.video?.src && /^https:\/\/.+\.mp4$/i.test(stage.video.src)) {
        const lang = stage.video.language === 'ta' ? 'ta' : 'en';
        tracks[lang] = {
          src: stage.video.src,
          durationSeconds: Math.round((Number(stage.video.durationSeconds) || 0) * 100) / 100,
        };
        if (stage.video.title) tracks[lang].title = stage.video.title;
      }
      if (stage?.localizedVideos && typeof stage.localizedVideos === 'object') {
        for (const [k, v] of Object.entries(stage.localizedVideos)) {
          if (v?.src && /^https:\/\/.+\.mp4$/i.test(v.src) && (k === 'en' || k === 'ta')) {
            tracks[k] = {
              src: v.src,
              durationSeconds: Math.round((Number(v.durationSeconds) || 0) * 100) / 100,
            };
            if (v.title) tracks[k].title = v.title;
          }
        }
      }
      const langs = Object.keys(tracks).sort();
      if (!langs.length) return;
      assert(!seen.has(stage.id), `Duplicate video stage id: ${stage.id}`);
      seen.add(stage.id);
      const meta = PRESENTATION[stage.id] || {
        aspect: '9/16',
        motif: 'cylinder',
        summary: { en: stage.title?.en || '', ta: stage.title?.ta || stage.title?.en || '' },
      };
      lessons.push({
        id: stage.id,
        grade: s.grade,
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitle: { en: ch.title.en, ta: ch.title.ta },
        stageIndex,
        title: { en: stage.title?.en || stage.id, ta: stage.title?.ta || stage.title?.en || stage.id },
        summary: meta.summary,
        aspect: meta.aspect,
        motif: meta.motif,
        languages: langs,
        tracks,
      });
    });
  }

  assert(lessons.some(l => l.id === FEATURED_ID), `Featured video ${FEATURED_ID} not found`);
  for (const id of SPOTLIGHT_IDS) assert(lessons.some(l => l.id === id), `Spotlight video ${id} not found`);

  const gradeCounts = {};
  for (const l of lessons) gradeCounts[l.grade] = (gradeCounts[l.grade] || 0) + 1;

  return {
    schemaVersion: 1,
    featuredId: FEATURED_ID,
    spotlightIds: SPOTLIGHT_IDS,
    totalLessons: lessons.length,
    totalRecordings: lessons.reduce((n, l) => n + l.languages.length, 0),
    tamilLessons: lessons.filter(l => l.languages.includes('ta')).length,
    gradeCounts,
    lessons,
  };
}

function serializeFeaturedJs(catalog) {
  const base = 'https://pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev/trace-videos/';
  const feat = catalog.lessons.find(l => l.id === catalog.featuredId) || catalog.lessons[0];
  const picks = catalog.spotlightIds.map(id => catalog.lessons.find(l => l.id === id)).filter(Boolean);
  const compact = {
    f: catalog.featuredId,
    n: catalog.totalLessons,
    gc: catalog.gradeCounts,
    b: base,
    feat: [
      feat.id, feat.grade, feat.chapterId, feat.chapterNumber, [feat.chapterTitle.en, feat.chapterTitle.ta],
      feat.stageIndex, [feat.title.en, feat.title.ta], [feat.summary.en, feat.summary.ta], feat.aspect, feat.motif,
      Object.fromEntries(Object.entries(feat.tracks).map(([k, v]) => [k, [v.src.startsWith(base) ? v.src.slice(base.length) : v.src, v.durationSeconds]])),
    ],
    p: picks.map(x => [
      x.id, x.grade, x.chapterNumber, [x.title.en, x.title.ta], x.languages,
      Math.round(x.tracks.en?.durationSeconds || Object.values(x.tracks)[0]?.durationSeconds || 0),
    ]),
  };
  return '/* Auto-generated by site/tools/build_video_showcase_catalog.cjs. */\n' +
    '(()=>{"use strict";const r=' + JSON.stringify(compact) + ',x=r.feat,tracks={};' +
    'for(const[k,v]of Object.entries(x[10]))tracks[k]={src:v[0].startsWith("https://")?v[0]:r.b+v[0],durationSeconds:v[1]};' +
    'const featured=Object.freeze({id:x[0],grade:x[1],chapterId:x[2],chapterNumber:x[3],chapterTitle:{en:x[4][0],ta:x[4][1]},stageIndex:x[5],title:{en:x[6][0],ta:x[6][1]},summary:{en:x[7][0],ta:x[7][1]},aspect:x[8],motif:x[9],languages:Object.keys(tracks).sort(),tracks});' +
    'const picks=r.p.map(p=>Object.freeze({id:p[0],grade:p[1],chapterNumber:p[2],title:{en:p[3][0],ta:p[3][1]},languages:p[4],durationSeconds:p[5]}));' +
    'window.TRIGGLE_VIDEO_SPOTLIGHT=Object.freeze({featuredId:r.f,totalLessons:r.n,gradeCounts:r.gc,featured,picks});})();\n';
}

if (require.main === module) {
  const catalog = buildCatalog();
  const jsonText = JSON.stringify(catalog, null, 2) + '\n';
  const jsText = serializeFeaturedJs(catalog);
  if (process.argv.includes('--check')) {
    assert.equal(fs.existsSync(jsonOutPath) ? fs.readFileSync(jsonOutPath, 'utf8') : '', jsonText, 'site/data/video-showcase-catalog.json out of sync');
    assert.equal(fs.existsSync(featuredOutPath) ? fs.readFileSync(featuredOutPath, 'utf8') : '', jsText, 'site/data/video-spotlight-featured.js out of sync');
    console.log(`PASS video showcase catalog synced (${catalog.totalLessons} concepts, ${catalog.totalRecordings} recordings)`);
  } else {
    fs.writeFileSync(jsonOutPath, jsonText, 'utf8');
    fs.writeFileSync(featuredOutPath, jsText, 'utf8');
    console.log(`Wrote catalog JSON & spotlight JS (${catalog.totalLessons} concepts, ${catalog.totalRecordings} recordings)`);
  }
}

module.exports = { buildCatalog, serializeFeaturedJs };
