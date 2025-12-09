// ==========================================
// ALMACENAMIENTO - LocalStorage Simple
// ==========================================

// Inicializar productos si no existen
function initProducts() {
    var products = localStorage.getItem('products');
    if (!products) {
        localStorage.setItem('products', JSON.stringify(initialProducts));
    }
}

// Obtener todos los productos
function getProducts() {
    var products = localStorage.getItem('products');
    if (products) {
        return JSON.parse(products);
    }
    return [];
}

// Guardar productos
function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

// Obtener un producto por ID
function getProductById(id) {
    var products = getProducts();
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            return products[i];
        }
    }
    return null;
}

// Agregar producto
function addProduct(product) {
    var products = getProducts();
    products.push(product);
    saveProducts(products);
}

// Actualizar producto
function updateProduct(id, newData) {
    var products = getProducts();
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            products[i] = newData;
            saveProducts(products);
            return true;
        }
    }
    return false;
}

// Eliminar producto
function deleteProduct(id) {
    var products = getProducts();
    var newProducts = [];
    for (var i = 0; i < products.length; i++) {
        if (products[i].id !== id) {
            newProducts.push(products[i]);
        }
    }
    saveProducts(newProducts);
}

// ========== CARRITO ==========

// Obtener carrito
function getCart() {
    var cart = localStorage.getItem('cart');
    if (cart) {
        return JSON.parse(cart);
    }
    return [];
}

// Guardar carrito
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Agregar al carrito
function addToCart(productId) {
    var cart = getCart();
    var product = getProductById(productId);

    if (!product) return;

    // Buscar si ya existe en el carrito
    var found = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart[i].quantity = cart[i].quantity + 1;
            found = true;
            break;
        }
    }

    // Si no existe, agregarlo
    if (!found) {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            icon: product.icon,
            quantity: 1
        });
    }

    saveCart(cart);
}

// Remover del carrito
function removeFromCart(productId) {
    var cart = getCart();
    var newCart = [];
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id !== productId) {
            newCart.push(cart[i]);
        }
    }
    saveCart(newCart);
}

// Limpiar carrito
function clearCart() {
    localStorage.setItem('cart', JSON.stringify([]));
}

// Calcular total del carrito
function getCartTotal() {
    var cart = getCart();
    var subtotal = 0;
    var itemCount = 0;

    for (var i = 0; i < cart.length; i++) {
        subtotal = subtotal + (cart[i].price * cart[i].quantity);
        itemCount = itemCount + cart[i].quantity;
    }

    var tax = subtotal * taxRate;
    var total = subtotal + tax;

    return {
        subtotal: subtotal,
        tax: tax,
        total: total,
        itemCount: itemCount
    };
}

// ========== ÓRDENES ==========

// Obtener órdenes
function getOrders() {
    var orders = localStorage.getItem('orders');
    if (orders) {
        return JSON.parse(orders);
    }
    return [];
}

// Guardar órdenes
function saveOrders(orders) {
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Crear orden
function createOrder(customerData, paymentMethod) {
    var cart = getCart();
    var totals = getCartTotal();
    var orders = getOrders();

    // Generar códigos de regalo
    var codes = [];
    for (var i = 0; i < cart.length; i++) {
        codes.push({
            productName: cart[i].name,
            code: generateCode()
        });
    }

    // Crear orden
    var order = {
        id: 'ORD-' + Date.now(),
        date: new Date().toISOString(),
        customer: customerData,
        items: cart,
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
        paymentMethod: paymentMethod,
        codes: codes,
        status: 'completed'
    };

    orders.unshift(order);
    saveOrders(orders);

    return order;
}

// Generar código de regalo
function generateCode() {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var code = 'PC-';

    for (var i = 0; i < 3; i++) {
        for (var j = 0; j < 4; j++) {
            var randomIndex = Math.floor(Math.random() * chars.length);
            code = code + chars[randomIndex];
        }
        if (i < 2) {
            code = code + '-';
        }
    }

    return code;
}

// Obtener estadísticas
function getStats() {
    var orders = getOrders();
    var products = getProducts();
    var totalRevenue = 0;
    var todayRevenue = 0;
    var today = new Date().toDateString();

    for (var i = 0; i < orders.length; i++) {
        totalRevenue = totalRevenue + orders[i].total;

        var orderDate = new Date(orders[i].date).toDateString();
        if (orderDate === today) {
            todayRevenue = todayRevenue + orders[i].total;
        }
    }

    return {
        totalRevenue: totalRevenue,
        totalOrders: orders.length,
        totalProducts: products.length,
        todayRevenue: todayRevenue
    };
}

// ========== AUTENTICACIÓN ==========

// Login
function login(username, password) {
    if (username === adminUsername && password === adminPassword) {
        localStorage.setItem('isLoggedIn', 'true');
        return true;
    }
    return false;
}

// Logout
function logout() {
    localStorage.removeItem('isLoggedIn');
}

// Verificar si está logueado
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Inicializar productos al cargar
initProducts();
