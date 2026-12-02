'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');

const tamil = /\p{Script=Tamil}/u;
const normalize = text => text.normalize('NFC').replace(/[−–]/gu, '-').replace(/\s+/gu, ' ').trim();
const predicates = /[\p{L}\p{M}]+/gu;
const animate = /(?:கிறார்கள்|கின்றனர்|ள்ளார்கள்|ள்ளனர்|ஆனார்கள்|ஆயினர்)$/u;
const inanimate = /(?:கிறது|கின்றது|கின்றன|ள்ளது|ள்ளன|ஆகும்|ஆனது)$/u;
const signedValues = /[+-]?\s*\d+(?:\.\d+)?/gu;
const relations = /[≤≥<>=≠]|விடக்?\s*(?:குறைவாக|அதிகமாக)|(?:மிகாமல்|குறைந்தது|அதிகபட்சம்)/gu;

function agreement(text) {
  const words = text.match(predicates) ?? [];
  return [words.filter(word => animate.test(word)).length, words.filter(word => inanimate.test(word)).length];
}

const signature = (value, pattern) => (value.match(pattern) ?? []).map(token => token.replace(/\s+/gu, ''));

function screen(reference, candidate) {
  const original = normalize(reference);
  const proposed = normalize(candidate);
  const flags = [];
  if (!tamil.test(proposed)) flags.push('missing_tamil');
  const [animateBefore, inanimateBefore] = agreement(original);
  const [animateAfter, inanimateAfter] = agreement(proposed);
  if ((animateAfter > animateBefore && inanimateAfter < inanimateBefore) ||
      (animateAfter < animateBefore && inanimateAfter > inanimateBefore)) flags.push('predicate_agreement_shift');
  if (String(signature(original, signedValues)) !== String(signature(proposed, signedValues))) flags.push('signed_quantity');
  if (String(signature(original, relations)) !== String(signature(proposed, relations))) flags.push('mathematical_relation');
  return flags;
}

// No sources or subject phrases are reused from the frozen Mensuration benchmark.
const heldOut = [
  ['g9-sets', 'இரு கணங்களின் சேர்ப்பில் எட்டு உறுப்புகள் உள்ளன.', 'இரு கணங்களின் சேர்ப்பில் எட்டு உறுப்புகள் உள்ளார்கள்.', 'predicate_agreement_shift'],
  ['g9-algebra', 'இந்தக் கோவையில் இரண்டு காரணிகள் உள்ளன.', 'இந்தக் கோவையில் இரண்டு காரணிகள் உள்ளனர்.', 'predicate_agreement_shift'],
  ['g9-coordinate-negative', 'புள்ளியின் x ஆயம் −4 ஆகும்.', 'புள்ளியின் x ஆயம் 4 ஆகும்.', 'signed_quantity'],
  ['g10-probability-bound', 'நிகழ்தகவுக்கு P(A) ≤ 1 பொருந்தும்.', 'நிகழ்தகவுக்கு P(A) ≥ 1 பொருந்தும்.', 'mathematical_relation'],
  ['g10-geometry-quantity', 'இரு ஆரங்களும் 12 செ.மீ. நீளமுடையவை.', 'இரு ஆரங்களும் 21 செ.மீ. நீளமுடையவை.', 'signed_quantity'],
  ['g10-statistics-animate', 'நான்கு மாணவர்கள் தரவுகளைச் சேகரிக்கிறார்கள்.', 'நான்கு மாணவர்கள் தரவுகளைச் சேகரிக்கிறது.', 'predicate_agreement_shift'],
  ['g9-tamil-control', 'மாணவர்கள் புள்ளிகளைக் குறிக்கிறார்கள்.', 'மாணவர்கள் புள்ளிகளை வரைபடத்தில் குறிக்கிறார்கள்.', null],
  ['g10-sign-control', 'x = −6 என்ற மதிப்பு கிடைக்கிறது.', 'x = -6 என்ற மதிப்பைப் பெறுகிறோம்.', null],
  ['g10-inequality-control', 'இங்கு 0 ≤ p ≤ 1 ஆகும்.', 'எனவே 0≤p≤1 ஆகும்.', null],
  ['g9-inanimate-control', 'வரைபடத்தில் மூன்று புள்ளிகள் உள்ளன.', 'மூன்று புள்ளிகள் வரைபடத்தில் உள்ளன.', null],
  ['g10-case-control', 'இரு நிகழ்ச்சிகளுக்குப் பொதுவான விளைவுகள் இல்லை.', 'இரு நிகழ்ச்சிகளிலும் பொதுவான விளைவுகள் இல்லை.', null],
  ['g9-nfc-control', 'கணத்தில் ஐந்து உறுப்புகள் உள்ளன.', 'கணத்தில் ஐந்து உறுப்புகள் உள்ளன.'.normalize('NFD'), null]
];

function run(pilotDirectory) {
  const controls = heldOut.map(([id, reference, candidate, expected]) => {
    const flags = screen(reference, candidate);
    assert.deepEqual(flags, expected ? [expected] : [], id);
    return {id, expected, flags};
  });
  const report = {heldOut: {cases: controls.length, classificationCorrect: controls.length, controls}, original: null};
  if (pilotDirectory) {
    const benchmark = require(path.resolve(pilotDirectory, 'docs/trace/tamil-validation-pilot/benchmark.json'));
    const prompts = new Map(benchmark.sourceFiles.flatMap(file => require(path.resolve(pilotDirectory, file.path)).items.map(row => [row.id, row.textbookPrompt.ta])));
    const cases = benchmark.recipes.flatMap(recipe => {
      const reference = prompts.get(recipe.id);
      return Object.entries(recipe.mutations).map(([kind,[from,to]]) => ({kind, flags: screen(reference, reference.replace(from, to))}));
    });
    const grammar = cases.filter(row => row.kind === 'grammar');
    const cleanAndFormat = benchmark.recipes.flatMap(recipe => {
      const reference = prompts.get(recipe.id);
      return [screen(reference, reference),screen(reference, (' '+reference+' ').normalize('NFD'))];
    });
    assert.equal(grammar.length, 10);
    assert.ok(cleanAndFormat.every(flags => flags.length === 0));
    assert.ok(grammar.every(row => row.flags.includes('predicate_agreement_shift')));
    report.original = {grammarCases: grammar.length, grammarFlagged: grammar.length, cleanAndFormattingFlagged: 0};
  }
  return report;
}

if (require.main === module) console.log(JSON.stringify(run(process.argv[2]), null, 2));
module.exports = {screen, run};
