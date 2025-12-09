// ==========================================
// CATÁLOGO DE PRODUCTOS - Simple
// ==========================================

var currentCategory = 'all';
var searchText = '';

// Inicializar catálogo
function initCatalog() {
    // Búsqueda
    var searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.oninput = function () {
            searchText = this.value.toLowerCase();
            showProducts();
        };
    }

    // Filtro de categoría
    var categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.onchange = function () {
            currentCategory = this.value;
            showProducts();
        };
    }

    // Cerrar modal
    var modalClose = document.querySelector('.modal-close');
    if (modalClose) {
        modalClose.onclick = function () {
            closeProductModal();
        };
    }

    // Cerrar modal al hacer click fuera
    var modal = document.getElementById('productModal');
    if (modal) {
        modal.onclick = function (e) {
            if (e.target === modal) {
                closeProductModal();
            }
        };
    }

    showProducts();
}

// Obtener productos filtrados
function getFilteredProducts() {
    var products = getProducts();
    var filtered = [];

    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        var matchCategory = currentCategory === 'all' || product.category === currentCategory;
        var matchSearch = searchText === '' ||
            product.name.toLowerCase().indexOf(searchText) >= 0 ||
            product.description.toLowerCase().indexOf(searchText) >= 0;

        if (matchCategory && matchSearch) {
            filtered.push(product);
        }
    }

    return filtered;
}

// Mostrar productos
function showProducts() {
    var products = getFilteredProducts();
    var grid = document.getElementById('productsGrid');
    var count = document.getElementById('catalogCount');

    // Actualizar contador
    if (count) {
        count.textContent = products.length + ' producto' + (products.length !== 1 ? 's' : '');
    }

    // Mostrar productos
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1;">' +
            '<div class="empty-state-icon">🔍</div>' +
            '<h3>No se encontraron productos</h3>' +
            '<p>Intenta con otros filtros</p>' +
            '</div>';
        return;
    }

    var html = '';
    for (var i = 0; i < products.length; i++) {
        var p = products[i];
        var categoryName = getCategoryName(p.category);
        var shortDesc = p.description.substring(0, 100) + '...';

        html += '<div class="product-card" onclick="showProductDetails(\'' + p.id + '\')">';
        html += '  <div class="product-image">';
        html += '    ' + p.icon;
        if (p.featured) {
            html += '    <span class="product-badge badge badge-primary">Destacado</span>';
        }
        html += '  </div>';
        html += '  <div class="product-content">';
        html += '    <div class="product-category">' + categoryName + '</div>';
        html += '    <h3 class="product-name">' + p.name + '</h3>';
        html += '    <p class="product-description">' + shortDesc + '</p>';
        html += '    <div class="product-footer">';
        html += '      <div class="product-price">' + currency + p.price + '</div>';
        html += '      <div class="product-actions">';
        html += '        <button class="btn btn-primary btn-icon" onclick="event.stopPropagation(); addProductToCart(\'' + p.id + '\')" title="Agregar al carrito">';
        html += '          🛒';
        html += '        </button>';
        html += '      </div>';
        html += '    </div>';
        html += '  </div>';
        html += '</div>';
    }

    grid.innerHTML = html;
}

// Obtener nombre de categoría
function getCategoryName(categoryId) {
    for (var i = 0; i < categories.length; i++) {
        if (categories[i].id === categoryId) {
            return categories[i].name;
        }
    }
    return categoryId;
}

// Mostrar detalles del producto
function showProductDetails(productId) {
    var product = getProductById(productId);
    if (!product) return;

    var modalBody = document.getElementById('productModalBody');
    if (!modalBody) return;

    var categoryName = getCategoryName(product.category);

    var html = '';
    html += '<div class="product-modal-info">';
    html += '  <span class="badge badge-primary product-modal-category">' + categoryName + '</span>';
    html += '  <h2>' + product.name + '</h2>';
    html += '</div>';
    html += '<div class="product-modal-image"><span style="position: relative; z-index: 1;">' + product.icon + '</span></div>';
    html += '<div class="product-modal-info">';
    html += '  <p class="product-modal-description">' + product.description + '</p>';
    html += '  <div class="product-modal-price">' + currency + product.price + '</div>';
    html += '  <button class="btn btn-primary" onclick="addProductToCart(\'' + product.id + '\'); closeProductModal();" style="width: 100%; max-width: 400px;">';
    html += '    🛒 Agregar al Carrito';
    html += '  </button>';
    html += '</div>';

    modalBody.innerHTML = html;

    var modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.add('active');
    }
}

// Cerrar modal de producto
function closeProductModal() {
    var modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
    }
}
