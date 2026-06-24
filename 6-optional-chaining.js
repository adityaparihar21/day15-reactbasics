// Optional Chaining (?.)
// Real-world application: Safely accessing deeply nested object properties when dealing with API responses that might have missing data. Prevents "Cannot read property of undefined" errors.

const user = {
    name: "Aditya",
    contact: {
        email: "aditya@example.com"
        // phone is deliberately omitted
    }
};

// Accessing existing property
console.log(user.contact?.email); // "aditya@example.com"

// Accessing missing property without optional chaining (Causes Error if contact is missing)
// console.log(user.contact.phone); 

// Accessing missing property WITH optional chaining
console.log(user.contact?.phone); // undefined

// Accessing a method that might not exist
console.log(user.getDetails?.()); // undefined

// In React (Conceptual Example):
// <div>{userData?.profile?.avatarUrl}</div> // Renders safely even if profile data hasn't loaded yet.
