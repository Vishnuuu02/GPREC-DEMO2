function name() {
let count = 5;
let count = 10; // This will throw a SyntaxError because 'count' has already been declared in this scope.
count = 20;
}
console.log(count); // This will throw a ReferenceError because 'count' is not defined in this scope.