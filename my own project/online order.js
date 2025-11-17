let allProducts = [];

// -------- Fetch Products --------
fetch('online order.json')
  .then(response => response.json())
  .then(products => {
    allProducts = products;
    displayProducts(allProducts);
  });

// -------- Display Products --------
function displayProducts(products) {
  const container = document.getElementById("menuitems");
  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("col-md-3", "col-sm-6", "mb-4");

    card.innerHTML = `
      <div class="card p-3">
        <img src="${product.image}" class="img-fluid rounded" />
        <h5 class="mt-2">${product.name}</h5>
        <p>₹${product.price}</p>
        <button class="btn add-btn">Add to Cart</button>
      </div>
    `;

    card.querySelector(".add-btn").addEventListener("click", () => {
      addToCart(product);
      window.location.href = "order.html"; // move to cart page
    });

    container.appendChild(card);
  });
}

// -------- Add to Cart --------
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if product already exists → increase quantity
  let existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

// -------- Search Function --------
document.getElementById("searchBox").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(q)
  );
  displayProducts(filtered);
});
