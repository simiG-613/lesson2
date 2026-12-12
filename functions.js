//חלק א
//א1
const squere =n => { return n*n};
console.log(squere(5));

//א2
function greet(name, greeting = "שלום") {
    return greeting + " " + name;
}
//א3
const calculate = (a, b, operation) => operation(a, b);

console.log(calculate(5, 3, (x, y) => x + y)); // 8
console.log(calculate(5, 3, (x, y) => x - y)); // 2
console.log(calculate(5, 3, (x, y) => x * y));

