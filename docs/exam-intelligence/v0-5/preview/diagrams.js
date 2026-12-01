/* Original, mathematically accurate inline SVGs for Grade 10 Exam Intelligence V0.5 Preview
 * Bond-Light palette: graphite ink #181B20, burgundy accent #6E2933, forest green #166353,
 * brass highlight #B79253, crisp grid #E5E1D8. Responsive viewBox; zero overlapping labels. */
(function (global) {
  "use strict";

  const INK = "#181B20";
  const MUTED = "#525B62";
  const BURGUNDY = "#6E2933";
  const GREEN = "#166353";
  const GOLD = "#B79253";
  const GRID = "#E5E1D8";
  const FILL_SOFT = "#F6EDE7";
  const FILL_GREEN = "#EFF8F4";

  function wrapSvg(viewBox, title, body) {
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${title}" class="exam-svg">` +
      `<title>${title}</title>` +
      body +
      `</svg>`
    );
  }

  function svgArrowDiagram2024Q30(lang) {
    const title = lang === "ta" ? "சார்பு f(x) = 2x + 1 அம்புக்குறிப் படம்" : "Arrow diagram for f(x) = 2x + 1";
    const pairs = [
      [0, 1, 58],
      [1, 3, 98],
      [2, 5, 138],
      [3, 7, 178],
    ];
    let arrows = "";
    for (const [x, y, py] of pairs) {
      arrows +=
        `<circle cx="95" cy="${py}" r="4" fill="${BURGUNDY}"/>` +
        `<text x="78" y="${py + 5}" text-anchor="end" font-size="14" font-weight="600" fill="${INK}">${x}</text>` +
        `<line x1="101" y1="${py}" x2="225" y2="${py}" stroke="${BURGUNDY}" stroke-width="2" marker-end="url(#arr)"/>` +
        `<circle cx="235" cy="${py}" r="4" fill="${GREEN}"/>` +
        `<text x="252" y="${py + 5}" font-size="14" font-weight="600" fill="${INK}">${y}</text>`;
    }
    return wrapSvg(
      "0 0 340 245",
      title,
      `<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${BURGUNDY}"/></marker></defs>` +
      `<rect x="0" y="0" width="340" height="245" rx="10" fill="#FFFFFF"/>` +
      `<text x="90" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="${BURGUNDY}">A</text>` +
      `<text x="242" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="${GREEN}">B</text>` +
      `<text x="166" y="24" text-anchor="middle" font-size="12" fill="${MUTED}">f(x) = 2x + 1</text>` +
      `<ellipse cx="90" cy="128" rx="46" ry="92" fill="${FILL_SOFT}" stroke="${BURGUNDY}" stroke-width="1.8"/>` +
      `<ellipse cx="242" cy="134" rx="48" ry="98" fill="${FILL_GREEN}" stroke="${GREEN}" stroke-width="1.8"/>` +
      arrows +
      `<circle cx="235" cy="212" r="4" fill="${MUTED}"/>` +
      `<text x="252" y="217" font-size="14" fill="${MUTED}">9</text>`
    );
  }

  function svgThales2024Q34(lang) {
    const title = lang === "ta" ? "தேல்ஸ் தேற்றம் (DE || BC)" : "Thales Theorem (Basic Proportionality Theorem)";
    return wrapSvg(
      "0 0 340 240",
      title,
      `<rect x="0" y="0" width="340" height="240" rx="10" fill="#FFFFFF"/>` +
      `<polygon points="170,28 55,205 285,205" fill="${FILL_SOFT}" fill-opacity="0.45" stroke="${INK}" stroke-width="2.2"/>` +
      `<line x1="112" y1="116" x2="228" y2="116" stroke="${BURGUNDY}" stroke-width="2.4"/>` +
      `<line x1="112" y1="116" x2="285" y2="205" stroke="${MUTED}" stroke-width="1.3" stroke-dasharray="5,4"/>` +
      `<line x1="228" y1="116" x2="55" y2="205" stroke="${MUTED}" stroke-width="1.3" stroke-dasharray="5,4"/>` +
      `<path d="M164 111 L172 116 L164 121" fill="none" stroke="${BURGUNDY}" stroke-width="1.8"/>` +
      `<path d="M164 200 L172 205 L164 210" fill="none" stroke="${BURGUNDY}" stroke-width="1.8"/>` +
      `<circle cx="170" cy="28" r="3.5" fill="${INK}"/><text x="170" y="19" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">A</text>` +
      `<circle cx="55" cy="205" r="3.5" fill="${INK}"/><text x="40" y="212" text-anchor="end" font-size="14" font-weight="700" fill="${INK}">B</text>` +
      `<circle cx="285" cy="205" r="3.5" fill="${INK}"/><text x="298" y="212" font-size="14" font-weight="700" fill="${INK}">C</text>` +
      `<circle cx="112" cy="116" r="3.8" fill="${BURGUNDY}"/><text x="98" y="114" text-anchor="end" font-size="14" font-weight="700" fill="${BURGUNDY}">D</text>` +
      `<circle cx="228" cy="116" r="3.8" fill="${BURGUNDY}"/><text x="242" y="114" font-size="14" font-weight="700" fill="${BURGUNDY}">E</text>` +
      `<text x="170" y="230" text-anchor="middle" font-size="12" font-weight="600" fill="${GREEN}">DE ∥ BC  ⇒  AD / DB = AE / EC</text>`
    );
  }

  function svgLighthouse37(lang) {
    const title = lang === "ta" ? "கலங்கரை விளக்கம் மற்றும் இரு கப்பல்கள்" : "Lighthouse (200 m) with two ships on opposite sides";
    return wrapSvg(
      "0 0 360 225",
      title,
      `<rect x="0" y="0" width="360" height="225" rx="10" fill="#FFFFFF"/>` +
      `<line x1="24" y1="180" x2="336" y2="180" stroke="${INK}" stroke-width="2.2"/>` +
      `<line x1="195" y1="45" x2="195" y2="180" stroke="${BURGUNDY}" stroke-width="3"/>` +
      `<rect x="195" y="168" width="12" height="12" fill="none" stroke="${INK}" stroke-width="1.3"/>` +
      `<line x1="195" y1="45" x2="42" y2="180" stroke="${GREEN}" stroke-width="2"/>` +
      `<line x1="195" y1="45" x2="310" y2="180" stroke="${GREEN}" stroke-width="2"/>` +
      `<circle cx="195" cy="45" r="4" fill="${BURGUNDY}"/><text x="195" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="${BURGUNDY}">A (Top)</text>` +
      `<text x="195" y="198" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">B</text>` +
      `<circle cx="42" cy="180" r="4" fill="${GREEN}"/><text x="36" y="198" text-anchor="middle" font-size="13" font-weight="700" fill="${GREEN}">C</text>` +
      `<circle cx="310" cy="180" r="4" fill="${GREEN}"/><text x="316" y="198" text-anchor="middle" font-size="13" font-weight="700" fill="${GREEN}">D</text>` +
      `<text x="202" y="122" font-size="12" font-weight="700" fill="${BURGUNDY}">200 m</text>` +
      `<text x="72" y="172" font-size="12" font-weight="700" fill="${GREEN}">30°</text>` +
      `<text x="274" y="172" font-size="12" font-weight="700" fill="${GREEN}">45°</text>` +
      `<text x="180" y="216" text-anchor="middle" font-size="11.5" fill="${MUTED}">CD = CB + BD = 200√3 + 200 ≈ 546.4 m</text>`
    );
  }

  function svgTangents43b(lang) {
    const title = lang === "ta" ? "வெளிப்புள்ளியிலிருந்து வட்டத்திற்கு இரு தொடுகோடுகள்" : "Construction of pair of tangents from P (OP = 8 cm, r = 3 cm)";
    // O=(105,115), r=52 (scale: 1cm=17.33px), P=(244,115), M=(174.5,115), R_M=69.5
    // Tangent points: cos(theta)=3/8 => dx = 52*(3/8) = 19.5 => x=124.5, dy = sqrt(52^2 - 19.5^2) = 48.2
    return wrapSvg(
      "0 0 340 230",
      title,
      `<rect x="0" y="0" width="340" height="230" rx="10" fill="#FFFFFF"/>` +
      `<circle cx="105" cy="115" r="52" fill="${FILL_SOFT}" fill-opacity="0.45" stroke="${INK}" stroke-width="2"/>` +
      `<circle cx="174.5" cy="115" r="69.5" fill="none" stroke="${GOLD}" stroke-width="1.5" stroke-dasharray="5,4"/>` +
      `<line x1="105" y1="115" x2="244" y2="115" stroke="${INK}" stroke-width="1.8"/>` +
      `<line x1="174.5" y1="36" x2="174.5" y2="194" stroke="${MUTED}" stroke-width="1.2" stroke-dasharray="4,4"/>` +
      `<line x1="244" y1="115" x2="124.5" y2="66.8" stroke="${BURGUNDY}" stroke-width="2.4"/>` +
      `<line x1="244" y1="115" x2="124.5" y2="163.2" stroke="${BURGUNDY}" stroke-width="2.4"/>` +
      `<line x1="105" y1="115" x2="124.5" y2="66.8" stroke="${GREEN}" stroke-width="1.6" stroke-dasharray="3,3"/>` +
      `<line x1="105" y1="115" x2="124.5" y2="163.2" stroke="${GREEN}" stroke-width="1.6" stroke-dasharray="3,3"/>` +
      `<circle cx="105" cy="115" r="3.5" fill="${INK}"/><text x="95" y="128" text-anchor="end" font-size="13" font-weight="700" fill="${INK}">O</text>` +
      `<circle cx="174.5" cy="115" r="3" fill="${GOLD}"/><text x="180" y="130" font-size="12" font-weight="700" fill="${MUTED}">M</text>` +
      `<circle cx="244" cy="115" r="4" fill="${BURGUNDY}"/><text x="255" y="119" font-size="13" font-weight="700" fill="${BURGUNDY}">P</text>` +
      `<circle cx="124.5" cy="66.8" r="3.8" fill="${BURGUNDY}"/><text x="122" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="${BURGUNDY}">A</text>` +
      `<circle cx="124.5" cy="163.2" r="3.8" fill="${BURGUNDY}"/><text x="122" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="${BURGUNDY}">B</text>` +
      `<text x="170" y="218" text-anchor="middle" font-size="11.5" fill="${GREEN}">r = 3 cm, OP = 8 cm, PA = PB = √55 ≈ 7.4 cm</text>`
    );
  }

  function svgAngleBisectorApp2025Q20(lang) {
    const title = lang === "ta" ? "கோண இருசமவெட்டித் தேற்றப் பயன்பாடு" : "Angle Bisector Theorem application (AB=6, BD=4, DC=3)";
    return wrapSvg(
      "0 0 340 230",
      title,
      `<rect x="0" y="0" width="340" height="230" rx="10" fill="#FFFFFF"/>` +
      `<polygon points="155,32 52,188 282,188" fill="${FILL_SOFT}" fill-opacity="0.45" stroke="${INK}" stroke-width="2.2"/>` +
      `<line x1="155" y1="32" x2="184" y2="188" stroke="${BURGUNDY}" stroke-width="2.2"/>` +
      `<circle cx="155" cy="32" r="3.5" fill="${INK}"/><text x="155" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">A</text>` +
      `<circle cx="52" cy="188" r="3.5" fill="${INK}"/><text x="40" y="196" text-anchor="end" font-size="14" font-weight="700" fill="${INK}">B</text>` +
      `<circle cx="282" cy="188" r="3.5" fill="${INK}"/><text x="294" y="196" font-size="14" font-weight="700" fill="${INK}">C</text>` +
      `<circle cx="184" cy="188" r="3.8" fill="${BURGUNDY}"/><text x="184" y="206" text-anchor="middle" font-size="14" font-weight="700" fill="${BURGUNDY}">D</text>` +
      `<text x="88" y="106" text-anchor="end" font-size="12.5" font-weight="700" fill="${INK}">6 cm</text>` +
      `<text x="235" y="106" font-size="12.5" font-weight="700" fill="${GREEN}">AC = 4.5 cm</text>` +
      `<text x="118" y="206" text-anchor="middle" font-size="12" fill="${MUTED}">4 cm</text>` +
      `<text x="234" y="206" text-anchor="middle" font-size="12" fill="${MUTED}">3 cm</text>` +
      `<text x="170" y="223" text-anchor="middle" font-size="11.5" fill="${BURGUNDY}">AB / AC = BD / DC  ⇒  6 / AC = 4 / 3</text>`
    );
  }

  function svgAngleBisectorTheorem2025Q34(lang) {
    const title = lang === "ta" ? "கோண இருசமவெட்டித் தேற்றம் (CE || DA)" : "Angle Bisector Theorem proof diagram with CE parallel to DA";
    return wrapSvg(
      "0 0 340 245",
      title,
      `<rect x="0" y="0" width="340" height="245" rx="10" fill="#FFFFFF"/>` +
      `<polygon points="145,86 58,202 248,202" fill="${FILL_SOFT}" fill-opacity="0.45" stroke="${INK}" stroke-width="2.2"/>` +
      `<line x1="145" y1="86" x2="176" y2="202" stroke="${BURGUNDY}" stroke-width="2.3"/>` +
      `<line x1="145" y1="86" x2="195" y2="20" stroke="${MUTED}" stroke-width="1.6" stroke-dasharray="5,4"/>` +
      `<line x1="195" y1="20" x2="248" y2="202" stroke="${GREEN}" stroke-width="2" stroke-dasharray="6,3"/>` +
      `<circle cx="145" cy="86" r="3.5" fill="${INK}"/><text x="132" y="84" text-anchor="end" font-size="13.5" font-weight="700" fill="${INK}">A</text>` +
      `<circle cx="58" cy="202" r="3.5" fill="${INK}"/><text x="46" y="210" text-anchor="end" font-size="13.5" font-weight="700" fill="${INK}">B</text>` +
      `<circle cx="248" cy="202" r="3.5" fill="${INK}"/><text x="260" y="210" font-size="13.5" font-weight="700" fill="${INK}">C</text>` +
      `<circle cx="176" cy="202" r="3.8" fill="${BURGUNDY}"/><text x="176" y="220" text-anchor="middle" font-size="13.5" font-weight="700" fill="${BURGUNDY}">D</text>` +
      `<circle cx="195" cy="20" r="3.8" fill="${GREEN}"/><text x="208" y="24" font-size="13.5" font-weight="700" fill="${GREEN}">E</text>` +
      `<text x="170" y="238" text-anchor="middle" font-size="11.5" font-weight="600" fill="${GREEN}">CE ∥ DA, AE = AC  ⇒  AB / AC = BD / DC</text>`
    );
  }

  function svgTriangleBisector2025Q43a(lang) {
    const title = lang === "ta" ? "முக்கோணம் ABC வரைதல் (BC=8 செ.மீ, ∠A=60°, BD=6 செ.மீ)" : "Triangle construction given BC=8 cm, vertical angle A=60°, BD=6 cm";
    return wrapSvg(
      "0 0 340 245",
      title,
      `<rect x="0" y="0" width="340" height="245" rx="10" fill="#FFFFFF"/>` +
      `<circle cx="170" cy="118" r="78" fill="none" stroke="${GOLD}" stroke-width="1.6" stroke-dasharray="5,4"/>` +
      `<polygon points="222,59 102,157 238,157" fill="${FILL_SOFT}" fill-opacity="0.45" stroke="${INK}" stroke-width="2.2"/>` +
      `<line x1="222" y1="59" x2="204" y2="157" stroke="${BURGUNDY}" stroke-width="2"/>` +
      `<line x1="204" y1="157" x2="170" y2="196" stroke="${BURGUNDY}" stroke-width="1.5" stroke-dasharray="4,3"/>` +
      `<line x1="170" y1="36" x2="170" y2="204" stroke="${MUTED}" stroke-width="1.1" stroke-dasharray="4,4"/>` +
      `<circle cx="102" cy="157" r="3.5" fill="${INK}"/><text x="90" y="165" text-anchor="end" font-size="13.5" font-weight="700" fill="${INK}">B</text>` +
      `<circle cx="238" cy="157" r="3.5" fill="${INK}"/><text x="249" y="165" font-size="13.5" font-weight="700" fill="${INK}">C</text>` +
      `<circle cx="222" cy="59" r="3.8" fill="${BURGUNDY}"/><text x="234" y="56" font-size="13.5" font-weight="700" fill="${BURGUNDY}">A (60°)</text>` +
      `<circle cx="204" cy="157" r="3.5" fill="${BURGUNDY}"/><text x="204" y="174" text-anchor="middle" font-size="12.5" font-weight="700" fill="${BURGUNDY}">D</text>` +
      `<circle cx="170" cy="196" r="3.5" fill="${GREEN}"/><text x="170" y="213" text-anchor="middle" font-size="12.5" font-weight="700" fill="${GREEN}">I</text>` +
      `<text x="170" y="234" text-anchor="middle" font-size="11.5" fill="${MUTED}">BC = 8 cm, ∠A = 60°, BD = 6 cm (bisector passes through I)</text>`
    );
  }

  function svgDirectVariation2025Q44b(lang) {
    const title = lang === "ta" ? "நேர் மாறுபாடு வரைபடம் y = 50x" : "Direct variation graph y = 50x (Time vs Distance)";
    let grid = "";
    for (let i = 1; i <= 6; i++) {
      const x = 52 + i * 42;
      grid += `<line x1="${x}" y1="24" x2="${x}" y2="196" stroke="${GRID}" stroke-width="1"/>` +
              `<text x="${x}" y="212" text-anchor="middle" font-size="11" fill="${MUTED}">${i}</text>`;
    }
    for (let j = 1; j <= 6; j++) {
      const y = 196 - j * 27;
      grid += `<line x1="52" y1="${y}" x2="314" y2="${y}" stroke="${GRID}" stroke-width="1"/>` +
              `<text x="44" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${j * 50}</text>`;
    }
    let pts = "";
    for (let i = 1; i <= 6; i++) {
      const x = 52 + i * 42;
      const y = 196 - i * 27;
      pts += `<circle cx="${x}" cy="${y}" r="3.5" fill="${BURGUNDY}"/>`;
    }
    // Highlight (1.5, 75)
    const hx = 52 + 1.5 * 42;
    const hy = 196 - 1.5 * 27;
    return wrapSvg(
      "0 0 340 236",
      title,
      `<rect x="0" y="0" width="340" height="236" rx="10" fill="#FFFFFF"/>` +
      grid +
      `<line x1="52" y1="196" x2="318" y2="196" stroke="${INK}" stroke-width="1.8"/>` +
      `<line x1="52" y1="196" x2="52" y2="20" stroke="${INK}" stroke-width="1.8"/>` +
      `<line x1="52" y1="196" x2="304" y2="34" stroke="${BURGUNDY}" stroke-width="2.3"/>` +
      `<line x1="${hx}" y1="196" x2="${hx}" y2="${hy}" stroke="${GREEN}" stroke-width="1.4" stroke-dasharray="4,3"/>` +
      `<line x1="52" y1="${hy}" x2="${hx}" y2="${hy}" stroke="${GREEN}" stroke-width="1.4" stroke-dasharray="4,3"/>` +
      `<circle cx="${hx}" cy="${hy}" r="4.2" fill="${GREEN}"/>` +
      pts +
      `<text x="190" y="229" text-anchor="middle" font-size="11.5" font-weight="600" fill="${INK}">Time x (hours)   |   y = 50x</text>` +
      `<text x="128" y="${hy - 6}" font-size="11" font-weight="700" fill="${GREEN}">(1.5, 75)</text>` +
      `<text x="276" y="48" font-size="11" font-weight="700" fill="${BURGUNDY}">(6, 300)</text>`
    );
  }

  function svgIncenter2026Q34(lang) {
    const title = lang === "ta" ? "முக்கோணத்தின் கோண இருசமவெட்டிகளின் ஒருங்கிசைவுப் புள்ளி" : "Concurrency of angle bisectors of triangle ABC (Incenter I)";
    return wrapSvg(
      "0 0 340 230",
      title,
      `<rect x="0" y="0" width="340" height="230" rx="10" fill="#FFFFFF"/>` +
      `<polygon points="168,30 56,192 284,192" fill="${FILL_SOFT}" fill-opacity="0.45" stroke="${INK}" stroke-width="2.2"/>` +
      `<line x1="168" y1="30" x2="169" y2="192" stroke="${BURGUNDY}" stroke-width="1.9"/>` +
      `<line x1="56" y1="192" x2="233" y2="120" stroke="${BURGUNDY}" stroke-width="1.9"/>` +
      `<line x1="284" y1="192" x2="105" y2="120" stroke="${BURGUNDY}" stroke-width="1.9"/>` +
      `<circle cx="169" cy="146" r="46" fill="none" stroke="${GREEN}" stroke-width="1.5" stroke-dasharray="4,3"/>` +
      `<circle cx="169" cy="146" r="4.2" fill="${GREEN}"/><text x="180" y="144" font-size="13" font-weight="700" fill="${GREEN}">I</text>` +
      `<text x="168" y="21" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">A</text>` +
      `<text x="44" y="198" text-anchor="end" font-size="14" font-weight="700" fill="${INK}">B</text>` +
      `<text x="296" y="198" font-size="14" font-weight="700" fill="${INK}">C</text>` +
      `<text x="169" y="210" text-anchor="middle" font-size="12.5" font-weight="700" fill="${BURGUNDY}">D</text>` +
      `<text x="244" y="118" font-size="12.5" font-weight="700" fill="${BURGUNDY}">E</text>` +
      `<text x="92" y="118" text-anchor="end" font-size="12.5" font-weight="700" fill="${BURGUNDY}">F</text>` +
      `<text x="170" y="224" text-anchor="middle" font-size="11" fill="${MUTED}">AD, BE, CF are concurrent at Incenter I (Ceva's Theorem)</text>`
    );
  }

  function svgQuad2026Q35(lang) {
    const title = lang === "ta" ? "நாற்கரம் ABCD ஆயத்தள வரைபடம் (பரப்பளவு = 79 ச.அலகுகள்)" : "Coordinate plot of quadrilateral A(8,6), B(5,11), C(-5,12), D(-4,3)";
    // Map x in [-8, 11] -> [35, 315], y in [-1, 14] -> [200, 26]
    const sx = (x) => 35 + ((x + 8) / 19) * 280;
    const sy = (y) => 200 - ((y + 1) / 15) * 174;
    const A = [sx(8), sy(6)], B = [sx(5), sy(11)], C = [sx(-5), sy(12)], D = [sx(-4), sy(3)];
    const ox = sx(0), oy = sy(0);
    return wrapSvg(
      "0 0 340 236",
      title,
      `<rect x="0" y="0" width="340" height="236" rx="10" fill="#FFFFFF"/>` +
      `<line x1="26" y1="${oy}" x2="322" y2="${oy}" stroke="${MUTED}" stroke-width="1.4"/>` +
      `<line x1="${ox}" y1="18" x2="${ox}" y2="210" stroke="${MUTED}" stroke-width="1.4"/>` +
      `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}" fill="${FILL_GREEN}" stroke="${GREEN}" stroke-width="2.2"/>` +
      `<circle cx="${A[0]}" cy="${A[1]}" r="4" fill="${BURGUNDY}"/><text x="${A[0] + 6}" y="${A[1] + 4}" font-size="11.5" font-weight="700" fill="${INK}">A(8,6)</text>` +
      `<circle cx="${B[0]}" cy="${B[1]}" r="4" fill="${BURGUNDY}"/><text x="${B[0] + 6}" y="${B[1] - 4}" font-size="11.5" font-weight="700" fill="${INK}">B(5,11)</text>` +
      `<circle cx="${C[0]}" cy="${C[1]}" r="4" fill="${BURGUNDY}"/><text x="${C[0] - 4}" y="${C[1] - 8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">C(−5,12)</text>` +
      `<circle cx="${D[0]}" cy="${D[1]}" r="4" fill="${BURGUNDY}"/><text x="${D[0] - 6}" y="${D[1] + 14}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">D(−4,3)</text>` +
      `<text x="170" y="226" text-anchor="middle" font-size="11.5" font-weight="600" fill="${GREEN}">Example 5.6 (provenance) — Area = 79 sq. units</text>`
    );
  }

  function svgSimilarTriangle2026Q43a(lang) {
    const title = lang === "ta" ? "வடிவொத்த முக்கோணம் P'QR' (அளவுக் காரணி 3/5)" : "Similar triangle P'QR' inside PQR with scale factor 3/5";
    // Q=(58,150), R=(288,150), P=(135,40). Scale 3/5 from Q: R'=(196,150), P'=(104.2,84)
    let ticks = "";
    for (let i = 1; i <= 5; i++) {
      const tx = 58 + i * 30;
      const ty = 150 + i * 14;
      ticks += `<circle cx="${tx}" cy="${ty}" r="2.8" fill="${MUTED}"/>` +
               `<text x="${tx - 4}" y="${ty + 14}" text-anchor="middle" font-size="10.5" fill="${MUTED}">Q${i}</text>`;
    }
    return wrapSvg(
      "0 0 340 245",
      title,
      `<rect x="0" y="0" width="340" height="245" rx="10" fill="#FFFFFF"/>` +
      `<polygon points="135,40 58,150 288,150" fill="${FILL_SOFT}" fill-opacity="0.35" stroke="${INK}" stroke-width="2"/>` +
      `<polygon points="104.2,84 58,150 196,150" fill="${FILL_GREEN}" fill-opacity="0.7" stroke="${GREEN}" stroke-width="2.2"/>` +
      `<line x1="58" y1="150" x2="232" y2="231" stroke="${MUTED}" stroke-width="1.5"/>` +
      `<line x1="208" y1="220" x2="288" y2="150" stroke="${BURGUNDY}" stroke-width="1.7" stroke-dasharray="4,3"/>` +
      `<line x1="148" y1="192" x2="196" y2="150" stroke="${BURGUNDY}" stroke-width="2"/>` +
      ticks +
      `<text x="135" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="${INK}">P</text>` +
      `<text x="45" y="154" text-anchor="end" font-size="13.5" font-weight="700" fill="${INK}">Q</text>` +
      `<text x="298" y="154" font-size="13.5" font-weight="700" fill="${INK}">R</text>` +
      `<text x="90" y="82" text-anchor="end" font-size="13" font-weight="700" fill="${GREEN}">P'</text>` +
      `<text x="200" y="142" font-size="13" font-weight="700" fill="${GREEN}">R'</text>` +
      `<text x="262" y="236" text-anchor="middle" font-size="11" font-weight="600" fill="${BURGUNDY}">Scale 3/5 &lt; 1</text>`
    );
  }

  const RENDERERS = {
    "tn-g10-2024-q30": svgArrowDiagram2024Q30,
    "tn-g10-2024-q34": svgThales2024Q34,
    "tn-g10-2024-q37": svgLighthouse37,
    "tn-g10-2024-q43b": svgTangents43b,
    "tn-g10-2025-q20": svgAngleBisectorApp2025Q20,
    "tn-g10-2025-q34": svgAngleBisectorTheorem2025Q34,
    "tn-g10-2025-q43a": svgTriangleBisector2025Q43a,
    "tn-g10-2025-q44b": svgDirectVariation2025Q44b,
    "tn-g10-2026-q34": svgIncenter2026Q34,
    "tn-g10-2026-q35": svgQuad2026Q35,
    "tn-g10-2026-q37": svgLighthouse37,
    "tn-g10-2026-q43a": svgSimilarTriangle2026Q43a,
    "tn-g10-2026-q43b": svgTangents43b,
  };

  global.EXAM_PREVIEW_DIAGRAMS = {
    renderSvg(examQuestionId, lang) {
      const fn = RENDERERS[examQuestionId];
      return fn ? fn(lang || "en") : null;
    },
    hasSvg(examQuestionId) {
      return Boolean(RENDERERS[examQuestionId]);
    },
  };
})(window);
