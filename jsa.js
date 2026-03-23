const codeLines = [
  'award.add({',
  '  1. title: "공모전 이름",',
  '  result: "대상",',
  '  year: "2025"',
  '});',
  '',
  'award.add({',
  '  2. title: "디자인 어워드",',
  '  result: "우수상",',
  '  year: "2024"',
  '});',
  '',
  'award.add({',
  '  3. title: "브랜딩 프로젝트",',
  '  result: "입선",',
  '  year: "2023"',
  '});'
];

const codeBox = document.getElementById("codeBox");

let lineIndex = 0;

function typeLine() {
  if (lineIndex < codeLines.length) {
    const p = document.createElement("p");
    p.textContent = codeLines[lineIndex];
    codeBox.appendChild(p);

    lineIndex++;
    setTimeout(typeLine, 150); // 속도 조절 가능
  }
}

typeLine();
