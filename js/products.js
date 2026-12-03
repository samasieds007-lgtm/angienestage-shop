// Product catalog data (dresses and diffusers)
// category must be "dresses" or "diffusers" - the nav links use these names
const products = [
    {
        id: 1,
        category: "dresses",
        name: "Teal Floral Lace-Up Ruffle Dress",
        price: 5,
        description: "Vibrant teal floral midi dress featuring a criss-cross lace-up V-neck and ruffled hem.",
        image: "images/dress1.jpeg"
    },
    {
        id: 2,
        category: "dresses",
        name: "Royal Orchid Satin Dress",
        price: 2,
        description: "A perfect blend of elegance and professionalism. Your go to dress for the office and beyond.",
        image: "images/dress2.jpeg"
    },
    {
        id: 3,
        category: "dresses",
        name: "Geometric Warp Dress",
        price: 3,
        description: "Classic style. For special occasions.",
        image: "images/dress3.jpeg"
    },
    {
        id: 4,
        category: "dresses",
        name: "Lavender Butterfly Elegance Dress",
        price: 4,
        description: "Perfect for outings, church, special occasions and everyday elegance.",
        image: "images/dress4.jpeg"
    },
    {
        id: 5,
        category: "dresses",
        name: "Blossom Grace Floral Dress",
        price: 3,
        description: "Perfect for dates, parties and everyday wear.",
        image: "images/dress5.jpeg"
    },
    {
        id: 6,
        category: "diffusers",
        name: "Berry Red Reed Diffuser",
        price: 4,
        description: "Square glass bottle with a rose gold cap and black reeds. A rich fruity scent.",
        image: "images/diffuser1.jpeg"
    },
    {
        id: 7,
        category: "diffusers",
        name: "Bamboo & Jasmine Oil Diffuser",
        price: 5,
        description: "Green glass bottle with black reeds. A fresh bamboo and jasmine scent.",
        image: "images/diffuser2.jpeg"
    },
    {
        id: 8,
        category: "diffusers",
        name: "Lavender Bloom Diffuser",
        price: 4,
        description: "Clear glass bottle with dried flowers inside and white reeds. A calming lavender scent.",
        image: "images/diffuser3.jpeg"
    },
    {
        id: 9,
        category: "diffusers",
        name: "Ocean Blue Ribbed Diffuser",
        price: 3,
        description: "Blue ribbed glass bottle with natural reeds. A lovely piece for any shelf.",
        image: "images/diffuser4.jpeg"
    },
    {
        id: 10,
        category: "diffusers",
        name: "Honey Glow Diffuser",
        price: 3,
        description: "Clear glass bottle with a yellow cap and natural reeds. A warm, cosy scent.",
        image: "images/diffuser5.jpeg"
    },
    {
        id: 11,
        category: "diffusers",
        name: "Midnight Black Reed Diffuser",
        price: 6,
        description: "Dark glass bottle with black reeds and dried grass tips. A bold luxury scent.",
        image: "images/diffuser6.jpeg"
    },
    {
        id: 12,
        category: "dresses",
        name: "Tie-Dye Sundress",
        price: 5,
        description: "A sleeveless, shoulder-strap mini dress in an eye-catching white.",
        image: "images/dress6.jpeg"
    }
];

// Builds the HTML for one product card (used by home.js and shop.js)
function productCardHTML(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" />
            <div class="product-info">
                <div>
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                </div>
                <div class="product-bottom">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}
