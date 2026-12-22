const cart = [];
let activeCategory = "all";

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty++;
  else cart.push({name, price, qty: 1});
  renderCart();
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1700);
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = total.toLocaleString("uk-UA") + " ₴";
  const box = document.getElementById("cart-items");
  if (!cart.length) {
    box.innerHTML = "<p>Кошик поки порожній.</p>";
    return;
  }
  box.innerHTML = cart.map((item, index) => `
    <div class="cart-row">
      <div><b>${item.name}</b><br>${item.qty} × ${item.price.toLocaleString("uk-UA")} ₴</div>
      <button onclick="removeFromCart(${index})">Видалити</button>
    </div>`).join("");
}
function removeFromCart(index) { cart.splice(index, 1); renderCart(); }
function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
  document.getElementById("overlay").classList.toggle("show");
}

function filterProducts() {
  const query = document.getElementById("search").value.toLowerCase().trim();
  let visible = 0;
  document.querySelectorAll(".product-card").forEach(card => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesSearch = card.dataset.name.toLowerCase().includes(query);
    card.style.display = matchesCategory && matchesSearch ? "" : "none";
    if (matchesCategory && matchesSearch) visible++;
  });
  document.getElementById("empty-state").style.display = visible ? "none" : "block";
}
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    filterProducts();
  });
});
document.getElementById("search").addEventListener("input", filterProducts);
