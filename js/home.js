// Landing page only: show a few featured products.
// Picks three dresses and one diffuser from the catalog.
const featuredIds = [1, 4, 7, 12];

const featuredList = document.getElementById("featured-list");
const featured = products.filter((p) => featuredIds.includes(p.id));
featuredList.innerHTML = featured.map(productCardHTML).join("");
