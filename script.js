
// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 4500,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Men's T-Shirt",
        category: "Fashion",
        price: 1200,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 4,
        name: "Ladies Handbag",
        category: "Fashion",
        price: 3000,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 5,
        name: "Modern Chair",
        category: "Home",
        price: 5500,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500"
    },
    {
        id: 6,
        name: "Digital Camera",
        category: "Electronics",
        price: 15000,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 7,
        name: "Sports Shoes",
        category: "Fashion",
        price: 3500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 8,
        name: "Home Lamp",
        category: "Home",
        price: 1800,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    }
];

// Shopping Cart
let cart = [];

// Display Products
function displayProducts(items) {
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML =
            '<div class="col-12 text-center"><h4>No products found!</h4></div>';
        return;
    }

    items.forEach(product => {
        productList.innerHTML += `
            <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}">

                    <div class="product-info">
                        <h5>${product.name}</h5>

                        <p class="text-muted">
                            ${product.category}
                        </p>

                        <p class="price">
                            Rs. ${product.price.toLocaleString("en-PK")}
                        </p>

                        <button class="btn btn-warning w-100"
                            onclick="addToCart(${product.id})">
                            Add To Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Add Product To Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to cart!");
}

// Update Cart
function updateCart() {
    const cartItems = document.getElementById("cartItems");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="text-center">Your cart is empty!</p>';
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="d-flex justify-content-between align-items-center mb-3 border-bottom pb-3">

                <div>
                    <h6>${item.name}</h6>
                    <p>Rs. ${item.price.toLocaleString("en-PK")}</p>
                </div>

                <div>
                    <button class="btn btn-sm btn-secondary"
                        onclick="changeQuantity(${item.id}, -1)">-</button>

                    <span class="mx-2">${item.quantity}</span>

                    <button class="btn btn-sm btn-secondary"
                        onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button class="btn btn-sm btn-danger ms-2"
                        onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    document.getElementById("cartCount").innerText = count;

    document.getElementById("cartTotal").innerText =
        total.toLocaleString("en-PK");
}

// Change Quantity
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    updateCart();
}

// Remove Product
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Product Search
document.getElementById("searchForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
    );

    displayProducts(filtered);
});

// Category Filter
document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", function() {

        document.querySelectorAll(".category-btn")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        const category = this.dataset.category;

        if (category === "All") {
            displayProducts(products);
        } else {
            const filtered = products.filter(
                p => p.category === category
            );

            displayProducts(filtered);
        }
    });
});

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    alert(
        "Thank you for shopping at MyShop!\n" +
        "Your total is Rs. " + total.toLocaleString("en-PK") +
        "\nThis is a demo checkout. No actual order has been placed."
    );
}

// Initial Display
displayProducts(products);
updateCart();
