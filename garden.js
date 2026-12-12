// חלק ד - הגינה שלי
let plant;
let log;
let day;
const roll = (min, max) => {return Math.floor(Math.random() * (max - min + 1)) + min};

function createPlant(choice) {
  // if: 1 חמניה, 2 עגבנייה, כל השאר גזר (return בתוך כל תנאי)
  // name, emoji, height, goal, health, maxHealth, power, fertilizer - אלה המאפיינים של האובייקט
  if (choice === 1) {
    return { name: "חמניה", emoji: "🌻", height: 0, goal: 100, health: 120, maxHealth: 120, power: 10, fertilizer: 2 };
  }
  if (choice === 2) {
    return { name: "עגבנייה", emoji: "🍅", height: 0, goal: 100, health: 90, maxHealth: 90, power: 14, fertilizer: 2 };
  }
  return { name: "גזר", emoji: "🥕", height: 0, goal: 100, health: 100, maxHealth: 100, power: 12, fertilizer: 2 };
}

function plantCard(p) {
  // HTML: מחזירה מחרוזת של כרטיס עם אימוג'י, שם, שני פסים והמספרים
  return `<div style="border:2px solid #333;border-radius:12px;width:260px;margin:20px auto;padding:12px">
    <div style="font-size:60px">${p.emoji}</div>
    <h2>${p.name}</h2>
    ${progressBar(p.height, p.goal, "#2e9e5b")}
    <p>📏 ${p.height} / ${p.goal} ס"מ</p>
    ${progressBar(p.health, p.maxHealth, "#e0a030")}
    <p>💚 ${p.health} / ${p.maxHealth}</p>
  </div>`;
}

function render() {
  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    ${plantCard(plant)}
  </div>`;
}

function startGame() {
  plant = createPlant(Math.floor(Math.random() * 3) + 1);
  log = "הצמח נזרע! בחרי איך לטפל בו";
  day = 1;
  render();
}

startGame();

//ד2 


function water(p) {
  // roll(p.power - 3, p.power + 3) - כמה הצמח גבה
  // Math.min - מוסיפים לגובה, אבל לא מעל היעד
  // מחזירים הודעה עם האימוג'י, השם והגידול
  let grow =roll(p.power - 3, p.power + 3);

 p.height=Math.min(p.goal, p.height+grow);
 return `${p.emoji} ${p.name} הושקתה וגבהה ב-${grow} ס"מ`;

}

function sun(p) {
  // Math.random() < 0.3 - ב-30 אחוז יש ענן, ומחזירים הודעה בלי צמיחה
  // roll(p.power + 5, p.power * 2) - הגידול ביום שמשי
  if(Math.random()<0.3)
  {
    return "יום מעונן אין צמיחה"
  }
    let grow =roll(p.power +5, p.power * 2);

 p.height=Math.min(p.goal, p.height+grow);
 return `☀️ ${p.emoji} ${p.name} נהנתה מיום שמשי וגבהה ב-${grow} ס"מ`;
}

function fertilize(p, amount = 30) {
  // p.fertilizer === 0 - נגמר הדשן, מחזירים הודעה
  // Math.min - מורידים דשן ומוסיפים בריאות, אבל לא מעל המקסימום
  if(p.fertilizer===0)
    return "נגמר הדשן";
 p.fertilizer--;
 p.health=Math.min(p.maxHealth,p.health+amount)
 return "הצמח קיבל דשן";
}