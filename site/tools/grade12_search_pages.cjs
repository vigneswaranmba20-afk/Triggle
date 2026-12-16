'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const section = 'class-12';
const overview = [
  ['Use inverse matrices and determinants to solve systems of linear equations. Work through consistency, rank and applications of simultaneous equations.', 'நேரியல் சமன்பாட்டுத் தொகுப்புகளைத் தீர்க்க நேர்மாறு அணிகளையும் அணிக்கோவைகளையும் பயன்படுத்துங்கள். தரம், ஒருங்கமைவு மற்றும் ஒருங்கமைச் சமன்பாடுகளின் பயன்பாடுகளைப் பயிலுங்கள்.'],
  ['Connect algebraic and polar forms of complex numbers on the Argand plane. Practise arguments, De Moivre’s theorem and roots.', 'ஆர்கண்ட் தளத்தில் கலப்பு எண்களின் இயற்கணித மற்றும் துருவ வடிவங்களைத் தொடர்புபடுத்துங்கள். வீச்சு, டி மாய்வரின் தேற்றம் மற்றும் மூலங்களைப் பயிலுங்கள்.'],
  ['Relate polynomial roots to coefficients and use transformations to form new equations. Examine how multiplicity and conjugate roots constrain solutions.', 'பல்லுறுப்புக்கோவையின் மூலங்களைக் கெழுக்களுடன் தொடர்புபடுத்தி, உருமாற்றங்கள் மூலம் புதிய சமன்பாடுகளை அமைக்கப் பயிலுங்கள். மூலங்களின் மடங்கு மற்றும் இணை மூலங்களையும் பாருங்கள்.'],
  ['Use restricted domains and principal values to distinguish an inverse trigonometric function from its original function. Practise identities with their range conditions.', 'கட்டுப்படுத்தப்பட்ட சார்பகங்களையும் முதன்மை மதிப்புகளையும் பயன்படுத்தி நேர்மாறு முக்கோணவியல் சார்புகளைப் புரிந்துகொள்ளுங்கள். வீச்சுக்கான நிபந்தனைகளுடன் முற்றொருமைகளைப் பயிலுங்கள்.'],
  ['Read the focus, directrix and axes of parabolas, ellipses and hyperbolas. Use their geometric conditions to find and interpret equations.', 'பரவளையம், நீள்வட்டம் மற்றும் அதிபரவளையத்தின் குவியம், இயக்குவரை, அச்சுகள் ஆகியவற்றைப் பயிலுங்கள். அவற்றின் வடிவியல் நிபந்தனைகளிலிருந்து சமன்பாடுகளைக் கண்டறியுங்கள்.'],
  ['Use dot and cross products to reason about angles, areas and volumes. Study equations and relative positions of lines and planes in space.', 'கோணங்கள், பரப்புகள் மற்றும் கனஅளவுகளைக் காண புள்ளிப் பெருக்கலையும் குறுக்குப் பெருக்கலையும் பயன்படுத்துங்கள். முப்பரிமாண வெளியில் கோடுகள் மற்றும் தளங்களின் சமன்பாடுகளையும் நிலைகளையும் பயிலுங்கள்.'],
  ['Interpret a derivative as a rate of change. Apply it to tangents, normals, increasing and decreasing intervals, and optimisation.', 'வகைக்கெழுவை மாற்ற வீதமாகப் புரிந்துகொள்ளுங்கள். தொடுகோடுகள், செங்குத்துக்கோடுகள், ஏறும் மற்றும் இறங்கும் இடைவெளிகள், பெருமம் மற்றும் சிறுமம் ஆகியவற்றுக்குப் பயன்படுத்துங்கள்.'],
  ['Use differentials to estimate changes and errors. When a function has several variables, differentiate with respect to one variable and keep the others fixed.', 'மாற்றங்களையும் பிழைகளையும் மதிப்பிட வகையீடுகளைப் பயன்படுத்துங்கள். பல மாறிகள் கொண்ட சார்பில் மற்ற மாறிகளை மாறிலிகளாகக் கொண்டு ஒரு மாறியைப் பொறுத்து வகையிடுங்கள்.'],
  ['Start with rectangle sums and definite integrals, then move to areas of bounded regions and volumes of revolution. Use intersections to choose the limits of integration.', 'செவ்வகக் கூட்டுத்தொகைகள் மற்றும் வரையறுத்த தொகையீடுகளிலிருந்து தொடங்கி, அடைபட்ட பகுதிகளின் பரப்புகளையும் சுழற்சிக் கனஅளவுகளையும் பயிலுங்கள். வெட்டுப்புள்ளிகளைக் கொண்டு தொகையீட்டு எல்லைகளைத் தேர்ந்தெடுங்கள்.'],
  ['Recognise the order and degree of differential equations. Practise first-order methods such as separation and integrating factors, and use initial conditions to fix arbitrary constants.', 'வகைக்கெழுச் சமன்பாட்டின் வரிசையையும் படியையும் கண்டறியுங்கள். மாறிகளைப் பிரித்தல், தொகையீட்டுக் காரணி போன்ற முறைகளைப் பயின்று, தொடக்க நிபந்தனைகளால் ஏதேச்சை மாறிலிகளைக் கண்டறியுங்கள்.'],
  ['Build probability distributions from random variables and use them to find means and variances. Practise identifying binomial and Poisson distributions.', 'சமவாய்ப்பு மாறிகளிலிருந்து நிகழ்தகவு பரவல்களை அமைத்துச் சராசரியையும் மாறுபாட்டையும் காணுங்கள். ஈருறுப்புப் பரவல் மற்றும் பாய்சான் பரவலை அடையாளம் காணப் பயிலுங்கள்.'],
  ['Use binary operations to test algebraic properties. Build truth tables and use logical connectives to decide whether statements are equivalent.', 'இருமச் செயலிகள் மூலம் இயற்கணிதப் பண்புகளை ஆராயுங்கள். மெய்மை அட்டவணைகளை அமைத்துத் தருக்க இணைப்பிகள் மூலம் கூற்றுகள் சமானமானவையா என்று கண்டறியுங்கள்.'],
];

