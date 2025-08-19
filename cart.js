let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

// Fetch produkdari API
async function fetchProducts() {
    const apiUrl = 'https://fakestoreapi.com/products';
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error('Ada masalah dengan pengambilan data:', error);
    }
}

// render buat produk api
function renderProducts(products) {
    const cartContainer = document.getElementById('cartItems');
    cartContainer.innerHTML = cartItems.map(item => `
        <div class="flex items-center mb-4 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
            <img class="h-16 w-16 object-cover rounded-lg mr-4 shadow-sm" 
                 src="${item.image}" 
                 alt="${item.title}"
                 onerror="this.src='https://via.placeholder.com/64x64?text=No+Image'">
            <div class="flex-1">
                <h2 class="text-lg font-semibold text-gray-800">${item.title}</h2>
                <span class="text-green-600 font-bold">Rp ${item.price.toFixed(2)}</span>
            </div>
            <button onclick="removeItem(${item.id})" 
                    class="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors duration-200"
                    title="Remove item">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
            </button>
        </div>
    `).join('');

    updateItemCount();
    calculateTotals();
}

// tambahin prouk ke keranjang
function addToCart(id, name, price, image) {
    const existingItem = cartItems.find(item => item.id === id);
    if (existingItem) {
        alert(`Produk ${name} sudah ada di keranjang!`);
    } else {
        cartItems.push({ id, name, price, image });
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        renderCart();
        alert(`Produk ${name} telah ditambahkan ke keranjang!`);
    }
}

// buat tampilan keranjang
function renderCart() {
    const cartContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartFooter = document.getElementById('cartFooter');

    if (cartItems.length === 0) {
        cartContainer.innerHTML = '';
        emptyCart.classList.remove('hidden');
        cartFooter.classList.add('hidden');
    } else {
        emptyCart.classList.add('hidden');
        cartFooter.classList.remove('hidden');
        
        cartContainer.innerHTML = cartItems.map(item => `
            <div class="flex items-center mb-4 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <img class="h-16 w-16 object-cover rounded-lg mr-4 shadow-sm" 
                     src="${item.image}" 
                     alt="${item.name}"
                     onerror="this.src='https://via.placeholder.com/64x64?text=No+Image'">
                <div class="flex-1">
                    <h2 class="text-lg font-semibold text-gray-800">${item.name}</h2>
                    <span class="text-green-600 font-bold">Rp ${item.price.toFixed(2)}</span>
                </div>
                <button onclick="removeItem(${item.id})" 
                        class="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors duration-200"
                        title="Remove item">
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
        `).join('');
    }

    updateItemCount();
    calculateTotals();
}

// Calculate totals
function calculateTotals() {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `Rp ${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `Rp ${total.toFixed(2)}`;
}

// Update item count
function updateItemCount() {
    const count = cartItems.length;
    document.getElementById('itemCount').textContent = `(${count} item${count !== 1 ? 's' : ''})`;
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.disabled = count === 0;
}

// Remove item
function removeItem(id) {
    cartItems = cartItems.filter(item => item.id !== id);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    renderCart();
}

// Checkout function
function checkout() {
    if (cartItems.length === 0) return;

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    alert(`Total belanja Anda: Rp ${total.toFixed(2)}`);
    
    // Simulasi checkout
    cartItems = [];
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    renderCart();
    document.getElementById('successMessage').classList.remove('hidden');
}


document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    fetchProducts();
});
