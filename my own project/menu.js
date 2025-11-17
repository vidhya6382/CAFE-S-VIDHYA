fetch('menu.json')
  .then(response => response.json())
  .then(products => {
    const container = document.getElementById('menuitems');
    products.forEach(product => {
      const card = document.createElement('div');
      card.classList.add('productcard');
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p>Price: ₹${product.price}</p>
      `;
      container.appendChild(card);
    });
  })
const container = document.getElementById("productContainer");
let products = [];  
fetch("menu.json")
  .then(response => response.json())
  .then(data => {
      products = data;
      displayProducts(products);   
  })
  .catch(error => console.log("JSON Error:", error));
function displayProducts(list) {
    const container = document.getElementById("menuitems");
    container.innerHTML = "";  

    list.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("productcard");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p>Price: ₹${product.price}</p>
        `;

        container.appendChild(card);
    });
}
document.getElementById("searchBox").addEventListener("input", function () {
    const text = this.value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(text)
    );

    displayProducts(filtered);
});
