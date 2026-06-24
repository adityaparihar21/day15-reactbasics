// Modules (import & export)
// Real-world application: Splitting code into multiple files. In React, every component is usually in its own file and imported where needed.

// Importing named exports (must use the exact names and curly braces)
import { add, subtract } from './math.js';

// Importing default export (can be named anything, no curly braces)
import multiply from './math.js';

console.log("Add:", add(5, 3));       // 8
console.log("Subtract:", subtract(10, 4)); // 6
console.log("Multiply:", multiply(4, 3));  // 12

// In React (Conceptual Example):
// import React, { useState, useEffect } from 'react';
// import CustomButton from './components/CustomButton';
// export default App;
