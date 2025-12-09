// ==========================================
// CARRITO DE COMPRAS - Simple
// ==========================================

var cartOpen = false;

// Inicializar carrito
function initCart() {
    // Botón del carrito
    var cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.onclick = function () {
            toggleCart();
        };
    }

    // Botón de checkout
    var checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.onclick = function () {
            window.location.href = 'checkout.html';
        };
    }

    // Cerrar carrito al hacer click fuera
    document.onclick = function (e) {
        var dropdown = document.getElementById('cartDropdown');
        if (cartOpen && dropdown && !dropdown.contains(e.target) && e.target.id !== 'cartBtn') {
            closeCart();
        }
    };

    updateCartDisplay();
}

// Abrir/cerrar carrito
function toggleCart() {
    if (cartOpen) {
        closeCart();
    } else {
        openCart();
    }
}

function openCart() {
    var dropdown = document.getElementById('cartDropdown');
    if (dropdown) {
        dropdown.classList.add('active');
        cartOpen = true;
    }
}

function closeCart() {
    var dropdown = document.getElementById('cartDropdown');
    if (dropdown) {
        dropdown.classList.remove('active');
        cartOpen = false;
    }
}

// Agregar producto al carrito
function addProductToCart(productId) {
    addToCart(productId);
    updateCartDisplay();
    showMessage('Producto agregado al carrito');
}

// Remover producto del carrito
function removeProductFromCart(productId) {
    removeFromCart(productId);
    updateCartDisplay();
}

// Actualizar visualización del carrito
function updateCartDisplay() {
    var cart = getCart();
    var totals = getCartTotal();

    // Actualizar badge
    var badge = document.getElementById('cartBadge');
    if (badge) {
        if (totals.itemCount > 0) {
            badge.textContent = totals.itemCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }

    // Actualizar lista de items
    var cartItems = document.getElementById('cartItems');
    var cartEmpty = document.getElementById('cartEmpty');
    var checkoutBtn = document.getElementById('checkoutBtn');

    if (cart.length === 0) {
        if (cartItems) cartItems.style.display = 'none';
        if (cartEmpty) cartEmpty.style.display = 'block';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        if (cartItems) {
            cartItems.style.display = 'block';
            var html = '';

            for (var i = 0; i < cart.length; i++) {
                var item = cart[i];
                html += '<div class="cart-item">';
                html += '  <div class="cart-item-image">' + item.icon + '</div>';
                html += '  <div class="cart-item-details">';
                html += '    <div class="cart-item-name">' + item.name + '</div>';
                html += '    <div class="cart-item-price">' + currency + item.price + ' × ' + item.quantity + '</div>';
                html += '  </div>';
                html += '  <button class="cart-item-remove" onclick="removeProductFromCart(\'' + item.id + '\')">';
                html += '    ✕';
                html += '  </button>';
                html += '</div>';
            }

            cartItems.innerHTML = html;
        }

        if (cartEmpty) cartEmpty.style.display = 'none';
        if (checkoutBtn) checkoutBtn.disabled = false;
    }

    // Actualizar totales
    var subtotalEl = document.getElementById('cartSubtotal');
    var taxEl = document.getElementById('cartTax');
    var totalEl = document.getElementById('cartTotal');

    if (subtotalEl) subtotalEl.textContent = currency + totals.subtotal.toFixed(2);
    if (taxEl) taxEl.textContent = currency + totals.tax.toFixed(2);
    if (totalEl) totalEl.textContent = currency + totals.total.toFixed(2);
}

// Mostrar mensaje
function showMessage(text) {
    var message = document.createElement('div');
    message.className = 'alert alert-success';
    message.style.position = 'fixed';
    message.style.top = '100px';
    message.style.right = '20px';
    message.style.zIndex = '9999';
    message.textContent = text;

    document.body.appendChild(message);

    setTimeout(function () {
        message.remove();
    }, 2000);
}
