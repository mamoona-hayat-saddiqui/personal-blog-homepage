// Dummy blog data
const posts = [
  { title: "Building a Responsive Website", category: "tech", img: "https://picsum.photos/400/250?1", desc: "Learn how to make your website look great on any device.", date: "Oct 15, 2025" },
  { title: "Exploring the Mountains of Hunza", category: "travel", img: "hunza.jpg", desc: "A breathtaking journey through the stunning Hunza Valley.", date: "Oct 10, 2025" },
  { title: "Top 5 JavaScript Tips", category: "tech", img: "javascript tips.png", desc: "Boost your JS skills with these must-know tricks.", date: "Oct 9, 2025" },
  { title: "Street Food in Lahore", category: "food", img: "street food in lahore.jpg", desc: "Exploring Lahore’s spicy, flavorful, and irresistible street food.", date: "Oct 8, 2025" },
  { title: "My Solo Trip to Skardu", category: "travel", img: "skardu.jpg", desc: "Why traveling solo can be your most rewarding adventure.", date: "Oct 5, 2025" },
  { title: "Delicious Homemade Pasta", category: "food", img: "pasta.jpg", desc: "Easy recipe for rich and creamy homemade pasta.", date: "Oct 3, 2025" },
  { title: "React vs Vanilla JS", category: "tech", img: "react vs vanilla.jpg", desc: "Which one should you learn in 2025? Let’s compare.", date: "Oct 1, 2025" },
];

// DOM elements
const blogContainer = document.getElementById("blog-container");
const pagination = document.getElementById("pagination");
const filterButtons = document.querySelectorAll(".filter-btn");

// Pagination setup
const postsPerPage = 3;
let currentPage = 1;
let filteredPosts = posts;

// Render posts
function displayPosts() {
  blogContainer.innerHTML = "";
  const start = (currentPage - 1) * postsPerPage;
  const end = start + postsPerPage;
  const postsToShow = filteredPosts.slice(start, end);

  postsToShow.forEach(post => {
    const card = document.createElement("div");
    card.classList.add("blog-card");
    card.innerHTML = `
      <img src="${post.img}" alt="${post.title}">
      <div class="blog-content">
        <h3>${post.title}</h3>
        <p>${post.desc}</p>
        <p class="blog-date">${post.date}</p>
      </div>
    `;
    blogContainer.appendChild(card);
  });

  displayPagination();
}

// Render pagination
function displayPagination() {
  pagination.innerHTML = "";
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.classList.add("page-btn");
    btn.innerText = i;
    if (i === currentPage) btn.classList.add("active");

    btn.addEventListener("click", () => {
      currentPage = i;
      displayPosts();
    });

    pagination.appendChild(btn);
  }
}

// Filter logic
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");
    filteredPosts = category === "all" ? posts : posts.filter(p => p.category === category);
    currentPage = 1;
    displayPosts();
  });
});

// Initial render
displayPosts();
