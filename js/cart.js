// ==================== 购物车页面脚本 ====================

// 购物车数据
let cartItems = [];
let productsData = [];
let selectedItems = new Set();
let appliedCoupon = null;

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('购物车页面加载完成');
    
    // 初始化购物车
    initCart();
    
    // 绑定事件监听器
    bindEventListeners();
    
    // 加载推荐商品
    loadRecommendProducts();
});

// ==================== 初始化购物车 ====================
function initCart() {
    // 从localStorage获取购物车数据
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
        cartItems = JSON.parse(savedCart);
    } else {
        // 如果没有购物车数据，显示空购物车
        showEmptyCart();
        return;
    }
    
    // 加载产品数据
    loadProductsData();
}

// ==================== 加载产品数据 ====================
function loadProductsData() {
    fetch('data/products/all-products.json')
        .then(response => response.json())
        .then(data => {
            productsData = data.products;
            renderCartItems();
            updateCartCount();
            updatePriceSummary();
        })
        .catch(error => {
            console.error('产品数据加载失败:', error);
            showError('产品数据加载失败，请刷新页面重试');
        });
}

// ==================== 渲染购物车商品 ====================
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    
    if (cartItems.length === 0) {
        showEmptyCart();
        return;
    }
    
    // 隐藏空购物车提示
    cartEmpty.style.display = 'none';
    
    // 生成购物车商品HTML
    let itemsHTML = '';
    cartItems.forEach((item, index) => {
        // 尝试从产品数据中获取详细信息
        const product = findProductById(item.productId);
        
        // 使用购物车中的信息或产品数据中的信息
        const productName = item.name || (product ? product.name : '商品名称');
        const productPrice = item.price || (product ? product.price : 0);
        const productImage = item.image || (product ? product.image : 'img/placeholder.jpg');
        
        const itemTotal = (productPrice * item.quantity).toFixed(2);
        const isSelected = selectedItems.has(index);
        
        itemsHTML += `
            <div class="cart-item ${isSelected ? 'selected' : ''}" data-index="${index}">
                <div class="item-checkbox">
                    <input type="checkbox" class="item-select" ${isSelected ? 'checked' : ''} data-index="${index}">
                </div>
                <div class="item-image">
                    <img src="${productImage}" alt="${productName}">
                </div>
                <div class="item-info">
                    <h3 class="item-name">${productName}</h3>
                    <div class="item-specs">${item.specs ? Object.values(item.specs).join(' · ') : ''}</div>
                    <div class="item-price">¥${productPrice.toFixed(2)}</div>
                </div>
                <div class="item-actions">
                    <div class="quantity-control">
                        <button class="qty-decrease" data-index="${index}">-</button>
                        <input type="number" class="qty-input" value="${item.quantity}" min="1" max="99" data-index="${index}">
                        <button class="qty-increase" data-index="${index}">+</button>
                    </div>
                    <div class="item-total">¥${itemTotal}</div>
                    <div class="item-delete" data-index="${index}">
                        <i class="fas fa-trash-alt"></i> 删除
                    </div>
                </div>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = itemsHTML;
    
    // 绑定购物车商品事件
    bindCartItemEvents();
}

// ==================== 查找产品 ====================
function findProductById(productId) {
    return productsData.find(product => product.id === productId);
}

// ==================== 显示空购物车 ====================
function showEmptyCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    
    cartItemsContainer.innerHTML = '';
    cartEmpty.style.display = 'block';
    
    // 更新价格汇总
    updatePriceSummary();
}

// ==================== 绑定事件监听器 ====================
function bindEventListeners() {
    // 全选按钮
    const selectAllBtn = document.getElementById('selectAllBtn');
    if (selectAllBtn) {
        selectAllBtn.addEventListener('click', toggleSelectAll);
    }
    
    // 删除选中按钮
    const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');
    if (deleteSelectedBtn) {
        deleteSelectedBtn.addEventListener('click', deleteSelectedItems);
    }
    
    // 优惠券相关
    const applyCouponBtn = document.getElementById('applyCouponBtn');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCoupon);
    }
    
    // 结算按钮
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
}

// ==================== 绑定购物车商品事件 ====================
function bindCartItemEvents() {
    // 商品选择
    const itemSelects = document.querySelectorAll('.item-select');
    itemSelects.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const index = parseInt(this.getAttribute('data-index'));
            toggleItemSelection(index, this.checked);
        });
    });
    
    // 数量增减
    const qtyDecreases = document.querySelectorAll('.qty-decrease');
    qtyDecreases.forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            changeQuantity(index, -1);
        });
    });
    
    const qtyIncreases = document.querySelectorAll('.qty-increase');
    qtyIncreases.forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            changeQuantity(index, 1);
        });
    });
    
    // 数量输入
    const qtyInputs = document.querySelectorAll('.qty-input');
    qtyInputs.forEach(input => {
        input.addEventListener('change', function() {
            const index = parseInt(this.getAttribute('data-index'));
            const quantity = parseInt(this.value);
            updateQuantity(index, quantity);
        });
    });
    
    // 删除商品
    const itemDeletes = document.querySelectorAll('.item-delete');
    itemDeletes.forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            deleteItem(index);
        });
    });
}

// ==================== 切换商品选择 ====================
function toggleItemSelection(index, isSelected) {
    if (isSelected) {
        selectedItems.add(index);
    } else {
        selectedItems.delete(index);
    }
    
    // 更新商品项样式
    const cartItem = document.querySelector(`.cart-item[data-index="${index}"]`);
    if (cartItem) {
        if (isSelected) {
            cartItem.classList.add('selected');
        } else {
            cartItem.classList.remove('selected');
        }
    }
    
    // 更新全选按钮状态
    updateSelectAllButton();
    
    // 更新价格汇总
    updatePriceSummary();
}

// ==================== 全选/取消全选 ====================
function toggleSelectAll() {
    const selectAllBtn = document.getElementById('selectAllBtn');
    const isAllSelected = selectedItems.size === cartItems.length;
    
    if (isAllSelected) {
        // 取消全选
        selectedItems.clear();
        selectAllBtn.innerHTML = '<i class="fas fa-square"></i> 全选';
    } else {
        // 全选
        for (let i = 0; i < cartItems.length; i++) {
            selectedItems.add(i);
        }
        selectAllBtn.innerHTML = '<i class="fas fa-check-square"></i> 取消全选';
    }
    
    // 更新商品选择状态
    const itemSelects = document.querySelectorAll('.item-select');
    itemSelects.forEach((checkbox, index) => {
        checkbox.checked = !isAllSelected;
        
        const cartItem = document.querySelector(`.cart-item[data-index="${index}"]`);
        if (cartItem) {
            if (!isAllSelected) {
                cartItem.classList.add('selected');
            } else {
                cartItem.classList.remove('selected');
            }
        }
    });
    
    // 更新价格汇总
    updatePriceSummary();
}

// ==================== 更新全选按钮状态 ====================
function updateSelectAllButton() {
    const selectAllBtn = document.getElementById('selectAllBtn');
    const isAllSelected = selectedItems.size === cartItems.length && cartItems.length > 0;
    
    if (isAllSelected) {
        selectAllBtn.innerHTML = '<i class="fas fa-check-square"></i> 取消全选';
    } else {
        selectAllBtn.innerHTML = '<i class="fas fa-square"></i> 全选';
    }
}

// ==================== 修改商品数量 ====================
function changeQuantity(index, delta) {
    const item = cartItems[index];
    if (!item) return;
    
    const newQuantity = item.quantity + delta;
    if (newQuantity < 1 || newQuantity > 99) return;
    
    item.quantity = newQuantity;
    
    // 更新输入框
    const input = document.querySelector(`.qty-input[data-index="${index}"]`);
    if (input) {
        input.value = newQuantity;
    }
    
    // 更新商品总价
    updateItemTotal(index);
    
    // 保存购物车
    saveCart();
    
    // 更新价格汇总
    updatePriceSummary();
}

// ==================== 更新商品数量 ====================
function updateQuantity(index, quantity) {
    const item = cartItems[index];
    if (!item) return;
    
    if (isNaN(quantity) || quantity < 1) {
        quantity = 1;
    } else if (quantity > 99) {
        quantity = 99;
    }
    
    item.quantity = quantity;
    
    // 更新输入框
    const input = document.querySelector(`.qty-input[data-index="${index}"]`);
    if (input) {
        input.value = quantity;
    }
    
    // 更新商品总价
    updateItemTotal(index);
    
    // 保存购物车
    saveCart();
    
    // 更新价格汇总
    updatePriceSummary();
}

// ==================== 更新商品总价 ====================
function updateItemTotal(index) {
    const item = cartItems[index];
    if (!item) return;
    
    // 尝试从产品数据中获取价格
    const product = findProductById(item.productId);
    const price = item.price || (product ? product.price : 0);
    
    const total = (price * item.quantity).toFixed(2);
    const totalElement = document.querySelector(`.cart-item[data-index="${index}"] .item-total`);
    if (totalElement) {
        totalElement.textContent = `¥${total}`;
    }
}

// ==================== 删除商品 ====================
function deleteItem(index) {
    if (!confirm('确定要删除这个商品吗？')) return;
    
    // 从购物车中移除
    cartItems.splice(index, 1);
    
    // 从选中项中移除
    selectedItems.delete(index);
    
    // 更新选中项索引
    const newSelectedItems = new Set();
    selectedItems.forEach(itemIndex => {
        if (itemIndex > index) {
            newSelectedItems.add(itemIndex - 1);
        } else if (itemIndex < index) {
            newSelectedItems.add(itemIndex);
        }
    });
    selectedItems = newSelectedItems;
    
    // 保存购物车
    saveCart();
    
    // 重新渲染购物车
    renderCartItems();
    
    // 更新购物车数量
    updateCartCount();
}

// ==================== 删除选中商品 ====================
function deleteSelectedItems() {
    if (selectedItems.size === 0) {
        showMessage('请先选择要删除的商品');
        return;
    }
    
    if (!confirm(`确定要删除选中的 ${selectedItems.size} 个商品吗？`)) return;
    
    // 从后往前删除，避免索引变化问题
    const indicesToDelete = Array.from(selectedItems).sort((a, b) => b - a);
    indicesToDelete.forEach(index => {
        cartItems.splice(index, 1);
    });
    
    // 清空选中项
    selectedItems.clear();
    
    // 保存购物车
    saveCart();
    
    // 重新渲染购物车
    renderCartItems();
    
    // 更新购物车数量
    updateCartCount();
}

// ==================== 更新价格汇总 ====================
function updatePriceSummary() {
    let subtotal = 0;
    let shipping = 0;
    
    // 计算选中商品总价
    selectedItems.forEach(index => {
        const item = cartItems[index];
        if (item) {
            // 尝试从产品数据中获取价格
            const product = findProductById(item.productId);
            const price = item.price || (product ? product.price : 0);
            subtotal += price * item.quantity;
        }
    });
    
    // 计算运费（满99免运费）
    if (subtotal > 0 && subtotal < 99) {
        shipping = 10;
    }
    
    // 计算优惠
    let discount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'fixed') {
            discount = appliedCoupon.value;
        } else if (appliedCoupon.type === 'percentage') {
            discount = subtotal * (appliedCoupon.value / 100);
        }
        
        // 优惠不能超过商品总价
        discount = Math.min(discount, subtotal);
    }
    
    // 计算总价
    const total = Math.max(0, subtotal + shipping - discount);
    
    // 更新显示
    document.getElementById('subtotal').textContent = `¥${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping > 0 ? `¥${shipping.toFixed(2)}` : '免运费';
    
    // 显示/隐藏优惠行
    const discountRow = document.getElementById('discountRow');
    if (discount > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('discount').textContent = `-¥${discount.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }
    
    document.getElementById('total').textContent = `¥${total.toFixed(2)}`;
}

// ==================== 应用优惠券 ====================
function applyCoupon() {
    const couponCode = document.getElementById('couponCode').value.trim();
    if (!couponCode) {
        showMessage('请输入优惠券码');
        return;
    }
    
    // 模拟优惠券验证
    const coupons = {
        'NEW10': { name: '新人专享券', type: 'fixed', value: 10, minAmount: 99 },
        'SAVE20': { name: '满200减20', type: 'fixed', value: 20, minAmount: 200 },
        'PERCENT10': { name: '全场9折', type: 'percentage', value: 10, minAmount: 50 }
    };
    
    const coupon = coupons[couponCode.toUpperCase()];
    if (!coupon) {
        showMessage('优惠券码无效');
        return;
    }
    
    // 检查最低消费金额
    let subtotal = 0;
    selectedItems.forEach(index => {
        const item = cartItems[index];
        if (item) {
            subtotal += item.price * item.quantity;
        }
    });
    
    if (subtotal < coupon.minAmount) {
        showMessage(`该优惠券需要满${coupon.minAmount}元才能使用`);
        return;
    }
    
    // 应用优惠券
    appliedCoupon = coupon;
    showMessage(`已使用优惠券：${coupon.name}`);
    
    // 清空输入框
    document.getElementById('couponCode').value = '';
    
    // 更新价格汇总
    updatePriceSummary();
}

// ==================== 加载推荐商品 ====================
function loadRecommendProducts() {
    fetch('data/products/all-products.json')
        .then(response => response.json())
        .then(data => {
            const products = data.products;
            
            // 随机选择4个推荐商品
            const recommendProducts = [];
            const indices = new Set();
            
            while (indices.size < Math.min(4, products.length)) {
                const randomIndex = Math.floor(Math.random() * products.length);
                indices.add(randomIndex);
            }
            
            indices.forEach(index => {
                recommendProducts.push(products[index]);
            });
            
            renderRecommendProducts(recommendProducts);
        })
        .catch(error => {
            console.error('推荐商品加载失败:', error);
        });
}

// ==================== 渲染推荐商品 ====================
function renderRecommendProducts(products) {
    const recommendList = document.getElementById('recommendList');
    if (!recommendList) return;
    
    let recommendHTML = '';
    products.forEach(product => {
        recommendHTML += `
            <div class="recommend-item" onclick="goToProduct('${product.id}')">
                <div class="recommend-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="recommend-info">
                    <div class="recommend-name">${product.name}</div>
                    <div class="recommend-price">¥${product.price.toFixed(2)}</div>
                </div>
            </div>
        `;
    });
    
    recommendList.innerHTML = recommendHTML;
}

// ==================== 跳转到商品详情 ====================
function goToProduct(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

// ==================== 去结算 ====================
function proceedToCheckout() {
    if (selectedItems.size === 0) {
        showMessage('请先选择要结算的商品');
        return;
    }
    
    // 准备结算数据
    const checkoutItems = [];
    selectedItems.forEach(index => {
        checkoutItems.push(cartItems[index]);
    });
    
    // 保存结算数据到localStorage
    localStorage.setItem('checkoutItems', JSON.stringify(checkoutItems));
    localStorage.setItem('checkoutCoupon', JSON.stringify(appliedCoupon));
    
    // 跳转到结算页面
    showMessage('正在跳转到结算页面...');
    // window.location.href = 'checkout.html';
    
    // 模拟跳转
    setTimeout(() => {
        alert('结算功能开发中，敬请期待！');
    }, 1000);
}

// ==================== 更新购物车数量 ====================
function updateCartCount() {
    let totalCount = 0;
    cartItems.forEach(item => {
        totalCount += item.quantity;
    });
    
    // 更新顶部购物车数量
    const topCartCount = document.getElementById('topCartCount');
    if (topCartCount) {
        topCartCount.textContent = totalCount;
    }
}

// ==================== 保存购物车 ====================
function saveCart() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

// ==================== 显示消息 ====================
function showMessage(message) {
    // 创建临时提示元素
    const msgDiv = document.createElement('div');
    msgDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.8);
        color: #fff;
        padding: 15px 30px;
        border-radius: 4px;
        font-size: 14px;
        z-index: 9999;
    `;
    msgDiv.textContent = message;
    document.body.appendChild(msgDiv);
    
    // 2秒后移除
    setTimeout(() => {
        msgDiv.remove();
    }, 2000);
}

// ==================== 显示错误 ====================
function showError(message) {
    showMessage(message);
    console.error(message);
}