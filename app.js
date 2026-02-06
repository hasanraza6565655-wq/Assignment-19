// 🟢 Exercise 1: Add Two Numbers
function add(a, b) {
  return a + b;
}

console.log(add(2, 3));   // 5
console.log(add(10, 5));  // 15


// 🟢 Exercise 2: Multiply Two Numbers
function multiply(a, b) {
  return a * b;
}

console.log(multiply(2, 4)); // 8
console.log(multiply(5, 3)); // 15


// 🟢 Exercise 3: Say Hello
function greet(name) {
  return "Hello " + name;
}

console.log(greet("Hasan"));    // Hello Ali
console.log(greet("Ali"));  // Hello Ahmed


// 🟢 Exercise 4: Check Even Number
function isEven(num) {
  return num % 2 === 0;
}

console.log(isEven(4)); // true
console.log(isEven(7)); // false


// 🟢 Exercise 5: Count Array Items
function countItems(arr) {
  return arr.length;
}

console.log(countItems([1, 2, 3]));  // 3
console.log(countItems(["a", "b"])); // 2


// 🟢 Exercise 6: Find Bigger Number
function bigger(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}

console.log(bigger(5, 10)); // 10
console.log(bigger(20, 3)); // 20
