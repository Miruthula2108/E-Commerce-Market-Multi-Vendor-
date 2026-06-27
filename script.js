// 1. Core Products Array (Using your exact file names with spaces!)
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1999,
        image: "images/Wireless Headphones.jpeg",
        vendor: "Tech Store",
        rating: 5
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2999,
        image: "images/Smart Watch.jpeg",
        vendor: "Digital Hub",
        rating: 4
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 2499,
        image: "images/Running Shoes.jpeg",
        vendor: "Sports World",
        rating: 5
    },
    {
        id: 4,
        name: "Laptop Backpack",
        price: 1499,
        image: "images/Laptop Backpack.jpeg",
        vendor: "Bag Zone",
        rating: 4
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        price: 1799,
        image: "images/Bluetooth Speaker.jpeg",
        vendor: "Music Mart",
        rating: 5
    },
    {
        id: 6,
        name: "Gaming Mouse",
        price: 999,
        image: "images/Gaming Mouse.jpeg",
        vendor: "Game Store",
        rating: 3
    }
];

let cart = [];

// 2. Render Star Icons for Ratings
function renderStars(rating) {
    let starsHtml = '';
    for(let i = 1; i <= 5; i++) {
        if(i <= rating) {
            starsHtml += '<i class="fa-solid fa-star"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star" style="color: #ccc;"></i>';
        }
    }
    return starsHtml;
}

// 3. Inject and Display Products into Grid
function displayProducts(productsToRender) {
    const productsContainer = document.getElementById('products');
    
    // Safety check to ensure the element exists
    if (!productsContainer) {
        console.error("Error: Could not find element with id='products' in your HTML.");
        return;
    }
    
    productsContainer.innerHTML = '';

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="vendor-label">${product.vendor}</div>
            <div class="rating-stars">${renderStars(product.rating)}</div>
            <div class="card-price">₹${product.price}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                <i class="fa-solid fa-cart-shopping"></i> Add to Cart
            </button>
            <button class="wishlist-btn">
                <i class="fa-regular fa-heart"></i> Wishlist
            </button>
        `;
        productsContainer.appendChild(productCard);
    });
}

// 4. Search Filter
function searchProducts() {
    const searchQuery = document.getElementById('search').value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchQuery) || 
        product.vendor.toLowerCase().includes(searchQuery)
    );
    displayProducts(filteredProducts);
}

// 5. Add to Shopping Cart Array
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartUI();
    }
}

// 6. Refresh the Cart Table UI and Grand Total Counter
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total');
    const cartBadge = document.getElementById('cart-badge');
    
    if (!cartItemsContainer || !totalSpan || !cartBadge) return;
    
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="cart-item-info">
                    <img src="${item.image}" class="cart-item-img" alt="${item.name}">
                    <span class="cart-item-name">${item.name}</span>
                </div>
            </td>
            <td class="text-right cart-item-price">₹${item.price}</td>
            <td class="text-center">
                <button class="delete-btn" onclick="removeFromCart(${index})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;
        cartItemsContainer.appendChild(row);
        total += item.price;
    });

    totalSpan.innerText = total;
    cartBadge.innerText = cart.length;
}

// 7. Remove item from tracking array
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// 8. Handle simulated checkout trigger
function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }
    alert("Checkout sequence completed securely!");
    cart = [];
    updateCartUI();
}

// 9. Page Lifecycle Hook
window.onload = () => {
    displayProducts(products);
};