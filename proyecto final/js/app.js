// Estado de la aplicación
let cart = JSON.parse(localStorage.getItem('motoCart')) || [];

// Elementos del DOM
const inventoryContainer = document.getElementById('inventory-container');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTax = document.getElementById('cart-tax');
const cartTotalAmount = document.getElementById('cart-total-amount');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const filterBtns = document.querySelectorAll('.filter-btn');

// Elementos de Checkout
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout');
const backToCartBtn = document.getElementById('back-to-cart');
const confirmCheckoutBtn = document.getElementById('confirm-checkout');

// Elementos de Factura
const invoiceModal = document.getElementById('invoice-modal');
const closeInvoiceBtn = document.getElementById('close-invoice');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Si el sistema de auth existe, actualizamos la UI del header
    if (typeof authService !== 'undefined') {
        authService.updateUI();
    }
    
    renderInventory('all');
    updateCartUI();
});

// Función para Notificaciones Toast
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '<i class="fa-solid fa-circle-check"></i>' : '<i class="fa-solid fa-circle-exclamation"></i>';
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// Renderizar Inventario
function renderInventory(category) {
    inventoryContainer.innerHTML = '';
    const filteredProducts = category === 'all' ? inventory : inventory.filter(product => product.category === category);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <span class="product-badge">${product.category === 'moto' ? 'Motocicleta' : 'Accesorio'}</span>
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="btn-add" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-cart-plus"></i> Añadir al Carrito
                </button>
            </div>
        `;
        inventoryContainer.appendChild(card);
    });
}

// Filtros
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderInventory(btn.dataset.category);
    });
});

// Lógica del Carrito
function addToCart(productId) {
    const product = inventory.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`${product.name} añadido al carrito`, 'success');
    
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.3) rotate(10deg)';
    setTimeout(() => cartIcon.style.transform = 'scale(1) rotate(0deg)', 300);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showToast('Producto eliminado del carrito', 'error');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('motoCart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="empty-cart"><i class="fa-solid fa-cart-arrow-down"></i><p>Tu carrito está vacío</p><span>Agrega productos para comenzar</span></div>`;
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toFixed(2)} c/u</div>
                </div>
                <div class="cart-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.12;
    const total = subtotal + tax;
    
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTax.textContent = `$${tax.toFixed(2)}`;
    cartTotalAmount.textContent = `$${total.toFixed(2)}`;
}

// Generar Factura
function generateInvoice() {
    const customerName = document.getElementById('customer-name').value.trim();
    const customerId = document.getElementById('customer-id').value.trim();
    const customerPhone = document.getElementById('customer-phone').value.trim() || 'No especificado';
    const paymentMethod = document.getElementById('payment-method').value;

    if (!customerName || !customerId || !paymentMethod) {
        showToast('⚠️ Faltan datos: Completa Nombre, RUC/Cédula y Método de Pago', 'error');
        return;
    }

    if (cart.length === 0) {
        showToast('⚠️ El carrito está vacío', 'error');
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.12;
    const total = subtotal + tax;

    document.getElementById('invoice-date').textContent = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    document.getElementById('invoice-number').textContent = `FAC-${Date.now().toString().slice(-6)}`;
    
    document.getElementById('invoice-customer').textContent = customerName;
    document.getElementById('invoice-id').textContent = customerId;
    document.getElementById('invoice-phone').textContent = customerPhone;
    document.getElementById('invoice-payment').textContent = paymentMethod;

    document.getElementById('invoice-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('invoice-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('invoice-total').textContent = `$${total.toFixed(2)}`;

    document.getElementById('invoice-items').innerHTML = cart.map(item => `
        <tr>
            <td>${item.quantity}</td>
            <td>${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>$${(item.price * item.quantity).toFixed(2)}</td>
        </tr>
    `).join('');

    cart = [];
    saveCart();
    updateCartUI();
    
    checkoutModal.classList.remove('active');
    document.getElementById('checkout-form').reset();
    
    invoiceModal.classList.add('active');
    showToast('¡Factura generada con éxito!', 'success');
}

// Event Listeners
cartBtn.addEventListener('click', () => cartModal.classList.add('active'));
closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
checkoutBtn.addEventListener('click', () => { cartModal.classList.remove('active'); checkoutModal.classList.add('active'); });
closeCheckoutBtn.addEventListener('click', () => { checkoutModal.classList.remove('active'); cartModal.classList.add('active'); });
backToCartBtn.addEventListener('click', () => { checkoutModal.classList.remove('active'); cartModal.classList.add('active'); });
confirmCheckoutBtn.addEventListener('click', (e) => { e.preventDefault(); generateInvoice(); });
closeInvoiceBtn.addEventListener('click', () => invoiceModal.classList.remove('active'));

window.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('active');
    if (e.target === checkoutModal) checkoutModal.classList.remove('active');
    if (e.target === invoiceModal) invoiceModal.classList.remove('active');
});