// Array Methods (map, filter, find)
// Real-world application: Rendering lists of components (map), removing items or applying search filters (filter), finding a specific item by ID (find).

const products = [
    { id: 1, name: "Laptop", price: 1000, inStock: true },
    { id: 2, name: "Phone", price: 500, inStock: false },
    { id: 3, name: "Tablet", price: 300, inStock: true },
];

// 1. map(): Transforms each element in the array and returns a new array.
const productNames = products.map(product => product.name);
console.log("Product Names:", productNames);
// React Use Case: Rendering a list of items
// {products.map(product => <li key={product.id}>{product.name}</li>)}

// 2. filter(): Returns a new array with elements that pass a test condition.
const inStockProducts = products.filter(product => product.inStock);
console.log("In Stock Products:", inStockProducts);
// React Use Case: Showing only active items, or filtering search results.

// 3. find(): Returns the FIRST element that passes a test condition.
const phone = products.find(product => product.name === "Phone");
console.log("Found Phone:", phone);
// React Use Case: Finding details of a specific item when viewing its details page.
