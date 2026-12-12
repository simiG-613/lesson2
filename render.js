function render() {
  let title = `יום ${day}`;
  let controls = `<button onclick="nextDay(water)">💧 השקיה</button>
    <button onclick="nextDay(sun)">🌞 שמש</button>
    <button onclick="nextDay(fertilize)">🧪 דשן (${plant.fertilizer})</button>`;

  // אם יש תוצאה - מחליפים את הכותרת, ובמקום שלושת הכפתורים מציגים כפתור "משחק חדש"
  const result = getResult();
  if (result !== null) {
    if (result === "grown") {
      title = `${plant.emoji} הצמח גדל! כל הכבוד`;
    } else {
      title = `🥀 הצמח נבל`;
    }
    controls = `<button onclick="startGame()">🔄 משחק חדש</button>`;
  }

  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    <h2>${title}</h2>
    ${plantCard(plant)}
    <p style="min-height:50px">${log}</p>
    <div>${controls}</div>
  </div>`;
}
