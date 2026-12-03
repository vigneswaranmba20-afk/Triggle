'use strict';

// Automatically builds site/data/video-showcase-catalog.js from the verified
// Grade 9 and Grade 10 concept data files in site/data/. Never fabricates
// videos, durations, or Tamil translations.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SITE_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(SITE_DIR, 'data', 'video-showcase-catalog.js');
const POSTERS_DIR = path.join(SITE_DIR, 'assets', 'video-posters');
const ALLOWED_R2_HOST = 'pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev';

// Active Grade 9 & 10 concept data sources (strictly excluding retired Grades 11–12).
const CONCEPT_SOURCES = [
  { grade: 9, chapterId: 'g9-ch5', file: 'data/g9-ch5-distance-concept.js', globalKey: 'TRIGGLE_G9_CH5_PATH' },
  { grade: 10, chapterId: 'g10-ch2', file: 'data/g10-ch2-concepts.js', globalKey: 'TRIGGLE_G10_CH2_PATH' },
  { grade: 10, chapterId: 'g10-ch3', file: 'data/g10-ch3-concepts.js', globalKey: 'TRIGGLE_G10_CH3_PATH' },
  { grade: 10, chapterId: 'g10-ch4', file: 'data/g10-ch4-concepts.js', globalKey: 'TRIGGLE_G10_CH4_PATH' },
  { grade: 10, chapterId: 'g10-ch5', file: 'data/g10-ch5-concepts.js', globalKey: 'TRIGGLE_G10_CH5_PATH' },
  { grade: 10, chapterId: 'g10-ch7', file: 'data/g10-ch7-concepts.js', globalKey: 'TRIGGLE_G10_CH7_PATH' },
];

