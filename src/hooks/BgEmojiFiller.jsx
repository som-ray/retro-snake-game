export default function BgEmojiFiller(bgElemet) {
  if (!bgElemet) return;

  const step = 80;
  const { width, height } = bgElemet.getBoundingClientRect();

  const cols = Math.floor(width / step);
  const rows = Math.floor(height / step);
  const totalCells = cols * rows;

  bgElemet.style.display = "grid";
  bgElemet.style.justifyContent = "center";
  bgElemet.style.alignContent = "center";
  bgElemet.style.gridTemplateRows = `repeat(${rows}, ${step}px)`;
  bgElemet.style.gridTemplateColumns = `repeat(${cols}, ${step}px)`;

  bgElemet.innerHTML = Array.from(
    { length: totalCells },
    () => `<span class="bg-icons">🐍</span>`
  ).join("");
}
