document.addEventListener("DOMContentLoaded", () => {

    const search = document.getElementById("search");
    const cards = document.querySelectorAll(".product-card");
    const categoryButtons = document.querySelectorAll(".categories button");

    let selectedCategory = "Todos";

    // Mensagem quando não existem resultados
    const empty = document.createElement("p");
    empty.textContent = "No collections found.";
    empty.style.textAlign = "center";
    empty.style.margin = "30px";
    empty.hidden = true;

    document.querySelector(".gallery").after(empty);

    // Pesquisa e filtros
    function filterProducts() {

        const query = search.value.toLowerCase().trim();
        let visible = 0;

        cards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();
            const description = card.querySelector(".description").textContent.toLowerCase();
            const label = card.querySelector(".product-label").textContent.toLowerCase();

            const matchesSearch =
                title.includes(query) || description.includes(query);

            const matchesCategory =
                selectedCategory === "Todos" ||
                label.includes(selectedCategory.toLowerCase());

            if (matchesSearch && matchesCategory) {
                card.style.display = "";
                visible++;
            } else {
                card.style.display = "none";
            }
        });

        empty.hidden = visible !== 0;
    }

    search.addEventListener("input", filterProducts);

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            filterProducts();
        });

    });

    // Janela de Preview
    const modal = document.createElement("div");

    modal.className = "preview-modal";

    modal.innerHTML = `
        <div class="preview-content">
            <button class="close-preview">&times;</button>
            <img class="preview-image" src="" alt="Product preview">
            <h2 class="preview-title"></h2>
            <p class="preview-description"></p>
            <div class="preview-information"></div>
        </div>
    `;

    document.body.appendChild(modal);

    const closeButton = modal.querySelector(".close-preview");

    cards.forEach(card => {

        const previewButton = card.querySelector(".preview-btn");

        previewButton.addEventListener("click", () => {

            modal.querySelector(".preview-image").src =
                card.querySelector("img").src;

            modal.querySelector(".preview-title").textContent =
                card.querySelector("h3").textContent;

            modal.querySelector(".preview-description").textContent =
                card.querySelector(".description").textContent;

            modal.querySelector(".preview-information").textContent =
                card.querySelector(".product-details").textContent;

            modal.classList.add("active");

            document.body.style.overflow = "hidden";
        });

    });

    function closePreview() {

        modal.classList.remove("active");

        document.body.style.overflow = "";
    }

    closeButton.addEventListener("click", closePreview);

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closePreview();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closePreview();
        }

    });

});
