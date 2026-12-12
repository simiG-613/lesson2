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

function startGame() {
  plant = createPlant(Math.floor(Math.random() * 3) + 1);
  log = "הצמח נזרע! בחרי איך לטפל בו";
  day = 1;
  render();
}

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

//ד3

// בעיות אקראיות - מורידות בריאות, אבל לא מתחת ל-0
function caterpillars(p) {
  const damage = roll(10, 20);
  p.health = Math.max(0, p.health - damage);
  return `🐛 זחלים אכלו את העלים! הבריאות ירדה ב-${damage}`;
}

function heatWave(p) {
  const damage = roll(15, 25);
  p.health = Math.max(0, p.health - damage);
  return `🔥 גל חום! הבריאות ירדה ב-${damage}`;
}

function nextDay(careAction) {
  // 1. אם יש כבר תוצאה - יוצאים מהפונקציה
  if (getResult() !== null) {
    return;
  }

  // 2. מפעילים את פעולת הטיפול שהכפתור שלח (callback)
  log = careAction(plant);

  // 3. אם הצמח עוד לא גדל, מתרחשת בעיה באקראי
  if (plant.height < plant.goal) {
    const problem = Math.random() < 0.7 ? caterpillars : heatWave;
    log = log + "<br>" + problem(plant);
  }

  // 4. עולים יום ומציירים מחדש
  day++;
  render();
}

//ד4

function getResult() {
  // null - אין תוצאה, "grown" - הצמח גדל, "wilted" - הצמח נבל
  if (plant.height >= plant.goal) {
    return "grown";
  }
  if (plant.health <= 0) {
    return "wilted";
  }
  return null;
}

startGame();