// ==========================================
// PANEL DE ADMINISTRACIÓN - Simple
// ==========================================

var currentTab = 'dashboard';
var editingProduct = null;

// Inicializar admin
function initAdmin() {
    // Inicializar autenticación (botones de login/logout)
    initAuth();

    // Verificar autenticación
    if (!checkAuth()) {
        return;
    }

    // Tabs
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].onclick = function () {
            switchTab(this.getAttribute('data-tab'));
        };
    }

    // Links del sidebar
    var sidebarLinks = document.querySelectorAll('.sidebar-nav-link');
    for (var i = 0; i < sidebarLinks.length; i++) {
        sidebarLinks[i].onclick = function (e) {
            e.preventDefault();
            var tab = this.getAttribute('data-tab');
            if (tab) {
                switchTab(tab);
            }

            // Cerrar sidebar en móvil
            var sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.remove('active');
            }
        };
    }

    // Botón agregar producto
    var addBtn = document.getElementById('addProductBtn');
    if (addBtn) {
        addBtn.onclick = function () {
            showProductForm(null);
        };
    }

    // Formulario de producto
    var productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.onsubmit = function (e) {
            e.preventDefault();
            saveProduct();
        };
    }

    // Cerrar modal
    var modalClose = document.querySelector('.modal-close');
    if (modalClose) {
        modalClose.onclick = function () {
            closeModal();
        };
    }

    // Toggle sidebar móvil
    var sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.onclick = function () {
            var sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.toggle('active');
            }
        };
    }

    loadDashboard();
}

// Cambiar tab
function switchTab(tabName) {
    currentTab = tabName;

    // Actualizar tabs
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
        if (tabs[i].getAttribute('data-tab') === tabName) {
            tabs[i].classList.add('active');
        } else {
            tabs[i].classList.remove('active');
        }
    }

    // Actualizar links del sidebar
    var links = document.querySelectorAll('.sidebar-nav-link');
    for (var i = 0; i < links.length; i++) {
        if (links[i].getAttribute('data-tab') === tabName) {
            links[i].classList.add('active');
        } else {
            links[i].classList.remove('active');
        }
    }

    // Actualizar contenido
    var contents = document.querySelectorAll('.tab-content');
    for (var i = 0; i < contents.length; i++) {
        if (contents[i].id === tabName) {
            contents[i].classList.add('active');
        } else {
            contents[i].classList.remove('active');
        }
    }

    // Cargar datos
    if (tabName === 'dashboard') {
        loadDashboard();
    } else if (tabName === 'products') {
        loadProductsTable();
    } else if (tabName === 'orders') {
        loadOrdersTable();
    }
}

// Cargar dashboard
function loadDashboard() {
    var stats = getStats();

    var totalRevenueEl = document.getElementById('totalRevenue');
    var totalOrdersEl = document.getElementById('totalOrders');
    var totalProductsEl = document.getElementById('totalProducts');
    var todayRevenueEl = document.getElementById('todayRevenue');

    if (totalRevenueEl) totalRevenueEl.textContent = currency + stats.totalRevenue.toFixed(2);
    if (totalOrdersEl) totalOrdersEl.textContent = stats.totalOrders;
    if (totalProductsEl) totalProductsEl.textContent = stats.totalProducts;
    if (todayRevenueEl) todayRevenueEl.textContent = currency + stats.todayRevenue.toFixed(2);
}

// Cargar tabla de productos
function loadProductsTable() {
    var products = getProducts();
    var tbody = document.querySelector('#productsTable tbody');

    if (!tbody) return;

    var html = '';
    for (var i = 0; i < products.length; i++) {
        var p = products[i];
        var categoryName = getCategoryName(p.category);

        html += '<tr>';
        html += '  <td><div class="table-image">' + p.icon + '</div></td>';
        html += '  <td>' + p.name + '</td>';
        html += '  <td><span class="badge badge-primary">' + categoryName + '</span></td>';
        html += '  <td>' + currency + p.price + '</td>';
        html += '  <td>' + p.stock + '</td>';
        html += '  <td><span class="badge ' + (p.featured ? 'badge-success' : 'badge-secondary') + '">' + (p.featured ? 'Sí' : 'No') + '</span></td>';
        html += '  <td>';
        html += '    <div class="table-actions">';
        html += '      <button class="btn btn-secondary btn-icon" onclick="editProduct(\'' + p.id + '\')" title="Editar">✏️</button>';
        html += '      <button class="btn btn-danger btn-icon" onclick="deleteProductConfirm(\'' + p.id + '\')" title="Eliminar">🗑️</button>';
        html += '    </div>';
        html += '  </td>';
        html += '</tr>';
    }

    tbody.innerHTML = html;
}

