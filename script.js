document.addEventListener("DOMContentLoaded", () => {

    const search = document.getElementById("search");
    const gallery = document.querySelector(".gallery");
    const cards = [...document.querySelectorAll(".product-card")];
    const categoryButtons = document.querySelectorAll(".categories button");
    const empty = document.getElementById("empty");

    let selectedCategory = "Todos";

    // SEARCH AND CATEGORY FILTER

    function filterProducts() {

        const query = search.value.toLowerCase().trim();

        let visible = 0;

        cards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();

            const description = card.querySelector(".description").textContent.toLowerCase();

            const label = card.querySelector(".product-label").textContent.toLowerCase();

            const matchesSearch =
                title.includes(query) ||
                description.includes(query);

            let matchesCategory = true;

            if (selectedCategory !== "Todos") {
                matchesCategory =
                    label.includes(selectedCategory.toLowerCase());
            }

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


    // CATEGORY BUTTONS

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            filterProducts();

        });

    });


    // PREVIEW MODAL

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

            const title = card.querySelector("h3").textContent;

            const description = card.querySelector(".description").textContent;

            const image = card.querySelector("img").src;

            const details = card.querySelector(".product-details").textContent;

            modal.querySelector(".preview-image").src = image;

            modal.querySelector(".preview-title").textContent = title;

            modal.querySelector(".preview-description").textContent = description;

            modal.querySelector(".preview-information").textContent = details;

            modal.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });


    // CLOSE MODAL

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
