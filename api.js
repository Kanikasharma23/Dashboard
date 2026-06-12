// API URLs
const USERS_API =
    "https://jsonplaceholder.typicode.com/users";

const POSTS_API =
    "https://jsonplaceholder.typicode.com/posts";

const COMMENTS_API =
    "https://jsonplaceholder.typicode.com/comments";

// Fetch Users
async function getUsers() {
    const response = await fetch(USERS_API);
    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }
    return await response.json();
}
// Fetch Posts
async function getPosts() {
    const response = await fetch(POSTS_API);
    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }
    return await response.json();
}

// Fetch Comments
async function getComments() {
    const response = await fetch(COMMENTS_API);
    if (!response.ok) {
        throw new Error("Failed to fetch comments");
    }
    return await response.json();
}

// API Logger
function addLog(message) {
    const logs = document.getElementById("apiLogs");
    if (!logs) return;
    const li = document.createElement("li");
    li.textContent =
        `${new Date().toLocaleTimeString()} : ${message}`;
    logs.prepend(li);
}