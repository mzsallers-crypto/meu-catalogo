document.addEventListener("DOMContentLoaded", async () => {

    const API = "https://catalogo-admin.paypaldongah.workers.dev/api/public/products";

    const gallery = document.querySelector(".gallery");
    const search = document.getElementById("search");
    const categoryButtons = document.querySelectorAll(".categories button");

    let products = [];
    let selectedCategory = "Todos";

    function escapeHTML(text) {
        return String(text ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    async function loadProducts() {
        gallery.innerHTML = "<p>Loading collections...</p>";

        try {
            const response = await fetch(API);

            if (!response.ok) {
                throw new Error("Could not load products");
            }

            products = await response.json();

            renderProducts();

        } catch (error) {
            gallery.innerHTML =
                "<p>Unable to load collections. Please try again later.</p>";
            console.error(error);
        }
    }

    function renderProducts() {
        const query = search.value.toLowerCase().trim();

        const filtered = products.filter(product => {

            const matchesSearch =
                product.title.toLowerCase().includes(query) ||
                (product.description || "").toLowerCase().includes(query);

            const matchesCategory =
                selectedCategory === "Todos" ||
                (product.category || "").toLowerCase() ===
                selectedCategory.toLowerCase();

            return matchesSearch && matchesCategory;
        });

        gallery.innerHTML = "";

        if (filtered.length === 0) {
            gallery.innerHTML = "<p>No collections found.</p>";
            return;
        }

        filtered.forEach(product => {

            const card = document.createElement("article");
            card.className = "product-card";
const price = Number(product.price).toFixed(2);

const message = `Hello! I would like to purchase:

${product.title}
Price: $${price}

Please send me the payment options and methods as soon as possible.
Thank you!`;

const telegramURL = `https://t.me/urfavoritemz?text=${encodeURIComponent(message)}`;
            card.innerHTML = `
                <div class="product-image">
                    <img src="${escapeHTML(product.image)}"
                         alt="${escapeHTML(product.title)}">
                    <span class="product-label">
                        ${escapeHTML(product.category)}
                    </span>
                </div>

                <div class="product-info">
                    <h3>${escapeHTML(product.title)}</h3>

                    <p class="description">
                        ${escapeHTML(product.description)}
                    </p>

                    <div class="product-details">
                        <span>${escapeHTML(product.file_count)} FILES</span>
                        <span>${escapeHTML(product.size)}</span>
                    </div>

                    <div class="price">$${Number(product.price).toFixed(2)}</div>

                    <div class="product-actions">
                        <button class="preview-btn">PREVIEW</button>
                        <a href="${telegramURL}" target="_blank" rel="noopener noreferrer" class="buy-btn">
                            BUY NOW<br>$${Number(product.price).toFixed(2)}
                        </a>
                    </div>
                </div>
            `;

            const previewButton = card.querySelector(".preview-btn");

            previewButton.addEventListener("click", () => {
                showPreview(product);
            });

            gallery.appendChild(card);
        });
    }

    function showPreview(product) {
    const modal = document.createElement("div");
    modal.className = "preview-modal active";

    const media = product.preview_url
        ? `<video class="preview-video" controls autoplay playsinline>
            <source src="${escapeHTML(product.preview_url)}" type="video/mp4">
           </video>`
        : `<img class="preview-image" src="${escapeHTML(product.image)}" alt="Preview">`;

    modal.innerHTML = `
        <div class="preview-content">
            <button class="close-preview">&times;</button>
            ${media}
            <h2 class="preview-title">${escapeHTML(product.title)}</h2>
            <p class="preview-description">${escapeHTML(product.description)}</p>
            <div class="preview-information">
                ${escapeHTML(product.size)} |
                ${escapeHTML(product.file_count)} FILES
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = "hidden";

    function closeModal() {
        const video = modal.querySelector("video");
        if (video) video.pause();
        modal.remove();
        document.body.style.overflow = "";
    }

    modal.querySelector(".close-preview")
        .addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });
    }

    search.addEventListener("input", renderProducts);

    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {

            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            renderProducts();
        });
    });

    await loadProducts();

});