function writeGrade12SearchPages(out, chapters, bank, publicUrl, escape, mirrorMeta) {
  assert.equal(chapters.length, overview.length, 'Grade 12 search overview coverage');
  const base = path.join(out, section);
  fs.mkdirSync(base);
  const paths = [section + '/'];
  const chapterPath = n => 'chapter-' + n + '/';
  function readerLink(prefix, fragment, language) {
    return prefix + 'g12-preview/?lang=' + language + '#' + fragment;
  }
  function write(file, route, title, description, content) {
    fs.writeFileSync(path.join(base, file), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${publicUrl}${route}">
${mirrorMeta}
<style>body{font:1rem/1.65 system-ui,sans-serif;margin:0;color:#202536;background:#fff}main{max-width:44rem;margin:auto;padding:1.5rem}h1,h2{line-height:1.3}a{color:#184489;text-underline-offset:.18em}li{margin-block:.5rem}a:focus-visible{outline:2px solid;outline-offset:3px}</style>
</head><body><main>${content}</main></body></html>\n`);
  }
  for (const {number, title} of chapters) {
    const entries = bank.filter(r => r.chapter === number && r.kind !== 'textbook-example');
    const [en, ta] = entries.some(r => r.locked)
      ? ['Teacher password required to open this chapter.', 'இந்த அத்தியாயத்தைத் திறக்க ஆசிரியரின் கடவுச்சொல் தேவை.']
      : overview[number - 1];
    const route = section + '/' + chapterPath(number);
    paths.push(route);
    const exercises = [...new Set(entries.map(r => r.exercise))];
    assert(exercises.length && exercises.every(ex => /^\d+\.\d+$/.test(ex)), `Invalid exercise links for chapter ${number}`);
    const chapter = 'chapter-' + number;
    fs.mkdirSync(path.join(base, chapterPath(number)));
    write(chapterPath(number) + 'index.html', route, `Class 12 Maths Chapter ${number} – ${title.en} | Samacheer Maths`, en,
      `<nav aria-label="Breadcrumb"><a href="../">Class 12 Mathematics</a></nav>
<h1>${number}. ${escape(title.en)}</h1><p>${escape(en)}</p>
<h2 lang="ta">${number}. ${escape(title.ta)}</h2><p lang="ta">${escape(ta)}</p>
<p><a href="${readerLink('../../',chapter,'en')}">Open chapter in English</a> · <a lang="ta" href="${readerLink('../../',chapter,'ta')}">தமிழில் அத்தியாயத்தைத் திறக்கவும்</a></p>
<h2>Textbook exercises <span lang="ta">· பாடநூல் பயிற்சிகள்</span></h2>
<ul>${exercises.map(ex => `<li><a href="${readerLink('../../','ex-'+ex,'en')}">Exercise ${ex}</a> · <a lang="ta" href="${readerLink('../../','ex-'+ex,'ta')}">பயிற்சி ${ex}</a></li>`).join('')}</ul>`);
  }
  const description = 'Samacheer Kalvi Class 12 Mathematics textbook exercises, explanations and public examination resources in English and Tamil.';
  write('index.html', paths[0], 'Class 12 Samacheer Maths Solutions | English and Tamil', description,
    `<nav aria-label="Breadcrumb"><a href="../">Samacheer Maths</a></nav>
<h1>Class 12 Samacheer Kalvi Mathematics</h1><p>${description}</p>
<p lang="ta">12 ஆம் வகுப்புச் சமச்சீர் கல்விக் கணிதப் பயிற்சிகள், தீர்வுகள் மற்றும் பொதுத்தேர்வுப் பயிற்சி தமிழிலும் ஆங்கிலத்திலும் கிடைக்கும்.</p>
<h2>Chapters <span lang="ta">· அத்தியாயங்கள்</span></h2>
<ol>${chapters.map(({number,title})=>`<li><a href="${chapterPath(number)}">${escape(title.en)} <span lang="ta">· ${escape(title.ta)}</span></a></li>`).join('')}</ol>
<p><a href="../exam-papers/?class=12&amp;mode=public">Class 12 public examination papers</a> · <a href="../video-lessons/">Visual lessons</a></p>`);
  return paths;
}

module.exports = {section, writeGrade12SearchPages};
