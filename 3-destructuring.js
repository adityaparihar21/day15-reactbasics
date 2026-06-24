// Destructuring
// Real-world application: Extracting properties from objects (like React props or state) and arrays (like useState hook return values).

// --- Object Destructuring ---
const user = {
    username: "adityaparihar",
    email: "aditya@example.com",
    address: {
        city: "Mumbai",
        country: "India"
    }
};

// Extracting properties
const { username, email } = user;
console.log(username, email);

// Nested destructuring
const { address: { city } } = user;
console.log(city);

// --- Array Destructuring ---
const colors = ["red", "green", "blue"];

const [primary, secondary] = colors;
console.log(primary); // red
console.log(secondary); // green

// In React (Conceptual Example):
// function UserProfile({ username, email }) { ... } // Destructuring props directly
// const [count, setCount] = useState(0); // Array destructuring for hook return values