// Concise, natural English & academic Tamil visual hooks authored for each verified video concept.
const VISUAL_SUMMARIES = {
  'g9-ch5-distance-formula': {
    aspect: '16:9',
    en: 'See how any two coordinate points form a right triangle so Pythagoras reveals the distance formula.',
    ta: 'இரு ஆயப் புள்ளிகள் எவ்வாறு செங்கோண முக்கோணத்தை உருவாக்கித் தொலைவு சூத்திரத்தைத் தருகின்றன என்பதைக் காணுங்கள்.'
  },
  'g10-ch2-ap-sum': {
    aspect: '9:16',
    en: 'Watch first and last terms pair into equal sums to unlock the arithmetic series formula.',
    ta: 'முதல் மற்றும் கடைசி உறுப்புகளை இணைக்கும்போது கூட்டுத்தொடர் தொகை சூத்திரம் எவ்வாறு உருவாகிறது என்பதைப் பாருங்கள்.'
  },
  'g10-ch2-gp-sum': {
    aspect: '9:16',
    en: 'Multiply a geometric series by its ratio and watch every middle term cancel away in one step.',
    ta: 'பெருக்குத்தொடரை அதன் பொது விகிதத்தால் பெருக்கி கழிக்கும்போது இடை உறுப்புகள் நீங்கும் அழகைப் பாருங்கள்.'
  },
  'g10-ch3-discriminant': {
    aspect: '9:16',
    en: 'Slide a parabola up and down to see why Δ = b² − 4ac decides two, one, or no real roots.',
    ta: 'பரவளையத்தை மேலும் கீழும் நகர்த்தி Δ = b² − 4ac எவ்வாறு மூலங்களின் தன்மையைத் தீர்மானிக்கிறது என்பதை அறிக.'
  },
  'g10-ch4-bpt-thales': {
    aspect: '9:16',
    en: 'Move a line parallel to a triangle’s base and observe why the side ratios always stay equal.',
    ta: 'முக்கோணத்தின் அடிப்பக்கத்திற்கு இணையான கோடு பக்கங்களை எப்போதும் சம விகிதத்தில் பிரிப்பதைக் காணுங்கள்.'
  },
  'g10-ch5-area-triangle': {
    aspect: '9:16',
    en: 'Follow the shoelace diagonals step by step to find the area of any triangle from its vertices.',
    ta: 'முனைப் புள்ளிகளின் ஆயத்தொலைவுகளிலிருந்து முக்கோணத்தின் பரப்பைக் காணும் குறுக்குப் பெருக்கல் முறையைப் பாருங்கள்.'
  },
  'g10-ch7-cylinder-surface-area': {
    aspect: '9:16',
    en: 'Unroll a cylinder’s curved wall into a 2πr × h rectangle and see why curved surface area equals 2πrh.',
    ta: 'உருளையின் வளைபரப்பை 2πr × h செவ்வகமாக விரித்துப் பார்த்து, 2πrh சூத்திரம் உருவாகும் விதத்தை உணருங்கள்.'
  },
  'g10-ch7-cone-slant-surface': {
    aspect: '9:16',
    en: 'Open a cone’s curved surface into a circular sector and connect slant height l to πrl.',
    ta: 'கூம்பின் வளைபரப்பை வட்டக்கோணப் பகுதியாக விரித்து, சாயுயரம் l மற்றும் πrl தொடர்பைப் புரிந்துகொள்ளுங்கள்.'
  },
  'g10-ch7-frustum-surface-volume': {
    aspect: '9:16',
    en: 'Slice the top off a cone to see the right triangle behind slant height, surface area, and volume.',
    ta: 'கூம்பின் மேற்பகுதியை வெட்டி இடைக்கண்டத்தின் சாயுயரம், புறப்பரப்பு மற்றும் கன அளவு அமைப்பைப் பாருங்கள்.'
  },
  'g10-ch7-volumes-cylinder-cone': {
    aspect: '9:16',
    en: 'Pour three identical cones into a matching cylinder to see why a cone holds exactly one-third the volume.',
    ta: 'சம ஆரம் மற்றும் உயரமுள்ள உருளையை நிரப்ப மூன்று கூம்புகள் தேவைப்படுவதன் மூலம் ⅓ கன அளவு தொடர்பைக் காணுங்கள்.'
  },
  'g10-ch7-combined-solids': {
    aspect: '9:16',
    en: 'Spot which faces remain exposed and which disappear inside when two 3D solids are joined.',
    ta: 'இரு திண்ம உருவங்கள் இணையும்போது எந்தப் பரப்புகள் வெளியில் தெரியும், எவை மறையும் என்பதைத் தெளிவாகப் பாருங்கள்.'
  },
  'g10-ch7-conversion-volume-conservation': {
    aspect: '9:16',
    en: 'Melt and recast a sphere into a cylinder to see why shape changes while total volume stays conserved.',
    ta: 'கோளத்தை உருக்கி உருளையாக மாற்றும்போது வடிவம் மாறினாலும் மொத்த கன அளவு மாறாமல் இருப்பதைக் காணுங்கள்.'
  },
};

function formatDuration(seconds) {
  const rounded = Math.round(Number(seconds) || 0);
  if (!rounded || rounded <= 0) return '';
  return `${Math.floor(rounded / 60)}:${String(rounded % 60).padStart(2, '0')}`;
}

function isoDuration(seconds) {
  const rounded = Math.round(Number(seconds) || 0);
  if (!rounded || rounded <= 0) return '';
  const m = Math.floor(rounded / 60);
  const s = rounded % 60;
  return m > 0 ? `PT${m}M${s}S` : `PT${s}S`;
}

function validateStreamUrl(src) {
  const u = new URL(src);
  assert.equal(u.protocol, 'https:', `Video URL must use HTTPS: ${src}`);
  assert.equal(u.hostname, ALLOWED_R2_HOST, `Unexpected video host: ${src}`);
  assert.ok(u.pathname.toLowerCase().endsWith('.mp4'), `Video URL must end with .mp4: ${src}`);
  return u.href;
}

