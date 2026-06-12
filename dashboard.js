// ================================
// dashboard.js
// ================================

let allUsers = [];

let usersChart;
let postsChart;
let commentsChart;
let responseChart;

let responseTimes = [];

async function loadDashboard() {

    const loading =
        document.getElementById("loading");

    loading.style.display = "block";

    loading.textContent = "Loading...";

    const startTime =
        performance.now();

    try {

        addLog("Fetching Users...");
        addLog("Fetching Posts...");
        addLog("Fetching Comments...");

        const [users, posts, comments] =
            await Promise.all([

                getUsers(),

                getPosts(),

                getComments()

            ]);

        const endTime =
            performance.now();

        const responseTime =
            ((endTime - startTime) / 1000)
            .toFixed(2);

        responseTimes.push(responseTime);

        allUsers = users;

        displayStats(users, posts, comments);

        displayUsers(users);

        displayPosts(posts);

        drawMiniCharts(users, posts, comments);

        drawResponseChart();

        addLog(
            `Dashboard Loaded Successfully (${responseTime}s)`
        );

        loading.style.display = "none";

    }

    catch (error) {

        loading.textContent =
            "Something went wrong.";

        addLog("API Error");

        console.log(error);

    }

}// ===============================
// Statistics
// ===============================

function displayStats(users, posts, comments) {

    document.getElementById("usersCount").textContent =
        users.length;

    document.getElementById("postsCount").textContent =
        posts.length;

    document.getElementById("commentsCount").textContent =
        comments.length;

}

// ===============================
// Display Users
// ===============================

function displayUsers(users) {

    const usersDiv =
        document.getElementById("users");

    usersDiv.innerHTML = "";

    users.forEach(user => {

        usersDiv.innerHTML += `

        <div class="user">

            <div class="userInfo">

                <div class="avatar">

                    ${user.name.charAt(0)}

                </div>

                <div class="userText">

                    <h4>${user.name}</h4>

                    <p>${user.email}</p>

                    <span class="company">

                        ${user.company.name}

                    </span>

                </div>

            </div>

        </div>

        `;

    });

}

// ===============================
// Display Latest Posts
// ===============================

function displayPosts(posts) {

    const postsDiv =
        document.getElementById("posts");

    postsDiv.innerHTML = "";

    posts
        .slice(0, 10)
        .forEach(post => {

            postsDiv.innerHTML += `

            <div class="post">

                <h4>${post.title}</h4>

                <p>${post.body}</p>

            </div>

            `;

        });

}// ===============================
// Mini Charts
// ===============================

function drawMiniCharts(users, posts, comments) {

    if (usersChart) usersChart.destroy();

    if (postsChart) postsChart.destroy();

    if (commentsChart) commentsChart.destroy();

    // Users Chart

    usersChart = new Chart(

        document.getElementById("usersChart"),

        {

            type: "line",

            data: {

                labels: [

                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun"

                ],

                datasets: [

                    {

                        data: [

                            2,
                            4,
                            5,
                            7,
                            8,
                            users.length

                        ],

                        borderColor: "#2f6cf7",

                        backgroundColor:
                            "rgba(47,108,247,.15)",

                        fill: true,

                        tension: 0.4,

                        borderWidth: 3

                    }

                ]

            },

            options: {

                plugins: {

                    legend: {

                        display: false

                    }

                },

                scales: {

                    x: {

                        display: false

                    },

                    y: {

                        display: false

                    }

                }

            }

        }

    );

    // Posts Chart

    postsChart = new Chart(

        document.getElementById("postsChart"),

        {

            type: "line",

            data: {

                labels: [

                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun"

                ],

                datasets: [

                    {

                        data: [

                            10,
                            20,
                            35,
                            60,
                            80,
                            posts.length

                        ],

                        borderColor: "#24a148",

                        backgroundColor:
                            "rgba(36,161,72,.15)",

                        fill: true,

                        tension: 0.4,

                        borderWidth: 3

                    }

                ]

            },

            options: {

                plugins: {

                    legend: {

                        display: false

                    }

                },

                scales: {

                    x: {

                        display: false

                    },

                    y: {

                        display: false

                    }

                }

            }

        }

    );

    // Comments Chart

    commentsChart = new Chart(

        document.getElementById("commentsChart"),

        {

            type: "line",

            data: {

                labels: [

                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun"

                ],

                datasets: [

                    {

                        data: [

                            50,
                            120,
                            200,
                            320,
                            450,
                            comments.length

                        ],

                        borderColor: "#9b51e0",

                        backgroundColor:
                            "rgba(155,81,224,.15)",

                        fill: true,

                        tension: 0.4,

                        borderWidth: 3

                    }

                ]

            },

            options: {

                plugins: {

                    legend: {

                        display: false

                    }

                },

                scales: {

                    x: {

                        display: false

                    },

                    y: {

                        display: false

                    }

                }

            }

        }

    );

}// ===============================
// API Response Time Chart
// ===============================

function drawResponseChart() {

    if (responseChart) {

        responseChart.destroy();

    }

    responseChart = new Chart(

        document.getElementById("responseChart"),

        {

            type: "line",

            data: {

                labels: [

                    "10:15",
                    "10:16",
                    "10:17",
                    "10:18",
                    "10:19",
                    "10:20"

                ],

                datasets: [

                    {

                        label: "Users API",

                        data: [

                            1.2,
                            1.6,
                            1.4,
                            1.8,
                            1.5,
                            1.3

                        ],

                        borderColor: "#2f6cf7",

                        backgroundColor:
                            "rgba(47,108,247,.15)",

                        fill: true,

                        tension: 0.4,

                        borderWidth: 3

                    },

                    {

                        label: "Posts API",

                        data: [

                            0.9,
                            1.1,
                            1.3,
                            1.2,
                            1.0,
                            1.2
                        ],
                        borderColor: "#24a148",
                        backgroundColor: "rgba(36,161,72,.15)",
                        fill: true,
                        tension: 0.4,
                        borderWidth: 3
                    },
                    {
                        label: "Comments API",
                        data: [
                            1.5,
                            1.4,
                            1.8,
                            1.6,
                            1.3,
                            1.1
                        ],
                        borderColor: "#9b51e0",
                        backgroundColor: "rgba(155,81,224,.15)",
                        fill: true,
                        tension: 0.4,
                        borderWidth: 3
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: true,
                        position: "top"
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: "Seconds"
                        }
                    }
                }
            }
        }
    );
}
// Refresh Button
document.getElementById("refreshBtn")
    .addEventListener(
        "click",
        () => {
            addLog(
                "Refreshing Dashboard..."
            );
            loadDashboard();
        }
    );
// Load Dashboard
loadDashboard();