// Cargar tabla de órdenes
function loadOrdersTable() {
    var orders = getOrders();
    var tbody = document.querySelector('#ordersTable tbody');

    if (!tbody) return;

    var html = '';
    for (var i = 0; i < orders.length; i++) {
        var o = orders[i];
        var date = new Date(o.date);

        html += '<tr>';
        html += '  <td><strong>' + o.id + '</strong></td>';
        html += '  <td>' + date.toLocaleString() + '</td>';
        html += '  <td>' + o.customer.name + '</td>';
        html += '  <td>' + o.customer.email + '</td>';
        html += '  <td>' + o.items.length + ' item(s)</td>';
        html += '  <td><strong>' + currency + o.total.toFixed(2) + '</strong></td>';
        html += '  <td><span class="badge badge-success">' + o.status + '</span></td>';
        html += '  <td>';
        html += '    <button class="btn btn-secondary btn-icon" onclick="viewOrderDetails(\'' + o.id + '\')" title="Ver detalles">👁️</button>';
        html += '  </td>';
        html += '</tr>';
    }

    tbody.innerHTML = html;
}

// Mostrar formulario de producto
function showProductForm(productId) {
    editingProduct = productId;
    var modal = document.getElementById('productModal');
    var form = document.getElementById('productForm');

    if (productId) {
        var product = getProductById(productId);
        if (product) {
            document.getElementById('productId').value = product.id;
            document.getElementById('productName').value = product.name;
            document.getElementById('productCategory').value = product.category;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productStock').value = product.stock;
            document.getElementById('productIcon').value = product.icon;
            document.getElementById('productDescription').value = product.description;
            document.getElementById('productFeatured').checked = product.featured;
        }
        document.querySelector('#productModal h2').textContent = 'Editar Producto';
    } else {
        form.reset();
        document.getElementById('productId').value = 'prod-' + Date.now();
        document.querySelector('#productModal h2').textContent = 'Nuevo Producto';
    }

    if (modal) {
        modal.classList.add('active');
    }
}

// Guardar producto
function saveProduct() {
    var id = document.getElementById('productId').value;
    var name = document.getElementById('productName').value;
    var category = document.getElementById('productCategory').value;
    var price = parseFloat(document.getElementById('productPrice').value);
    var stock = parseInt(document.getElementById('productStock').value);
    var icon = document.getElementById('productIcon').value;
    var description = document.getElementById('productDescription').value;
    var featured = document.getElementById('productFeatured').checked;

    var product = {
        id: id,
        name: name,
        category: category,
        price: price,
        stock: stock,
        icon: icon,
        description: description,
        featured: featured
    };

    if (editingProduct) {
        updateProduct(editingProduct, product);
    } else {
        addProduct(product);
    }

    closeModal();
    loadProductsTable();
    loadDashboard();
}

// Editar producto
function editProduct(productId) {
    showProductForm(productId);
}

// Confirmar eliminar producto
function deleteProductConfirm(productId) {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
        deleteProduct(productId);
        loadProductsTable();
        loadDashboard();
    }
}

// Ver detalles de orden
function viewOrderDetails(orderId) {
    var orders = getOrders();
    var order = null;

    for (var i = 0; i < orders.length; i++) {
        if (orders[i].id === orderId) {
            order = orders[i];
            break;
        }
    }

    if (!order) return;

    var message = 'Orden: ' + order.id + '\n';
    message += 'Cliente: ' + order.customer.name + '\n';
    message += 'Email: ' + order.customer.email + '\n';
    message += 'Total: ' + currency + order.total.toFixed(2) + '\n';
    message += 'Fecha: ' + new Date(order.date).toLocaleString() + '\n\n';
    message += 'Productos:\n';

    for (var i = 0; i < order.items.length; i++) {
        var item = order.items[i];
        message += '- ' + item.name + ' x' + item.quantity + ' = ' + currency + (item.price * item.quantity).toFixed(2) + '\n';
    }

    message += '\nCódigos de regalo:\n';
    for (var i = 0; i < order.codes.length; i++) {
        message += '- ' + order.codes[i].productName + ': ' + order.codes[i].code + '\n';
    }

    alert(message);
}

// Cerrar modal
function closeModal() {
    var modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
    }
    editingProduct = null;
}
