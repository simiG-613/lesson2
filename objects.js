//חלק ב
// ב1
// יצירת אובייקט ספר
let book = {
    title: "עגור הברונזה",
    author:"מיה קינן",
    pages: 500,
    price: 59.90
};


console.log(`${book.title} - ${book.pages}`);


book.inStock = true;


book.price = 49.90;

console.log(book);

//ב2


function bookCard(b) {
    return `
        <div class="book-card" style="border:1px solid #ccc; border-radius:8px; padding:12px; margin:10px; width:220px;">
            <h2>${b.title}</h2>
            <p>מחבר: ${b.author}</p>
            <p>עמודים: ${b.pages}</p>
            <p>מחיר: ${b.price} ש"ח</p>
        </div>
    `;
}

let sampleBook = {
    title: "מבוך הבדולח",
    author: "מיה קינן",
    pages: 320,
    price: 55
};

// (הכרטיס של sampleBook מוצג בסעיף ב3, לצד הספר השני)


//ב3
function createBook(title, author, pages, price = 50) {
    return {
        title: title,
        author: author,
        pages: pages,
        price: price
    };
}

// ספר שני שנוצר בעזרת הפונקציה (בלי מחיר - יקבל 50)
let secondBook = createBook("אמבטיה בתיה", "מנוחה פוקס",12);
console.log(secondBook);


// הצגת שני הכרטיסים זה לצד זה (בתוך div#books שב-index.html)
function render() {
    document.getElementById("books").innerHTML = `
        <div style="display:flex;">
            ${bookCard(sampleBook)}
            ${bookCard(secondBook)}
        </div>
    `;
}

render();

//ב4
// מורידה אחוזים ממחיר הספר - משנה את האובייקט המקורי עצמו
function discount(b, percent) {
    b.price = Math.round(b.price * (100 - percent)) / 100;
}

// מופעלת מהכפתור: 10% הנחה על הספר הראשון, ואז הצגה מחדש
function giveDiscount() {
    discount(sampleBook, 10);
    render();
}

// מוסיפה 1 למספר
function addOne(n) {
    n = n + 1;
    return n;
}

let x = 5;
addOne(x);
console.log(x); // 5 - המספר עובר כעותק, ולכן x לא השתנה

x = addOne(x);
console.log(x); // 6 - רק כשמכניסים את התוצאה חזרה ל-x הוא משתנה

