// =====================================
// THE MOST BEAUTIFUL ELEGANCE
// JavaScript File
// =====================================

// 1. Mobile Navigation

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}

// 2. Product Filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        productCards.forEach(function (card) {

            const productCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                productCategory === selectedCategory
            ) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }

        });
    });
});

// 3. Product Details

const products = {
    "gold-necklace": {
        name: "Golden Necklace",
        price: "$45.00",
        description: "A beautiful golden necklace with a timeless and elegant design.",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900"
    },

    "elegant-ring": {
        name: "Elegant Ring",
        price: "$35.00",
        description: "A delicate ring designed to add beauty to your everyday style.",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900"
    },

    "gold-bracelet": {
        name: "Gold Bracelet",
        price: "$40.00",
        description: "A stylish bracelet that adds a luxurious touch to your look.",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900"
    },

    "pearl-earrings": {
        name: "Pearl Earrings",
        price: "$30.00",
        description: "Beautiful pearl earrings for a soft and elegant appearance.",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900"
    },

    "classic-necklace": {
        name: "Classic Necklace",
        price: "$50.00",
        description: "A classic jewelry piece suitable for special occasions.",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900"
    },

    "diamond-ring": {
        name: "Diamond Style Ring",
        price: "$55.00",
        description: "An elegant ring inspired by the beauty of sparkling diamonds.",
        image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=900"
    }
};

const detailName = document.querySelector("#detail-name");
const detailPrice = document.querySelector("#detail-price");
const detailDescription = document.querySelector("#detail-description");
const detailImage = document.querySelector("#detail-image");

if (detailName && detailPrice && detailDescription && detailImage) {

    const parameters = new URLSearchParams(window.location.search);
    const productId = parameters.get("product");

    const selectedProduct = products[productId];

    if (selectedProduct) {

        detailName.textContent = selectedProduct.name;
        detailPrice.textContent = selectedProduct.price;
        detailDescription.textContent = selectedProduct.description;
        detailImage.src = selectedProduct.image;
        detailImage.alt = selectedProduct.name;

        document.title = selectedProduct.name + " | The Most Beautiful Elegance";

    } else {

        detailName.textContent = "Product Not Found";
        detailPrice.textContent = "";
        detailDescription.textContent = "Please return to our collection and choose a product.";
        detailImage.alt = "Product not found";

    }
}

// 4. Add to Bag Button

const addCartButton = document.querySelector(".add-cart");
const cartMessage = document.querySelector("#cart-message");

if (addCartButton && cartMessage) {

    addCartButton.addEventListener("click", function () {

        const productName = document.querySelector("#detail-name").textContent;

        cartMessage.textContent = productName + " added to your bag!";

    });
}

// 5. Contact Form Validation

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formMessage.textContent =
            "Thank you! Your message has been received in this demo.";

        contactForm.reset();

    });
}