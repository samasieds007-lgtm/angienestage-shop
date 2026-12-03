// Shop page only: show products, filtered by the ?category= part of the URL.
// shop.html                    -> all products
// shop.html?category=dresses   -> dresses only
// shop.html?category=diffusers -> diffusers only
const productList = document.getElementById("product-list");
const shopTitle = document.getElementById("shop-title");

// Show products on the page.
// "all" shows everything, otherwise only the chosen category.
function renderProducts(category) {
    let shown = products;
    if (category !== "all") {
        shown = products.filter((p) => p.category === category);
    }
    productList.innerHTML = shown.map(productCardHTML).join("");
}

// Set the title, highlight the active nav link and show the products
function filterProducts(category) {
    if (category === "dresses") {
        shopTitle.textContent = "Featured Dresses";
    } else if (category === "diffusers") {
        shopTitle.textContent = "Featured Diffusers";
    } else {
        category = "all";
        shopTitle.textContent = "All Products";
    }

    document.querySelectorAll(".navbar nav a").forEach((a) => a.classList.remove("active"));
    document.getElementById("nav-" + category).classList.add("active");

    renderProducts(category);
}

// When the page opens, read the category from the URL
const params = new URLSearchParams(window.location.search);
filterProducts(params.get("category") || "all");
