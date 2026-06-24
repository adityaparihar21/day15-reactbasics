// Spread Operator (...)
// Real-world application: Copying objects/arrays, updating state in React without mutating the original state, passing multiple props.

// --- Array Spread ---
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Combining arrays
const combinedArray = [...arr1, ...arr2];
console.log(combinedArray); // [1, 2, 3, 4, 5, 6]

// Copying an array
const copiedArray = [...arr1];

// --- Object Spread ---
const user = { name: "Aditya", age: 25 };

// Copying and updating an object (crucial for React state updates)
const updatedUser = { ...user, age: 26, location: "Mumbai" };
console.log(updatedUser); // { name: 'Aditya', age: 26, location: 'Mumbai' }

// In React (Conceptual Example):
// setUsers(prevUsers => [...prevUsers, newUser]); // Adding item to array state
// <Component {...props} /> // Passing all properties of an object as props
