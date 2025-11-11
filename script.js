var products = [
            { id: 1, name: 'Wireless Headphones', price: 79.99, category: 'Electronics', image: '🎧', stock: 15, description: 'Premium wireless headphones with noise cancellation' },
            { id: 2, name: 'Smart Watch', price: 199.99, category: 'Electronics', image: '⌚', stock: 8, description: 'Fitness tracking smartwatch with heart rate monitor' },
            { id: 3, name: 'Laptop Backpack', price: 49.99, category: 'Accessories', image: '🎒', stock: 20, description: 'Durable laptop backpack with multiple compartments' },
            { id: 4, name: 'Coffee Maker', price: 89.99, category: 'Home', image: '☕', stock: 12, description: 'Programmable coffee maker with thermal carafe' },
            { id: 5, name: 'Running Shoes', price: 129.99, category: 'Fashion', image: '👟', stock: 25, description: 'Comfortable running shoes with cushioned sole' },
            { id: 6, name: 'Bluetooth Speaker', price: 59.99, category: 'Electronics', image: '🔊', stock: 18, description: 'Portable waterproof bluetooth speaker' }
        ];

        var orders = [
            { id: 1001, customer: 'John Doe', total: 279.97, status: 'Delivered', date: '2025-11-01' },
            { id: 1002, customer: 'Jane Smith', total: 89.99, status: 'Pending', date: '2025-11-05' },
            { id: 1003, customer: 'Bob Johnson', total: 199.99, status: 'Shipped', date: '2025-11-06' }
        ];

        var customers = [
            { id: 1, name: 'John Doe', email: 'john@example.com', orders: 12, spent: 1245.67, joined: '2024-01-15' },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com', orders: 8, spent: 892.34, joined: '2024-03-22' },
            { id: 3, name: 'Bob Johnson', email: 'bob@example.com', orders: 15, spent: 2156.89, joined: '2023-11-08' },
            { id: 4, name: 'Alice Brown', email: 'alice@example.com', orders: 5, spent: 456.23, joined: '2024-06-10' }
        ];

        var cart = [];
        var wishlist = [];
        var currentFilter = 'All';

        function showPage(pageId) {
            var pages = document.querySelectorAll('.page');
            for (var i = 0; i < pages.length; i++) {
                pages[i].classList.remove('active');
            }
            document.getElementById(pageId).classList.add('active');
            
            if (pageId === 'products') {
                renderProducts();
            } else if (pageId === 'wishlist') {
                renderWishlist();
            } else if (pageId === 'cart') {
                renderCart();
            } else if (pageId === 'home') {
                renderFeaturedProducts();
            } else if (pageId === 'admin-dashboard') {
                renderAdminDashboard();
            } else if (pageId === 'admin-products') {
                renderAdminProducts();
            } else if (pageId === 'admin-orders') {
                renderAdminOrders();
            } else if (pageId === 'admin-customers') {
                renderAdminCustomers();
            } else if (pageId === 'admin-analytics') {
                renderAdminAnalytics();
            }
        }

        function switchToAdmin() {
            document.getElementById('clientNav').style.display = 'none';
            document.getElementById('adminNav').style.display = 'block';
            showPage('admin-dashboard');
        }

        function switchToClient() {
            document.getElementById('adminNav').style.display = 'none';
            document.getElementById('clientNav').style.display = 'block';
            showPage('home');
        }

        function addToCart(productId) {
            var product = null;
            for (var i = 0; i < products.length; i++) {
                if (products[i].id === productId) {
                    product = products[i];
                    break;
                }
            }
            
            var existingItem = null;
            for (var j = 0; j < cart.length; j++) {
                if (cart[j].id === productId) {
                    existingItem = cart[j];
                    break;
                }
            }
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                var cartItem = {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                };
                cart.push(cartItem);
            }
            
            updateCartBadge();
            alert('Product added to cart!');
        }

        function removeFromCart(productId) {
            var newCart = [];
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].id !== productId) {
                    newCart.push(cart[i]);
                }
            }
            cart = newCart;
            updateCartBadge();
            renderCart();
        }

        function updateQuantity(productId, change) {
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].id === productId) {
                    cart[i].quantity += change;
                    if (cart[i].quantity <= 0) {
                        removeFromCart(productId);
                    } else {
                        renderCart();
                    }
                    break;
                }
            }
        }

        function updateCartBadge() {
            var badge = document.getElementById('cartBadge');
            if (cart.length > 0) {
                badge.textContent = cart.length;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }

        function toggleWishlist(productId) {
            var index = -1;
            for (var i = 0; i < wishlist.length; i++) {
                if (wishlist[i] === productId) {
                    index = i;
                    break;
                }
            }
            
            if (index > -1) {
                wishlist.splice(index, 1);
            } else {
                wishlist.push(productId);
            }
            updateWishlistBadge();
            renderProducts();
            renderWishlist();
        }

        function updateWishlistBadge() {
            document.getElementById('wishlistCount').textContent = wishlist.length;
        }

        function getTotalPrice() {
            var total = 0;
            for (var i = 0; i < cart.length; i++) {
                total += cart[i].price * cart[i].quantity;
            }
            return total.toFixed(2);
        }

        function renderFeaturedProducts() {
            var html = '';
            for (var i = 0; i < 3 && i < products.length; i++) {
                var product = products[i];
                html += '<div class="col-md-4">';
                html += '<div class="card product-card shadow-sm">';
                html += '<div class="product-image">' + product.image + '</div>';
                html += '<div class="card-body">';
                html += '<h5 class="card-title">' + product.name + '</h5>';
                html += '<p class="text-primary fw-bold fs-4"> + product.price'+ '</p>';
                html += '<button class="btn btn-primary w-100" onclick="addToCart(' + product.id + ')">Add to Cart</button>';
                html += '</div></div></div>';
            }
            document.getElementById('featuredProducts').innerHTML = html;
        }

        function renderProducts() {
            var searchInput = document.getElementById('searchInput');
            var searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
            
            var html = '';
            for (var i = 0; i < products.length; i++) {
                var product = products[i];
                var matchesCategory = currentFilter === 'All' || product.category === currentFilter;
                var matchesSearch = product.name.toLowerCase().indexOf(searchTerm) > -1;
                
                if (matchesCategory && matchesSearch) {
                    var isInWishlist = false;
                    for (var j = 0; j < wishlist.length; j++) {
                        if (wishlist[j] === product.id) {
                            isInWishlist = true;
                            break;
                        }
                    }
                    
                    html += '<div class="col-md-3">';
                    html += '<div class="card product-card shadow-sm">';
                    html += '<div class="product-image">' + product.image + '</div>';
                    html += '<div class="card-body">';
                    html += '<div class="d-flex justify-content-between align-items-start mb-2">';
                    html += '<h6 class="card-title">' + product.name + '</h6>';
                    html += '<i class="fas fa-heart wishlist-heart ' + (isInWishlist ? 'active' : '') + '" onclick="toggleWishlist(' + product.id + ')"></i>';
                    html += '</div>';
                    html += '<p class="text-muted small">' + product.description + '</p>';
                    html += '<p class="text-muted small">Stock: ' + product.stock + '</p>';
                    html += '<p class="text-primary fw-bold fs-5 mb-3"> + product.price' + '</p>';
                    html += '<button class="btn btn-primary w-100" onclick="addToCart(' + product.id + ')">Add to Cart</button>';
                    html += '</div></div></div>';
                }
            }
            document.getElementById('productsGrid').innerHTML = html;
        }

        function renderWishlist() {
            if (wishlist.length === 0) {
                document.getElementById('wishlistGrid').innerHTML = '';
                document.getElementById('emptyWishlist').style.display = 'block';
                return;
            }

            document.getElementById('emptyWishlist').style.display = 'none';
            var html = '';
            for (var i = 0; i < wishlist.length; i++) {
                var productId = wishlist[i];
                var product = null;
                for (var j = 0; j < products.length; j++) {
                    if (products[j].id === productId) {
                        product = products[j];
                        break;
                    }
                }
                
                if (product) {
                    html += '<div class="col-md-3">';
                    html += '<div class="card product-card shadow-sm">';
                    html += '<div class="product-image">' + product.image + '</div>';
                    html += '<div class="card-body">';
                    html += '<h6 class="card-title">' + product.name + '</h6>';
                    html += '<p class="text-primary fw-bold fs-5 mb-3"> + product.price' + '</p>';
                    html += '<div class="d-flex gap-2">';
                    html += '<button class="btn btn-primary flex-fill" onclick="addToCart(' + product.id + ')">Add to Cart</button>';
                    html += '<button class="btn btn-danger" onclick="toggleWishlist(' + product.id + ')"><i class="fas fa-trash"></i></button>';
                    html += '</div></div></div></div>';
                }
            }
            document.getElementById('wishlistGrid').innerHTML = html;
        }

        function renderCart() {
            if (cart.length === 0) {
                document.getElementById('cartItems').innerHTML = '';
                document.getElementById('emptyCart').style.display = 'block';
                return;
            }

            document.getElementById('emptyCart').style.display = 'none';
            var html = '';
            for (var i = 0; i < cart.length; i++) {
                var item = cart[i];
                html += '<div class="card shadow-sm mb-3">';
                html += '<div class="card-body">';
                html += '<div class="row align-items-center">';
                html += '<div class="col-2 text-center fs-1">' + item.image + '</div>';
                html += '<div class="col-4">';
                html += '<h5>' + item.name + '</h5>';
                html += '<p class="text-primary fw-bold mb-0"> + item.price' + '</p>';
                html += '</div>';
                html += '<div class="col-3">';
                html += '<div class="btn-group">';
                html += '<button class="btn btn-outline-secondary" onclick="updateQuantity(' + item.id + ', -1)">-</button>';
                html += '<button class="btn btn-outline-secondary" disabled>' + item.quantity + '</button>';
                html += '<button class="btn btn-outline-secondary" onclick="updateQuantity(' + item.id + ', 1)">+</button>';
                html += '</div></div>';
                html += '<div class="col-2 text-end fw-bold fs-5"> + (item.price * item.quantity).toFixed(2)' + '</div>';
                html += '<div class="col-1 text-end">';
                html += '<button class="btn btn-danger btn-sm" onclick="removeFromCart(' + item.id + ')"><i class="fas fa-trash"></i></button>';
                html += '</div></div></div></div>';
            }

            html += '<div class="card shadow-sm">';
            html += '<div class="card-body">';
            html += '<div class="d-flex justify-content-between align-items-center mb-3">';
            html += '<h3>Total:</h3>';
            html += '<h3 class="text-primary"> + getTotalPrice() '+ '</h3>';
            html += '</div>';
            html += '<button class="btn btn-primary w-100 btn-lg">Proceed to Checkout</button>';
            html += '</div></div>';

            document.getElementById('cartItems').innerHTML = html;
        }

        function filterProducts(category) {
            currentFilter = category;
            var buttons = document.querySelectorAll('#categoryButtons button');
            for (var i = 0; i < buttons.length; i++) {
                buttons[i].classList.remove('active');
            }
            event.target.classList.add('active');
            renderProducts();
        }

        function filterByCategory(category) {
            currentFilter = category;
            showPage('products');
        }

        function searchProducts() {
            renderProducts();
        }

        function renderAdminDashboard() {
            document.getElementById('totalOrders').textContent = orders.length;
            document.getElementById('totalProducts').textContent = products.length;

            var html = '';
            for (var i = 0; i < orders.length; i++) {
                var order = orders[i];
                var statusClass = order.status === 'Delivered' ? 'success' : order.status === 'Shipped' ? 'primary' : 'warning';
                html += '<tr>';
                html += '<td>#' + order.id + '</td>';
                html += '<td>' + order.customer + '</td>';
                html += '<td> + order.total '+ '</td>';
                html += '<td><span class="badge bg-' + statusClass + '">' + order.status + '</span></td>';
                html += '<td>' + order.date + '</td>';
                html += '</tr>';
            }
            document.getElementById('recentOrdersTable').innerHTML = html;
        }

        function renderAdminProducts() {
            var html = '';
            for (var i = 0; i < products.length; i++) {
                var product = products[i];
                html += '<tr>';
                html += '<td><span class="fs-3 me-2">' + product.image + '</span>' + product.name + '</td>';
                html += '<td>' + product.category + '</td>';
                html += '<td> + product.price '+ '</td>';
                html += '<td>' + product.stock + '</td>';
                html += '<td>';
                html += '<button class="btn btn-sm btn-primary me-2" onclick="editProduct(' + product.id + ')"><i class="fas fa-edit"></i></button>';
                html += '<button class="btn btn-sm btn-danger" onclick="deleteProduct(' + product.id + ')"><i class="fas fa-trash"></i></button>';
                html += '</td></tr>';
            }
            document.getElementById('adminProductsTable').innerHTML = html;
        }

        function renderAdminOrders() {
            var html = '';
            for (var i = 0; i < orders.length; i++) {
                var order = orders[i];
                html += '<tr>';
                html += '<td class="fw-bold">#' + order.id + '</td>';
                html += '<td>' + order.customer + '</td>';
                html += '<td>' + order.date + '</td>';
                html += '<td class="fw-bold"> + order.total '+ '</td>';
                html += '<td><select class="form-select form-select-sm" onchange="updateOrderStatus(' + order.id + ', this.value)">';
                html += '<option ' + (order.status === 'Pending' ? 'selected' : '') + '>Pending</option>';
                html += '<option ' + (order.status === 'Processing' ? 'selected' : '') + '>Processing</option>';
                html += '<option ' + (order.status === 'Shipped' ? 'selected' : '') + '>Shipped</option>';
                html += '<option ' + (order.status === 'Delivered' ? 'selected' : '') + '>Delivered</option>';
                html += '<option ' + (order.status === 'Cancelled' ? 'selected' : '') + '>Cancelled</option>';
                html += '</select></td>';
                html += '<td><button class="btn btn-sm btn-primary">View Details</button></td>';
                html += '</tr>';
            }
            document.getElementById('adminOrdersTable').innerHTML = html;
        }

        function updateOrderStatus(orderId, status) {
            for (var i = 0; i < orders.length; i++) {
                if (orders[i].id === orderId) {
                    orders[i].status = status;
                    break;
                }
            }
        }

        function renderAdminCustomers() {
            var html = '';
            for (var i = 0; i < customers.length; i++) {
                var customer = customers[i];
                html += '<tr>';
                html += '<td class="fw-bold">' + customer.name + '</td>';
                html += '<td>' + customer.email + '</td>';
                html += '<td>' + customer.orders + '</td>';
                html += '<td class="fw-bold text-success"> + customer.spent '+ '</td>';
                html += '<td>' + customer.joined + '</td>';
                html += '<td><button class="btn btn-sm btn-primary">View Profile</button></td>';
                html += '</tr>';
            }
            document.getElementById('customersTable').innerHTML = html;
        }

        function renderAdminAnalytics() {
            var html = '';
            for (var i = 0; i < 5 && i < products.length; i++) {
                var product = products[i];
                var sales = 45 - i * 5;
                html += '<div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">';
                html += '<div class="d-flex align-items-center gap-3">';
                html += '<span class="fs-5 fw-bold text-muted">#' + (i + 1) + '</span>';
                html += '<span class="fs-2">' + product.image + '</span>';
                html += '<div><p class="fw-bold mb-0">' + product.name + '</p>';
                html += '<p class="text-muted small mb-0">' + product.category + '</p></div></div>';
                html += '<div class="text-end"><p class="fw-bold mb-0">' + sales + ' sales</p>';
                html += '<p class="text-success small mb-0"> '+ (product.price * sales).toFixed(2) + '</p></div></div>';
            }
            document.getElementById('topProducts').innerHTML = html;

            var categories = ['Electronics', 'Accessories', 'Home', 'Fashion'];
            var categoryHtml = '';
            for (var i = 0; i < categories.length; i++) {
                var cat = categories[i];
                var percent = Math.floor(Math.random() * 40 + 20);
                categoryHtml += '<div class="mb-3">';
                categoryHtml += '<div class="d-flex justify-content-between mb-1">';
                categoryHtml += '<span>' + cat + '</span><span class="fw-bold">' + percent + '%</span></div>';
                categoryHtml += '<div class="progress"><div class="progress-bar bg-primary" style="width:' + percent + '%"></div></div>';
                categoryHtml += '</div>';
            }
            document.getElementById('categoryStats').innerHTML = categoryHtml;

            var activities = [
                { text: 'New order #1004', time: '2 minutes ago', color: 'success' },
                { text: 'Product stock updated', time: '15 minutes ago', color: 'primary' },
                { text: 'New customer registered', time: '1 hour ago', color: 'info' },
                { text: 'Order #1003 shipped', time: '3 hours ago', color: 'warning' }
            ];
            var activityHtml = '';
            for (var i = 0; i < activities.length; i++) {
                var activity = activities[i];
                activityHtml += '<div class="d-flex gap-3 mb-3">';
                activityHtml += '<div class="bg-' + activity.color + ' rounded-circle" style="width:10px;height:10px;margin-top:5px"></div>';
                activityHtml += '<div><p class="fw-bold mb-0">' + activity.text + '</p>';
                activityHtml += '<p class="text-muted small mb-0">' + activity.time + '</p></div></div>';
            }
            document.getElementById('recentActivity').innerHTML = activityHtml;
        }

        function showAddProductForm() {
            document.getElementById('productForm').style.display = 'block';
            document.getElementById('formTitle').textContent = 'Add New Product';
            document.getElementById('editProductId').value = '';
            document.getElementById('productFormElement').reset();
        }

        function hideProductForm() {
            document.getElementById('productForm').style.display = 'none';
        }

        function editProduct(productId) {
            var product = null;
            for (var i = 0; i < products.length; i++) {
                if (products[i].id === productId) {
                    product = products[i];
                    break;
                }
            }
            
            if (product) {
                document.getElementById('productForm').style.display = 'block';
                document.getElementById('formTitle').textContent = 'Edit Product';
                document.getElementById('editProductId').value = product.id;
                document.getElementById('productName').value = product.name;
                document.getElementById('productPrice').value = product.price;
                document.getElementById('productCategory').value = product.category;
                document.getElementById('productStock').value = product.stock;
                document.getElementById('productImage').value = product.image;
                document.getElementById('productDescription').value = product.description;
            }
        }

        function deleteProduct(productId) {
            if (confirm('Are you sure you want to delete this product?')) {
                var newProducts = [];
                for (var i = 0; i < products.length; i++) {
                    if (products[i].id !== productId) {
                        newProducts.push(products[i]);
                    }
                }
                products = newProducts;
                renderAdminProducts();
            }
        }

        function saveProduct(event) {
            event.preventDefault();
            var productId = document.getElementById('editProductId').value;
            var productData = {
                name: document.getElementById('productName').value,
                price: parseFloat(document.getElementById('productPrice').value),
                category: document.getElementById('productCategory').value,
                stock: parseInt(document.getElementById('productStock').value),
                image: document.getElementById('productImage').value,
                description: document.getElementById('productDescription').value
            };

            if (productId) {
                for (var i = 0; i < products.length; i++) {
                    if (products[i].id === parseInt(productId)) {
                        products[i].name = productData.name;
                        products[i].price = productData.price;
                        products[i].category = productData.category;
                        products[i].stock = productData.stock;
                        products[i].image = productData.image;
                        products[i].description = productData.description;
                        break;
                    }
                }
            } else {
                productData.id = Date.now();
                products.push(productData);
            }

            hideProductForm();
            renderAdminProducts();
        }

        renderFeaturedProducts();
        updateCartBadge();
        updateWishlistBadge();