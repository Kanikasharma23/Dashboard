// search.js
// Debounce Function
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}

// Search Users by Name or Email
function searchUsers(searchText) {
    const filteredUsers = allUsers.filter(user => {
        return (
            user.name.toLowerCase().includes(searchText.toLowerCase()) ||
            user.email.toLowerCase().includes(searchText.toLowerCase())
        );
    });
    displayUsers(filteredUsers);
}

// Search Input
const searchInput = document.getElementById("search");
searchInput.addEventListener(
    "keyup",
    debounce(function () {
        searchUsers(this.value);
    }, 500)
);