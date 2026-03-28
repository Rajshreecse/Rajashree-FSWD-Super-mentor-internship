let products = [
    {name: "Shirt", price: 400},
    {name: "Shoes", price: 800},
    {name: "Watch", price: 1200},
    {name: "Bag", price: 300}
];

function displayProducts(list) {
    let container = document.getElementById("products");
    container.innerHTML = "";

    list.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <h3>${p.name}</h3>
                <p>Price: ₹${p.price}</p>
            </div>
        `;
    });
}

function filterProducts() {
    let value = document.getElementById("filter").value;

    if (value === "low") {
        displayProducts(products.filter(p => p.price < 500));
    } else if (value === "high") {
        displayProducts(products.filter(p => p.price > 500));
    } else {
        displayProducts(products);
    }
}

displayProducts(products);