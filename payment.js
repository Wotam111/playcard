// ==========================================
// SISTEMA DE PAGO - Simple
// ==========================================

// Inicializar página de pago
function initPayment() {
    loadOrderSummary();

    // Cambio de método de pago
    var paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    for (var i = 0; i < paymentMethods.length; i++) {
        paymentMethods[i].onchange = function () {
            handlePaymentMethodChange(this.value);
        };
    }

    // Formulario de checkout
    var form = document.getElementById('checkoutForm');
    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();
            handleCheckout();
        };
    }

    // Selección visual de método de pago
    var methodLabels = document.querySelectorAll('.payment-method');
    for (var i = 0; i < methodLabels.length; i++) {
        methodLabels[i].onclick = function () {
            var allMethods = document.querySelectorAll('.payment-method');
            for (var j = 0; j < allMethods.length; j++) {
                allMethods[j].classList.remove('selected');
            }
            this.classList.add('selected');
        };
    }
}

// Cargar resumen de orden
function loadOrderSummary() {
    var cart = getCart();
    var totals = getCartTotal();

    // Si el carrito está vacío, redirigir
    if (cart.length === 0) {
        window.location.href = 'index.html';
        return;
    }

    // Mostrar items
    var itemsList = document.getElementById('orderItemsList');
    if (itemsList) {
        var html = '';
        for (var i = 0; i < cart.length; i++) {
            var item = cart[i];
            var itemTotal = item.price * item.quantity;

            html += '<div class="order-item">';
            html += '  <div class="order-item-image">' + item.icon + '</div>';
            html += '  <div class="order-item-details">';
            html += '    <div class="order-item-name">' + item.name + '</div>';
            html += '    <div class="order-item-quantity">Cantidad: ' + item.quantity + '</div>';
            html += '  </div>';
            html += '  <div class="order-item-price">' + currency + itemTotal.toFixed(2) + '</div>';
            html += '</div>';
        }
        itemsList.innerHTML = html;
    }

    // Actualizar totales
    var subtotalEl = document.getElementById('orderSubtotal');
    var taxEl = document.getElementById('orderTax');
    var totalEl = document.getElementById('orderTotal');

    if (subtotalEl) subtotalEl.textContent = currency + totals.subtotal.toFixed(2);
    if (taxEl) taxEl.textContent = currency + totals.tax.toFixed(2);
    if (totalEl) totalEl.textContent = currency + totals.total.toFixed(2);
}

// Manejar cambio de método de pago
function handlePaymentMethodChange(method) {
    var cardDetails = document.getElementById('cardDetails');

    if (cardDetails) {
        if (method === 'card') {
            cardDetails.style.display = 'block';
            cardDetails.innerHTML = `
                <div class="input-group">
                    <label class="input-label">Número de Tarjeta</label>
                    <input type="text" class="input" name="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19">
                </div>
                <div class="card-input-group">
                    <div class="input-group">
                        <label class="input-label">Vencimiento</label>
                        <input type="text" class="input" name="cardExpiry" placeholder="MM/AA" maxlength="5">
                    </div>
                    <div class="input-group">
                        <label class="input-label">CVV</label>
                        <input type="text" class="input" name="cardCVV" placeholder="123" maxlength="4">
                    </div>
                </div>
            `;
        } else if (method === 'paypal') {
            cardDetails.style.display = 'block';
            cardDetails.innerHTML = `
                <div class="alert alert-info">
                    <strong>💰 PayPal</strong><br>
                    Serás redirigido a PayPal para completar tu pago de forma segura.
                </div>
            `;
        } else if (method === 'transfer') {
            cardDetails.style.display = 'block';
            cardDetails.innerHTML = `
                <div class="alert alert-info">
                    <strong>🏦 Transferencia Bancaria</strong><br>
                    Después de confirmar tu orden, recibirás los datos bancarios por email para realizar la transferencia.
                </div>
            `;
        }
    }
}

// Mostrar mensaje visual
function showMessage(type, message) {
    var messageDiv = document.createElement('div');
    messageDiv.className = 'alert alert-' + type;
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '100px';
    messageDiv.style.right = '20px';
    messageDiv.style.zIndex = '9999';
    messageDiv.style.minWidth = '300px';
    messageDiv.style.animation = 'slideDown 0.3s ease';
    messageDiv.innerHTML = '<strong>' + (type === 'success' ? '✓ ' : '✗ ') + '</strong>' + message;

    document.body.appendChild(messageDiv);

    setTimeout(function () {
        messageDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(function () {
            messageDiv.remove();
        }, 300);
    }, 4000);
}

// Manejar checkout
function handleCheckout() {
    // Obtener datos del formulario
    var fullName = document.querySelector('input[name="fullName"]').value;
    var email = document.querySelector('input[name="email"]').value;
    var phone = document.querySelector('input[name="phone"]').value;
    var paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    // Validar campos básicos
    if (!fullName || !email) {
        showMessage('error', 'Por favor completa todos los campos requeridos');
        return;
    }

    // Validar email
    if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        showMessage('error', 'Por favor ingresa un email válido');
        return;
    }

    // Validar tarjeta si es necesario
    if (paymentMethod === 'card') {
        var cardNumber = document.querySelector('input[name="cardNumber"]');
        var cardExpiry = document.querySelector('input[name="cardExpiry"]');
        var cardCVV = document.querySelector('input[name="cardCVV"]');

        if (!cardNumber || !cardExpiry || !cardCVV ||
            !cardNumber.value || !cardExpiry.value || !cardCVV.value) {
            showMessage('error', 'Por favor completa los datos de la tarjeta');
            return;
        }

        // Validar formato de tarjeta
        if (cardNumber.value.replace(/\s/g, '').length < 13) {
            showMessage('error', 'Número de tarjeta inválido');
            return;
        }
    }

    // Mostrar loading
    var submitBtn = document.querySelector('button[type="submit"]');
    var originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Procesando...';

    // Simular procesamiento
    setTimeout(function () {
        // Crear orden
        var customerData = {
            name: fullName,
            email: email,
            phone: phone
        };

        var order = createOrder(customerData, paymentMethod);

        // Mostrar mensaje de éxito
        showMessage('success', '¡Compra exitosa! Redirigiendo...');

        // Limpiar carrito
        clearCart();

        // Guardar orden para la página de éxito
        sessionStorage.setItem('lastOrder', JSON.stringify(order));

        // Redirigir después de mostrar mensaje
        setTimeout(function () {
            window.location.href = 'success.html';
        }, 1500);
    }, 2000);
}