function posterPaths(id, streamLang, hasBilingualPosters) {
  const base = hasBilingualPosters ? `${id}-${streamLang}` : id;
  const posterFile = `${base}.webp`;
  const cardFile = `${base}-card.webp`;
  assert.ok(fs.existsSync(path.join(POSTERS_DIR, posterFile)), `Missing poster: ${posterFile}`);
  assert.ok(fs.existsSync(path.join(POSTERS_DIR, cardFile)), `Missing card poster: ${cardFile}`);
  return {
    poster: `assets/video-posters/${posterFile}`,
    cardPoster: `assets/video-posters/${cardFile}`,
  };
}

function buildCatalog() {
  const sandbox = { window: {}, globalThis: {} };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(SITE_DIR, 'data', 'curriculum.js'), 'utf8'), sandbox);
  const curriculum = sandbox.TRIGGLE_CURRICULUM;
  vm.runInNewContext(fs.readFileSync(path.join(SITE_DIR, 'assets', 'media-language-policy.js'), 'utf8'), sandbox);
  const policy = sandbox.TriggleMediaLanguage;
  assert.ok(curriculum?.grades, 'Missing curriculum.js grades');

  const videos = [];
  for (const source of CONCEPT_SOURCES) {
    const filePath = path.join(SITE_DIR, source.file);
    vm.runInNewContext(fs.readFileSync(filePath, 'utf8'), sandbox);
    const pathData = sandbox[source.globalKey];
    assert.ok(Array.isArray(pathData?.stages), `Missing stages in ${source.file}`);

    const gradeEntry = curriculum.grades.find(g => g.grade === source.grade);
    const chapterEntry = gradeEntry?.chapters.find(c => c.id === source.chapterId);
    assert.ok(chapterEntry, `Missing curriculum chapter ${source.chapterId}`);

    pathData.stages.forEach((stage, idx) => {
      const media = policy.lessonVideo(stage);
      if (!media) return;

      const meta = VISUAL_SUMMARIES[stage.id];
      assert.ok(meta, `Missing VISUAL_SUMMARIES entry for verified video stage: ${stage.id}`);
      const posters = posterPaths(stage.id, media.language, Boolean(stage.localizedVideos?.ta && stage.video));
      const streams = {
        [media.language]: {
          src: validateStreamUrl(media.src),
          language: media.language,
          durationSeconds: Number(media.durationSeconds) || 0,
          durationLabel: formatDuration(media.durationSeconds),
          isoDuration: isoDuration(media.durationSeconds),
          ...posters,
        },
      };
      videos.push({
        id: stage.id,
        grade: source.grade,
        chapterId: source.chapterId,
        chapterNumber: Number(chapterEntry.number),
        chapterTitle: {
          en: chapterEntry.title.en,
          ta: chapterEntry.title.ta,
        },
        conceptIndex: idx,
        title: {
          en: stage.title.en,
          ta: stage.title.ta || stage.title.en,
        },
        summary: {
          en: meta.en,
          ta: meta.ta,
        },
        aspect: meta.aspect,
        streams,
      });
    });
  }

  const payload = {
    schemaVersion: 1,
    generatedFrom: CONCEPT_SOURCES.map(s => s.file),
    videos,
  };

  return '/* Auto-generated by site/tools/build_video_showcase_catalog.cjs from verified Grade 9 & 10 concept records.\n' +
    '   Do not hand-edit; run `node site/tools/build_video_showcase_catalog.cjs` after adding verified concept videos. */\n' +
    'window.TRIGGLE_VIDEO_CATALOG = ' + JSON.stringify(payload, null, 2) + ';\n';
}

if (require.main === module) {
  const output = buildCatalog();
  if (process.argv.includes('--check')) {
    assert.equal(fs.readFileSync(OUTPUT_PATH, 'utf8'), output,
      'site/data/video-showcase-catalog.js is out of sync. Run node site/tools/build_video_showcase_catalog.cjs');
    console.log('PASS: the video library matches the verified inventory and public narration policy');
  } else {
    fs.writeFileSync(OUTPUT_PATH, output, 'utf8');
    const parsed = vm.runInNewContext(output, { window: {} });
    console.log(`Wrote catalogue with ${parsed.videos.length} video lessons.`);
  }
}

module.exports = { buildCatalog };
