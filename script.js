const defaultCoffees = [
  {
    id: 1,
    name: "Cappuccino",
    shop: "Classic Roast",
    rating: 5,
    review: "Rich espresso with creamy, silky milk foam."
  },
  {
    id: 2,
    name: "Iced Americano",
    shop: "Bean House",
    rating: 4,
    review: "Refreshing and bold, great for hot afternoons."
  }
];

let coffees = JSON.parse(localStorage.getItem("coffees")) || defaultCoffees;

const form = document.getElementById("coffee-form");
const coffeeList = document.getElementById("coffee-list");
const filterRating = document.getElementById("filter-rating");
const totalReviewsEl = document.getElementById("total-reviews");
const avgRatingEl = document.getElementById("avg-rating");
const stars = document.querySelectorAll("#star-rating span");
const ratingInput = document.getElementById("rating-value");

function setStarSelection(value) {
  ratingInput.value = value;
  stars.forEach((star) => {
    star.classList.toggle("active", Number(star.dataset.value) <= value);
  });
}

stars.forEach((star) => {
  star.addEventListener("click", () => {
    setStarSelection(Number(star.dataset.value));
  });
});

function saveCoffees() {
  localStorage.setItem("coffees", JSON.stringify(coffees));
}

function updateStats() {
  totalReviewsEl.textContent = coffees.length;
  if (coffees.length === 0) {
    avgRatingEl.textContent = "0.0";
    return;
  }
  const sum = coffees.reduce((acc, item) => acc + Number(item.rating), 0);
  avgRatingEl.textContent = (sum / coffees.length).toFixed(1);
}

function renderCoffees() {
  const filter = filterRating.value;
  const filtered =
    filter === "all"
      ? coffees
      : coffees.filter((item) => String(item.rating) === filter);

  coffeeList.innerHTML = "";

  if (filtered.length === 0) {
    coffeeList.innerHTML = '<div class="empty-msg">No coffee ratings found.</div>';
    updateStats();
    return;
  }

  filtered.forEach((item) => {
    const div = document.createElement("div");
    div.className = "coffee-item";
    div.innerHTML = `
      <div class="coffee-item-header">
        <h3>${item.name}</h3>
        <span class="stars-display">${"★".repeat(item.rating)}${"☆".repeat(5 - item.rating)}</span>
      </div>
      ${item.shop ? `<div class="coffee-shop">${item.shop}</div>` : ""}
      <p>${item.review}</p>
      <button class="delete-btn" onclick="deleteCoffee(${item.id})">Delete</button>
    `;
    coffeeList.appendChild(div);
  });

  updateStats();
}

function deleteCoffee(id) {
  coffees = coffees.filter((item) => item.id !== id);
  saveCoffees();
  renderCoffees();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("coffee-name").value.trim();
  const shop = document.getElementById("coffee-shop").value.trim();
  const rating = Number(ratingInput.value);
  const review = document.getElementById("coffee-review").value.trim();

  if (!name || !review) return;

  coffees.unshift({
    id: Date.now(),
    name,
    shop,
    rating,
    review
  });

  saveCoffees();
  renderCoffees();
  form.reset();
  setStarSelection(5);
});

filterRating.addEventListener("change", renderCoffees);

// Initial load
setStarSelection(5);
renderCoffees();