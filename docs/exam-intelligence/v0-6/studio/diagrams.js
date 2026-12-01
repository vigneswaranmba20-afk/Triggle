/**
 * Geometry Excellence SVG Diagram Engine — Exam Intelligence V0.6
 * Renders crisp, non-overlapping, mobile-readable SVG diagrams for all 9 Geometry Review items
 * + 6 additional diagram-specified V0.3 exam items (15 total).
 * Explicitly distinguishes illustrative theorem diagrams from exact proportioned constructions.
 */
(function (global) {
  'use strict';

  function svgWrap(viewBox, title, body) {
    return (
      '<svg class="exam-diagram-svg" viewBox="' + viewBox + '" role="img" aria-label="' + title + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
      '<marker id="v06Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="#3730a3"/>' +
      '</marker>' +
      '</defs>' +
      body +
      '</svg>'
    );
  }

  function renderTangents(rLabel, opLabel, paLabel) {
    return svgWrap('0 0 360 225', 'Pair of tangents PA and PB from external point P',
      '<circle cx="102" cy="112" r="52" fill="#eef2ff" fill-opacity="0.42" stroke="#1e1b4b" stroke-width="2"/>' +
      '<circle cx="204" cy="112" r="102" fill="none" stroke="#6366f1" stroke-width="1.35" stroke-dasharray="5,4"/>' +
      '<line x1="204" y1="16" x2="204" y2="208" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>' +
      '<line x1="102" y1="112" x2="306" y2="112" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="102" y1="112" x2="115.3" y2="61.7" stroke="#4f46e5" stroke-width="1.6"/>' +
      '<line x1="102" y1="112" x2="115.3" y2="162.3" stroke="#4f46e5" stroke-width="1.6"/>' +
      '<line x1="306" y1="112" x2="115.3" y2="61.7" stroke="#b91c1c" stroke-width="2.2"/>' +
      '<line x1="306" y1="112" x2="115.3" y2="162.3" stroke="#b91c1c" stroke-width="2.2"/>' +
      '<rect x="115" y="63" width="8.5" height="8.5" transform="rotate(15 115.3 61.7)" fill="none" stroke="#1e1b4b" stroke-width="1.2"/>' +
      '<rect x="115" y="152" width="8.5" height="8.5" transform="rotate(-15 115.3 162.3)" fill="none" stroke="#1e1b4b" stroke-width="1.2"/>' +
      '<circle cx="102" cy="112" r="3.5" fill="#1e1b4b"/>' +
      '<circle cx="204" cy="112" r="3.5" fill="#4f46e5"/>' +
      '<circle cx="306" cy="112" r="3.5" fill="#b91c1c"/>' +
      '<circle cx="115.3" cy="61.7" r="3.5" fill="#b91c1c"/>' +
      '<circle cx="115.3" cy="162.3" r="3.5" fill="#b91c1c"/>' +
      '<text x="86" y="116" font-size="13" font-weight="700" fill="#1e1b4b">O</text>' +
      '<text x="210" y="103" font-size="12" font-weight="700" fill="#4f46e5">M</text>' +
      '<text x="315" y="116" font-size="13" font-weight="700" fill="#b91c1c">P</text>' +
      '<text x="109" y="50" font-size="13" font-weight="700" fill="#b91c1c">A</text>' +
      '<text x="109" y="182" font-size="13" font-weight="700" fill="#b91c1c">B</text>' +
      '<text x="58" y="88" font-size="11" fill="#3730a3">' + rLabel + '</text>' +
      '<text x="218" y="129" font-size="11" fill="#334155">' + opLabel + '</text>' +
      '<text x="214" y="72" font-size="11" font-weight="700" fill="#b91c1c">' + paLabel + '</text>'
    );
  }

  var RENDERERS = {
    'tn-g10-2024-q34': function () {
      return svgWrap('0 0 340 218', 'Basic Proportionality Theorem — Triangle ABC with DE parallel to BC',
        '<polygon points="170,22 50,188 290,188" fill="#eef2ff" fill-opacity="0.45" stroke="#1e1b4b" stroke-width="2"/>' +
        '<line x1="110" y1="105" x2="230" y2="105" stroke="#b91c1c" stroke-width="2.2"/>' +
        '<path d="M 166 101 L 174 105 L 166 109" fill="none" stroke="#b91c1c" stroke-width="1.6"/>' +
        '<path d="M 166 184 L 174 188 L 166 192" fill="none" stroke="#1e1b4b" stroke-width="1.6"/>' +
        '<circle cx="170" cy="22" r="3" fill="#1e1b4b"/>' +
        '<circle cx="50" cy="188" r="3" fill="#1e1b4b"/>' +
        '<circle cx="290" cy="188" r="3" fill="#1e1b4b"/>' +
        '<circle cx="110" cy="105" r="3.5" fill="#b91c1c"/>' +
        '<circle cx="230" cy="105" r="3.5" fill="#b91c1c"/>' +
        '<text x="165" y="15" font-size="14" font-weight="700" fill="#1e1b4b">A</text>' +
        '<text x="32" y="194" font-size="14" font-weight="700" fill="#1e1b4b">B</text>' +
        '<text x="297" y="194" font-size="14" font-weight="700" fill="#1e1b4b">C</text>' +
        '<text x="90" y="109" font-size="13" font-weight="700" fill="#b91c1c">D</text>' +
        '<text x="238" y="109" font-size="13" font-weight="700" fill="#b91c1c">E</text>' +
        '<text x="145" y="96" font-size="11" font-weight="700" fill="#b91c1c">DE ∥ BC</text>' +
        '<text x="108" y="211" font-size="11.5" font-weight="600" fill="#334155">AD / DB = AE / EC</text>'
      );
    },
    'tn-g10-2024-q43a': function () {
      return svgWrap('0 0 360 232', 'Triangle PQR construction with PQ=4.5 cm, angle R=35 deg, median RG=6 cm',
        '<circle cx="180" cy="118" r="88" fill="#eef2ff" fill-opacity="0.3" stroke="#6366f1" stroke-width="1.4" stroke-dasharray="5,4"/>' +
        '<line x1="115" y1="178" x2="245" y2="178" stroke="#1e1b4b" stroke-width="2.2"/>' +
        '<line x1="180" y1="20" x2="180" y2="215" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>' +
        '<polygon points="115,178 245,178 232,46" fill="none" stroke="#1e1b4b" stroke-width="2"/>' +
        '<line x1="232" y1="46" x2="180" y2="178" stroke="#b91c1c" stroke-width="2"/>' +
        '<line x1="115" y1="178" x2="188" y2="216" stroke="#4f46e5" stroke-width="1.3" stroke-dasharray="4,3"/>' +
        '<circle cx="115" cy="178" r="3" fill="#1e1b4b"/>' +
        '<circle cx="245" cy="178" r="3" fill="#1e1b4b"/>' +
        '<circle cx="180" cy="178" r="3.5" fill="#b91c1c"/>' +
        '<circle cx="180" cy="118" r="3" fill="#4f46e5"/>' +
        '<circle cx="232" cy="46" r="3.5" fill="#b91c1c"/>' +
        '<text x="97" y="182" font-size="13" font-weight="700" fill="#1e1b4b">P</text>' +
        '<text x="252" y="182" font-size="13" font-weight="700" fill="#1e1b4b">Q</text>' +
        '<text x="174" y="196" font-size="12" font-weight="700" fill="#b91c1c">G</text>' +
        '<text x="164" y="118" font-size="12" font-weight="700" fill="#4f46e5">O</text>' +
        '<text x="239" y="42" font-size="13" font-weight="700" fill="#b91c1c">R (35°)</text>' +
        '<text x="214" y="122" font-size="11" font-weight="600" fill="#b91c1c">RG = 6 cm</text>' +
        '<text x="128" y="170" font-size="11" fill="#334155">PQ = 4.5 cm</text>'
      );
    },
    'tn-g10-2024-q43b': function () {
      return renderTangents('r = 3 cm', 'OP = 8 cm', 'PA = PB ≈ 7.4 cm');
    },
    'tn-g10-2026-q43b': function () {
      return renderTangents('r = 3 cm', 'OP = 8 cm', 'PA = PB ≈ 7.4 cm');
    },
    'tn-g10-2025-q43b': function () {
      return renderTangents('r = 4 cm', 'OP = 11 cm', 'PA = PB ≈ 10.2 cm');
    },
    'tn-g10-2025-q34': function () {
      return svgWrap('0 0 360 226', 'Internal Angle Bisector Theorem — Triangle ABC with AD and CE parallel to DA',
        '<polygon points="150,92 64,198 276,198" fill="#eef2ff" fill-opacity="0.45" stroke="#1e1b4b" stroke-width="2"/>' +
        '<line x1="150" y1="92" x2="165" y2="198" stroke="#b91c1c" stroke-width="2.2"/>' +
        '<line x1="150" y1="92" x2="215" y2="20" stroke="#4f46e5" stroke-width="1.7" stroke-dasharray="5,4"/>' +
        '<line x1="276" y1="198" x2="215" y2="20" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="5,4"/>' +
        '<circle cx="150" cy="92" r="3.5" fill="#1e1b4b"/>' +
        '<circle cx="64" cy="198" r="3" fill="#1e1b4b"/>' +
        '<circle cx="276" cy="198" r="3" fill="#1e1b4b"/>' +
        '<circle cx="165" cy="198" r="3.5" fill="#b91c1c"/>' +
        '<circle cx="215" cy="20" r="3.5" fill="#4f46e5"/>' +
        '<text x="131" y="92" font-size="13" font-weight="700" fill="#1e1b4b">A</text>' +
        '<text x="47" y="204" font-size="13" font-weight="700" fill="#1e1b4b">B</text>' +
        '<text x="283" y="204" font-size="13" font-weight="700" fill="#1e1b4b">C</text>' +
        '<text x="160" y="217" font-size="13" font-weight="700" fill="#b91c1c">D</text>' +
        '<text x="224" y="24" font-size="13" font-weight="700" fill="#4f46e5">E</text>' +
        '<text x="256" y="102" font-size="11" font-weight="700" fill="#4f46e5">CE ∥ DA</text>' +
        '<text x="195" y="64" font-size="11" fill="#334155">AE = AC</text>'
      );
    },
    'tn-g10-2025-q43a': function () {
      return svgWrap('0 0 360 236', 'Triangle ABC construction with BC=8 cm, angle A=60 deg, BD=6 cm',
        '<circle cx="170" cy="112" r="82" fill="#eef2ff" fill-opacity="0.3" stroke="#6366f1" stroke-width="1.4" stroke-dasharray="5,4"/>' +
        '<line x1="99" y1="153" x2="241" y2="153" stroke="#1e1b4b" stroke-width="2.2"/>' +
        '<line x1="170" y1="18" x2="170" y2="216" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>' +
        '<line x1="170" y1="194" x2="234" y2="62" stroke="#b91c1c" stroke-width="1.8"/>' +
        '<polygon points="99,153 241,153 234,62" fill="none" stroke="#1e1b4b" stroke-width="2"/>' +
        '<circle cx="99" cy="153" r="3" fill="#1e1b4b"/>' +
        '<circle cx="241" cy="153" r="3" fill="#1e1b4b"/>' +
        '<circle cx="170" cy="153" r="3" fill="#64748b"/>' +
        '<circle cx="170" cy="112" r="3" fill="#4f46e5"/>' +
        '<circle cx="170" cy="194" r="3.5" fill="#b91c1c"/>' +
        '<circle cx="205" cy="153" r="3.5" fill="#b91c1c"/>' +
        '<circle cx="234" cy="62" r="3.5" fill="#1e1b4b"/>' +
        '<text x="81" y="158" font-size="13" font-weight="700" fill="#1e1b4b">B</text>' +
        '<text x="248" y="158" font-size="13" font-weight="700" fill="#1e1b4b">C</text>' +
        '<text x="155" y="147" font-size="11" fill="#475569">G</text>' +
        '<text x="155" y="114" font-size="12" font-weight="700" fill="#4f46e5">O</text>' +
        '<text x="178" y="208" font-size="11.5" font-weight="700" fill="#b91c1c">I (arc mid)</text>' +
        '<text x="202" y="170" font-size="12" font-weight="700" fill="#b91c1c">D</text>' +
        '<text x="242" y="59" font-size="13" font-weight="700" fill="#1e1b4b">A (60°)</text>' +
        '<text x="98" y="171" font-size="10.5" fill="#334155">BD = 6 cm (BC = 8 cm)</text>'
      );
    },
    'tn-g10-2026-q34': function () {
      return svgWrap('0 0 340 218', 'Concurrency of internal angle bisectors AD, BE, CF at incenter I',
        '<polygon points="170,22 50,188 290,188" fill="#eef2ff" fill-opacity="0.4" stroke="#1e1b4b" stroke-width="2"/>' +
        '<line x1="170" y1="22" x2="170" y2="188" stroke="#b91c1c" stroke-width="1.8"/>' +
        '<line x1="50" y1="188" x2="232" y2="108" stroke="#4f46e5" stroke-width="1.8"/>' +
        '<line x1="290" y1="188" x2="108" y2="108" stroke="#0f766e" stroke-width="1.8"/>' +
        '<circle cx="170" cy="135" r="4" fill="#b91c1c"/>' +
        '<text x="165" y="15" font-size="13" font-weight="700" fill="#1e1b4b">A</text>' +
        '<text x="33" y="193" font-size="13" font-weight="700" fill="#1e1b4b">B</text>' +
        '<text x="296" y="193" font-size="13" font-weight="700" fill="#1e1b4b">C</text>' +
        '<text x="165" y="206" font-size="12" font-weight="700" fill="#b91c1c">D</text>' +
        '<text x="240" y="106" font-size="12" font-weight="700" fill="#4f46e5">E</text>' +
        '<text x="90" y="106" font-size="12" font-weight="700" fill="#0f766e">F</text>' +
        '<text x="178" y="131" font-size="12" font-weight="700" fill="#b91c1c">I</text>'
      );
    },
    'tn-g10-2026-q43a': function () {
      return svgWrap('0 0 360 236', 'Similar triangle construction P-prime Q R-prime inside PQR with scale factor 3/5',
        '<polygon points="55,135 295,135 165,28" fill="#eef2ff" fill-opacity="0.35" stroke="#1e1b4b" stroke-width="2"/>' +
        '<polygon points="55,135 199,135 121,70.8" fill="#dbeafe" fill-opacity="0.55" stroke="#b91c1c" stroke-width="2"/>' +
        '<line x1="55" y1="135" x2="265" y2="219" stroke="#334155" stroke-width="1.6"/>' +
        '<line x1="230" y1="205" x2="295" y2="135" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="4,3"/>' +
        '<line x1="160" y1="177" x2="199" y2="135" stroke="#b91c1c" stroke-width="1.8"/>' +
        '<circle cx="90" cy="149" r="2.8" fill="#334155"/>' +
        '<circle cx="125" cy="163" r="2.8" fill="#334155"/>' +
        '<circle cx="160" cy="177" r="3.4" fill="#b91c1c"/>' +
        '<circle cx="195" cy="191" r="2.8" fill="#334155"/>' +
        '<circle cx="230" cy="205" r="3.4" fill="#4f46e5"/>' +
        '<text x="160" y="21" font-size="13" font-weight="700" fill="#1e1b4b">P</text>' +
        '<text x="37" y="139" font-size="13" font-weight="700" fill="#1e1b4b">Q</text>' +
        '<text x="302" y="139" font-size="13" font-weight="700" fill="#1e1b4b">R</text>' +
        '<text x="100" y="68" font-size="12" font-weight="700" fill="#b91c1c">P\'</text>' +
        '<text x="195" y="126" font-size="12" font-weight="700" fill="#b91c1c">R\'</text>' +
        '<text x="78" y="167" font-size="10" fill="#334155">Q₁</text>' +
        '<text x="114" y="181" font-size="10" fill="#334155">Q₂</text>' +
        '<text x="150" y="195" font-size="10" font-weight="700" fill="#b91c1c">Q₃</text>' +
        '<text x="186" y="209" font-size="10" fill="#334155">Q₄</text>' +
        '<text x="223" y="223" font-size="10" font-weight="700" fill="#4f46e5">Q₅</text>' +
        '<text x="272" y="225" font-size="12" font-weight="700" fill="#334155">X</text>'
      );
    },
    'tn-g10-2024-q30': function () {
      return svgWrap('0 0 340 205', 'Arrow diagram f(x)=2x+1 from A={0,1,2,3} to B={1,3,5,7,9}',
        '<ellipse cx="88" cy="108" rx="46" ry="76" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>' +
        '<ellipse cx="252" cy="108" rx="46" ry="84" fill="#f0fdf4" stroke="#15803d" stroke-width="1.8"/>' +
        '<text x="82" y="24" font-size="13" font-weight="700" fill="#1e1b4b">A</text>' +
        '<text x="246" y="18" font-size="13" font-weight="700" fill="#15803d">B</text>' +
        '<text x="82" y="64" font-size="13" fill="#1e1b4b">0</text>' +
        '<text x="82" y="96" font-size="13" fill="#1e1b4b">1</text>' +
        '<text x="82" y="128" font-size="13" fill="#1e1b4b">2</text>' +
        '<text x="82" y="160" font-size="13" fill="#1e1b4b">3</text>' +
        '<text x="247" y="54" font-size="13" fill="#1e1b4b">1</text>' +
        '<text x="247" y="84" font-size="13" fill="#1e1b4b">3</text>' +
        '<text x="247" y="114" font-size="13" fill="#1e1b4b">5</text>' +
        '<text x="247" y="144" font-size="13" fill="#1e1b4b">7</text>' +
        '<text x="247" y="174" font-size="13" fill="#64748b">9</text>' +
        '<line x1="96" y1="60" x2="238" y2="50" stroke="#3730a3" stroke-width="1.6" marker-end="url(#v06Arrow)"/>' +
        '<line x1="96" y1="92" x2="238" y2="80" stroke="#3730a3" stroke-width="1.6" marker-end="url(#v06Arrow)"/>' +
        '<line x1="96" y1="124" x2="238" y2="110" stroke="#3730a3" stroke-width="1.6" marker-end="url(#v06Arrow)"/>' +
        '<line x1="96" y1="156" x2="238" y2="140" stroke="#3730a3" stroke-width="1.6" marker-end="url(#v06Arrow)"/>'
      );
    },
    'tn-g10-2024-q37': function () {
      return svgWrap('0 0 360 205', 'Lighthouse AB=200m with opposite ships C (30 deg) and D (45 deg)',
        '<line x1="25" y1="172" x2="335" y2="172" stroke="#1e1b4b" stroke-width="2"/>' +
        '<line x1="210" y1="42" x2="210" y2="172" stroke="#1e1b4b" stroke-width="2.6"/>' +
        '<line x1="210" y1="42" x2="45" y2="172" stroke="#b91c1c" stroke-width="1.8"/>' +
        '<line x1="210" y1="42" x2="315" y2="172" stroke="#4f46e5" stroke-width="1.8"/>' +
        '<rect x="200" y="162" width="10" height="10" fill="none" stroke="#1e1b4b" stroke-width="1.2"/>' +
        '<text x="206" y="34" font-size="13" font-weight="700" fill="#1e1b4b">A</text>' +
        '<text x="206" y="189" font-size="13" font-weight="700" fill="#1e1b4b">B</text>' +
        '<text x="34" y="189" font-size="13" font-weight="700" fill="#b91c1c">C (30°)</text>' +
        '<text x="302" y="189" font-size="13" font-weight="700" fill="#4f46e5">D (45°)</text>' +
        '<text x="216" y="114" font-size="11" font-weight="600" fill="#1e1b4b">200 m</text>' +
        '<text x="112" y="164" font-size="11" fill="#b91c1c">346.4 m</text>' +
        '<text x="242" y="164" font-size="11" fill="#4f46e5">200 m</text>'
      );
    },
    'tn-g10-2026-q37': function () {
      return RENDERERS['tn-g10-2024-q37']();
    },
    'tn-g10-2025-q20': function () {
      return svgWrap('0 0 340 205', 'Triangle ABC with internal angle bisector AD: AB=6, BD=4, DC=3, AC=4.5 cm',
        '<polygon points="155,28 58,178 278,178" fill="#eef2ff" fill-opacity="0.45" stroke="#1e1b4b" stroke-width="2"/>' +
        '<line x1="155" y1="28" x2="184" y2="178" stroke="#b91c1c" stroke-width="2"/>' +
        '<text x="150" y="20" font-size="13" font-weight="700" fill="#1e1b4b">A</text>' +
        '<text x="42" y="184" font-size="13" font-weight="700" fill="#1e1b4b">B</text>' +
        '<text x="285" y="184" font-size="13" font-weight="700" fill="#1e1b4b">C</text>' +
        '<text x="180" y="195" font-size="13" font-weight="700" fill="#b91c1c">D</text>' +
        '<text x="72" y="102" font-size="11" font-weight="600" fill="#334155">6 cm</text>' +
        '<text x="228" y="102" font-size="11" font-weight="600" fill="#b91c1c">AC = 4.5 cm</text>' +
        '<text x="108" y="194" font-size="11" fill="#334155">4 cm</text>' +
        '<text x="220" y="194" font-size="11" fill="#334155">3 cm</text>'
      );
    },
    'tn-g10-2025-q44b': function () {
      return svgWrap('0 0 350 220', 'Direct variation graph y = 50x',
        '<line x1="48" y1="186" x2="325" y2="186" stroke="#1e1b4b" stroke-width="1.8" marker-end="url(#v06Arrow)"/>' +
        '<line x1="48" y1="186" x2="48" y2="20" stroke="#1e1b4b" stroke-width="1.8" marker-end="url(#v06Arrow)"/>' +
        '<line x1="48" y1="186" x2="298" y2="36" stroke="#4f46e5" stroke-width="2.2"/>' +
        '<circle cx="110.5" cy="148.5" r="4" fill="#b91c1c"/>' +
        '<circle cx="298" cy="36" r="4" fill="#b91c1c"/>' +
        '<text x="118" y="156" font-size="11" font-weight="600" fill="#b91c1c">(1.5 hr, 75 km)</text>' +
        '<text x="218" y="34" font-size="11" font-weight="600" fill="#b91c1c">(6 hr, 300 km)</text>' +
        '<text x="256" y="205" font-size="11" fill="#334155">Time x (hr)</text>' +
        '<text x="56" y="28" font-size="11" fill="#334155">Distance y (km)</text>' +
        '<text x="150" y="102" font-size="11" font-weight="700" fill="#4f46e5">y = 50x</text>'
      );
    },
    'tn-g10-2026-q35': function () {
      return svgWrap('0 0 350 220', 'Quadrilateral ABCD with vertices (8,6), (5,11), (-5,12), (-4,3)',
        '<line x1="30" y1="185" x2="325" y2="185" stroke="#94a3b8" stroke-width="1.3"/>' +
        '<line x1="160" y1="18" x2="160" y2="205" stroke="#94a3b8" stroke-width="1.3"/>' +
        '<polygon points="256,113 220,53 100,41 112,149" fill="#eef2ff" fill-opacity="0.6" stroke="#4f46e5" stroke-width="2.2"/>' +
        '<circle cx="256" cy="113" r="3.5" fill="#b91c1c"/>' +
        '<circle cx="220" cy="53" r="3.5" fill="#b91c1c"/>' +
        '<circle cx="100" cy="41" r="3.5" fill="#b91c1c"/>' +
        '<circle cx="112" cy="149" r="3.5" fill="#b91c1c"/>' +
        '<text x="262" y="117" font-size="11" font-weight="700" fill="#1e1b4b">A(8, 6)</text>' +
        '<text x="226" y="49" font-size="11" font-weight="700" fill="#1e1b4b">B(5, 11)</text>' +
        '<text x="40" y="38" font-size="11" font-weight="700" fill="#1e1b4b">C(−5, 12)</text>' +
        '<text x="46" y="158" font-size="11" font-weight="700" fill="#1e1b4b">D(−4, 3)</text>' +
        '<text x="140" y="106" font-size="11" font-weight="700" fill="#3730a3">Area = 79 sq. units</text>'
      );
    }
  };

  global.STUDIO_DIAGRAMS = {
    render: function (eid) {
      return RENDERERS[eid] ? RENDERERS[eid]() : null;
    }
  };
})(window);
