// Async/Await (Revision)
// Real-world application: Fetching data from APIs, handling background tasks. Extremely common in React inside the useEffect hook.

// Simulating an API call
const fetchUserData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true; // Change to false to simulate an error
            if (success) {
                resolve({ id: 1, name: "Aditya", role: "Developer" });
            } else {
                reject("Failed to fetch user data.");
            }
        }, 1500);
    });
};

// Using async/await to handle the promise
const loadData = async () => {
    try {
        console.log("Fetching data...");
        // execution pauses here until the promise resolves
        const data = await fetchUserData(); 
        console.log("Data received:", data);
    } catch (error) {
        // Handle any errors that occurred during the fetch
        console.error("Error:", error);
    } finally {
        console.log("Fetch operation complete.");
    }
};

loadData();

// In React (Conceptual Example):
// useEffect(() => {
//     const getData = async () => {
//         const response = await fetch('https://api.example.com/data');
//         const result = await response.json();
//         setData(result);
//     };
//     getData();
// }, []);
