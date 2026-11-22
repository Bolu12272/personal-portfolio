
const projects = [
    {
        title: "Personal Portfolio",
        description: "A responsive website showcasing my skills and projects.",
        category: "Web Development"
    },
    {
        title: "Student Database",
        description: "A project for managing student information.",
        category: "Database"
    },
    {
        title: "Business Planning",
        description: "A project focused on business planning and strategy.",
        category: "Business"
    }
];


const postsContainer = document.getElementById("posts-container");
const apiStatus = document.getElementById("api-status");

const apiUrl = "https://jsonplaceholder.typicode.com/posts";

async function fetchPosts() {
    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }

        const posts = await response.json();

        return posts;

    } catch (error) {
        console.error("Error:", error);
        return [];
    }
}
function createPostCard(post) {
    const article = document.createElement("article");
    article.classList.add("post-card");
    article.dataset.postId = post.id;

    const heading = document.createElement("h3");
    heading.textContent = post.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = post.body;

    article.appendChild(heading);
    article.appendChild(paragraph);

    return article;
}
function displayPosts(posts) {
    postsContainer.textContent = "";

    const postCards = posts.map(function(post) {
        return createPostCard(post);
    });

    postCards.forEach(function(card) {
        postsContainer.appendChild(card);
    });
}
let allPosts = [];

async function loadPosts() {
    apiStatus.textContent = "Loading posts...";

    allPosts = await fetchPosts();

    if (allPosts.length === 0) {
        apiStatus.textContent = "Unable to load posts. Please try again.";
        return;
    }

    displayPosts(allPosts);

    apiStatus.textContent = `Showing ${allPosts.length} posts`;
}

loadPosts();
const searchInput = document.getElementById("search-input");
const filterSelect = document.getElementById("filter-select");

function getFilteredPosts() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedUser = filterSelect.value;

    return allPosts.filter(function(post) {
        const matchesSearch =
            post.title.toLowerCase().includes(searchTerm) ||
            post.body.toLowerCase().includes(searchTerm);

        const matchesUser =
            selectedUser === "all" ||
            String(post.userId) === selectedUser;

        return matchesSearch && matchesUser;
    });
}

function handleFilterChange() {
    const filteredPosts = getFilteredPosts();

    displayPosts(filteredPosts);

    apiStatus.textContent =
        `Showing ${filteredPosts.length} of ${allPosts.length} posts`;
}

searchInput.addEventListener("input", handleFilterChange);
filterSelect.addEventListener("change", handleFilterChange);
postsContainer.addEventListener("click", function(event) {
    const selectedCard = event.target.closest(".post-card");

    if (!selectedCard || !postsContainer.contains(selectedCard)) {
        return;
    }

    const postId = selectedCard.dataset.postId;

    apiStatus.textContent = `You selected post number ${postId}`;
});


const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("message-error").textContent = "";

    nameInput.removeAttribute("aria-invalid");
    emailInput.removeAttribute("aria-invalid");
    messageInput.removeAttribute("aria-invalid");

    let isValid = true;

    if (name.length < 3) {
        document.getElementById("name-error").textContent =
            "Name must be at least 3 characters.";

        nameInput.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if (!emailPattern.test(email)) {
        document.getElementById("email-error").textContent =
            "Please enter a valid email address.";

        emailInput.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if (message.length < 10) {
        document.getElementById("message-error").textContent =
            "Message must be at least 10 characters.";

        messageInput.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    alert("Your form has passed validation!");
});


const themeToggle = document.getElementById("theme-toggle");

let savedPreference = null;

try {
    const storedPreference = localStorage.getItem("portfolio-preference");

    if (storedPreference !== null) {
        savedPreference = JSON.parse(storedPreference);
    }
} catch (error) {
    console.error("Could not read saved preference:", error);
}

if (savedPreference && savedPreference.theme === "dark") {
    document.body.classList.add("dark-theme");
}

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");

    const currentTheme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";

    try {
        localStorage.setItem(
            "portfolio-preference",
            JSON.stringify({ theme: currentTheme })
        );
    } catch (error) {
        console.error("Could not save theme preference:", error);
    }
});
console.log(projects);