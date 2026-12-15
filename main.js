/* Product catalogue — edit prices/names here */
const PRODUCTS = [
  { name: "Healthy 32 Ingredients Health Mix | Sprouted Millets, Grains & Protein Blend", price: 369, cat: "health", icon: "🥣" },
  { name: "Traditional Kuzhambu Powder for Authentic South Indian Taste", price: 249, cat: "masala", icon: "🌶️" },
  { name: "Saivamanam Rasam Powder – The Soul of Traditional South Indian Rasam", price: 309, cat: "masala", icon: "🍲" },
  { name: "Black Wheat Chapatti Flour – Anti-oxidant rich", price: 99, cat: "health", icon: "🌾" },
  { name: "Sunlight-Enriched & Naturally Sedimented Cold-Pressed Coconut Oil", price: 179, cat: "oil", icon: "🥥" },
  { name: "Raw Turmeric Powder (Pasu Manjal Thool) – From Our Soil to Your Kitchen", price: 189, cat: "masala", icon: "🟡" },
  { name: "Ragi Thattai – The Crispy Millet Snack Rooted in Tradition and Health", price: 239, cat: "snack", icon: "🍘" },
  { name: "Palm Jaggery Coconut Burfi – Tradition You Can Taste", price: 249, cat: "sweet", icon: "🍬" },
  { name: "Kadalai Urundai – The Traditional Energy Sweet from South India", price: 239, cat: "sweet", icon: "🥜" },
  { name: "Ellu Urundai – Heritage Sweet Every Mom Can Trust", price: 229, cat: "sweet", icon: "⚫" },
  { name: "Saivamanam Ragi Mixture – Healthy South Indian Snack", price: 219, cat: "snack", icon: "🥨" },
  { name: "Stone-Pressed Castor Oil – Pure, Slow-Heated & Handcrafted for Wellness", price: 209, cat: "oil", icon: "🫗" }
];

const CAT_LABELS = {
  health: "Health Mix",
  masala: "Masala & Powders",
  oil: "Cold-Pressed Oils",
  sweet: "Traditional Sweets",
  snack: "Snacks"
};

function productCard(p) {
  return `
    <article class="product-card">
      <div class="product-thumb">${p.icon}</div>
      <div class="product-tag">${CAT_LABELS[p.cat] || ""}</div>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-price">₹${p.price}.00</div>
    </article>
  `;
}

/* Homepage: render first 8 products */
const featuredGrid = document.getElementById("featured-grid");
if (featuredGrid) {
  featuredGrid.innerHTML = PRODUCTS.slice(0, 8).map(productCard).join("");
}

/* Products page: render all + filter */
const allGrid = document.getElementById("all-products");
if (allGrid) {
  const render = (cat) => {
    const list = cat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
    allGrid.innerHTML = list.map(productCard).join("");
  };
  render("all");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.cat);
    });
  });
}

/* Footer year */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();