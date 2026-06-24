// Arrow Functions
// Real-world application: Used heavily in React functional components, event handlers, and callbacks.

// Traditional Function
function add(a, b) {
    return a + b;
}

// Arrow Function
const addArrow = (a, b) => a + b;

console.log(add(5, 3)); // 8
console.log(addArrow(5, 3)); // 8

// Arrow function with no parameters
const greet = () => console.log("Hello, React Developer!");
greet();

// Arrow function with one parameter (parentheses are optional)
const square = x => x * x;
console.log(square(4)); // 16

// In React (Conceptual Example):
// const Button = ({ onClick }) => <button onClick={onClick}>Click Me</button>;
