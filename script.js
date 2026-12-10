
// =================================
// STEP 16: CURIOSITY MINDS SEARCH
// =================================

const searchPages = [
    {
        title: "Astronomy",
        description: "Explore planets, stars, galaxies and black holes.",
        url: "astronomy.html"
    },
    {
        title: "Biology",
        description: "Discover the human body, animals and living organisms.",
        url: "biology.html"
    },
    {
        title: "Physics",
        description: "Explore forces, energy, motion and the laws of physics.",
        url: "physics.html"
    },
    {
        title: "Chemistry",
        description: "Discover atoms, elements and chemical reactions.",
        url: "chemistry.html"
    },
    {
        title: "What If?",
        description: "Explore fascinating hypothetical science scenarios.",
        url: "what-if.html"
    },
    {
        title: "Videos",
        description: "Watch Curiosity Minds science videos.",
        url: "videos.html"
    }
];

const searchInput = document.getElementById("siteSearch");
const searchResults = document.getElementById("searchResults");

if (searchInput && searchResults) {

    searchInput.addEventListener("input", function () {

        const query = this.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (query.length === 0) {
            return;
        }

        const matches = searchPages.filter(page =>
            page.title.toLowerCase().includes(query) ||
            page.description.toLowerCase().includes(query)
        );

        if (matches.length === 0) {
            searchResults.innerHTML =
                "<p>No matching topics found. Try another search.</p>";
            return;
        }

        matches.forEach(page => {

            const result = document.createElement("a");

            result.href = page.url;
            result.className = "search-result";

            const heading = document.createElement("strong");
            heading.textContent = page.title;

            const description = document.createElement("span");
            description.textContent = page.description;

            result.appendChild(heading);
            result.appendChild(description);

            searchResults.appendChild(result);
        });

    });
}

/* =================================
   STEP 17: MOBILE MENU
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}

// =================================
// STEP 21: ARTICLE SEARCH & FILTER
// =================================

const articleSearch = document.getElementById("articleSearch");
const articleCards = document.querySelectorAll(".library-article");
const filterButtons = document.querySelectorAll(".filter-btn");
const noArticles = document.getElementById("noArticles");

if (articleSearch && articleCards.length > 0) {

    let selectedCategory = "all";

    function filterArticles() {

        const searchText = articleSearch.value
            .toLowerCase()
            .trim();

        let visibleCount = 0;

        articleCards.forEach(card => {

            const category = card.dataset.category;
            const content = card.textContent.toLowerCase();

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const matchesSearch =
                content.includes(searchText);

            const visible = matchesCategory && matchesSearch;

            card.hidden = !visible;

            if (visible) {
                visibleCount++;
            }

        });

        if (noArticles) {
            noArticles.hidden = visibleCount !== 0;
        }

    }

    articleSearch.addEventListener("input", filterArticles);

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            selectedCategory = this.dataset.category;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            filterArticles();

        });

    });

}
