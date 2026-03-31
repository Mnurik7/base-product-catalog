// --- ДАННЫЕ ---
const products = [
    { id: 1, title: "iPhone 13", price: 800, category: "phone", rating: 5 },
    { id: 2, title: "Samsung S21", price: 700, category: "phone", rating: 4 },
    { id: 3, title: "MacBook Air", price: 1200, category: "laptop", rating: 5 },
    { id: 4, title: "Dell XPS", price: 1100, category: "laptop", rating: 4 },
    { id: 5, title: "AirPods", price: 150, category: "audio", rating: 5 },
    { id: 6, title: "Sony Headphones", price: 200, category: "audio", rating: 4 },
    { id: 7, title: "iPad", price: 600, category: "tablet", rating: 5 },
    { id: 8, title: "Galaxy Tab", price: 500, category: "tablet", rating: 3 },
    { id: 9, title: "Keyboard", price: 50, category: "accessory", rating: 3 },
    { id: 10, title: "Mouse", price: 40, category: "accessory", rating: 4 },
    { id: 11, title: "Monitor", price: 300, category: "display", rating: 4 },
    { id: 12, title: "Webcam", price: 80, category: "accessory", rating: 3 }
  ];
  
  // --- СОСТОЯНИЕ ---
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  let filteredProducts = [];
  
  // --- DOM ---
  const productsEl = document.getElementById("products");
  const searchEl = document.getElementById("search");
  const minPriceEl = document.getElementById("min-price");
  const maxPriceEl = document.getElementById("max-price");
  const categoryEl = document.getElementById("category");
  const sortEl = document.getElementById("sort");
  const favoritesOnlyEl = document.getElementById("favorites-only");
  const resetEl = document.getElementById("reset");
  const emptyEl = document.getElementById("empty");
  const resultsCountEl = document.getElementById("results-count");
  
  // --- ЛОГИКА ---
  
  function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
  
  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }
    saveFavorites();
    render();
  }
  
  function applyFilters() {
    const query = searchEl.value.toLowerCase();
    const category = categoryEl.value;
    const minPrice = Number(minPriceEl.value) || 0;
    const maxPrice = Number(maxPriceEl.value) || Number.POSITIVE_INFINITY;
    const favoritesOnly = favoritesOnlyEl.checked;
  
    // фильтр по названию, категории и диапазону цен
    filteredProducts = products.filter(p =>
      p.title.toLowerCase().includes(query) &&
      (category === "" || p.category === category) &&
      p.price >= minPrice &&
      p.price <= maxPrice &&
      (!favoritesOnly || favorites.includes(p.id))
    );
  
    const sort = sortEl.value;
  
    // сортировка
    if (sort === "asc") {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === "desc") {
      filteredProducts.sort((a, b) => b.price - a.price);
    } else {
      // "рекомендации" — сортируем по рейтингу
      filteredProducts.sort((a, b) => b.rating - a.rating);
    }
  }
  
  function render() {
    applyFilters();
    resultsCountEl.textContent = `Найдено товаров: ${filteredProducts.length}`;
  
    productsEl.innerHTML = "";
  
    if (filteredProducts.length === 0) {
      emptyEl.classList.remove("hidden");
    } else {
      emptyEl.classList.add("hidden");
  
      filteredProducts.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";
  
        const isFav = favorites.includes(p.id);
  
        card.innerHTML = `
          <div class="title">${p.title}</div>
          <div class="category">${p.category}</div>
          <div class="price">$${p.price}</div>
          <button class="${isFav ? "favorite" : ""}">
            ${isFav ? "★ В избранном" : "☆ В избранное"}
          </button>
        `;
  
        card.querySelector("button").onclick = () => toggleFavorite(p.id);
  
        productsEl.appendChild(card);
      });
    }
  }
  
  // --- СОБЫТИЯ ---
  searchEl.addEventListener("input", render);
  minPriceEl.addEventListener("input", render);
  maxPriceEl.addEventListener("input", render);
  categoryEl.addEventListener("change", render);
  sortEl.addEventListener("change", render);
  favoritesOnlyEl.addEventListener("change", render);
  resetEl.addEventListener("click", () => {
    searchEl.value = "";
    minPriceEl.value = "";
    maxPriceEl.value = "";
    categoryEl.value = "";
    sortEl.value = "";
    favoritesOnlyEl.checked = false;
    render();
  });
  
  // --- СТАРТ ---
  render();