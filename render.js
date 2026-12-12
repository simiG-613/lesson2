function render() {
  const title = `יום ${day}`;
  const controls = `<button onclick="nextDay(water)">💧 השקיה</button>
    <button onclick="nextDay(sun)">🌞 שמש</button>
    <button onclick="nextDay(fertilize)">🧪 דשן (${plant.fertilizer})</button>`;
  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    <h2>${title}</h2>
    ${plantCard(plant)}
    <p style="min-height:50px">${log}</p>
    <div>${controls}</div>
  </div>`;
}
