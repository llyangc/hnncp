// ==================== 搜索结果页面脚本 ====================

// 全局变量
let productsData = [];
let filteredProducts = [];
let currentPage = 1;
let pageSize = 12;
let isLoading = false;
let searchKeyword = '';
let filters = {
    categories: [],
    minPrice: null,
    maxPrice: null,
    merchantTypes: [],
    tags: []
};
let sortBy = 'relevance';

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('搜索结果页面加载完成');
    
    // 初始化AOS动画
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true,
        offset: 100
    });
    
    // 获取URL参数
    parseURLParams();
    
    // 加载产品数据
    loadProductsData();
    
    // 绑定事件监听器
    bindEventListeners();
});

// ==================== 解析URL参数 ====================
function parseURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // 获取搜索关键词
    searchKeyword = urlParams.get('search') || '';
    if (searchKeyword) {
        document.getElementById('searchInput').value = searchKeyword;
    }
    
    // 获取搜索类型
    const searchType = urlParams.get('type') || 'all';
    // 根据搜索类型设置默认筛选条件
    if (searchType === 'shop') {
        // 店铺搜索模式
        filters.merchantTypes = ['origin'];
    }
}

// ==================== 加载产品数据 ====================
function loadProductsData() {
    fetch('data/products/all-products.json')
        .then(response => response.json())
        .then(data => {
            productsData = data.products;
            
            // 执行搜索和筛选
            performSearch();
        })
        .catch(error => {
            console.error('产品数据加载失败:', error);
            showError('产品数据加载失败，请刷新页面重试');
        });
}

// ==================== 绑定事件监听器 ====================
function bindEventListeners() {
    // 搜索按钮点击
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    // 搜索框回车
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // 搜索框输入变化时显示搜索建议
        searchInput.addEventListener('input', function() {
            showSearchSuggestions(this.value);
        });
        
        // 点击其他地方隐藏搜索建议
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.search-bar')) {
                hideSearchSuggestions();
            }
        });
    }
    
    // 筛选条件变化
    bindFilterEvents();
    
    // 排序选择变化
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortBy = this.value;
            currentPage = 1;
            performSearch();
        });
    }
    
    // 加载更多按钮
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProducts);
    }
    
    // 清空搜索按钮
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            document.getElementById('searchInput').value = '';
            searchKeyword = '';
            currentPage = 1;
            performSearch();
        });
    }
    
    // 重置筛选按钮
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', resetFilters);
    }
}

// ==================== 绑定筛选事件 ====================
function bindFilterEvents() {
    // 分类筛选
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateFilters();
        });
    });
    
    // 价格筛选
    const applyPriceBtn = document.getElementById('applyPriceBtn');
    if (applyPriceBtn) {
        applyPriceBtn.addEventListener('click', function() {
            const minPrice = parseFloat(document.getElementById('minPrice').value) || null;
            const maxPrice = parseFloat(document.getElementById('maxPrice').value) || null;
            
            filters.minPrice = minPrice;
            filters.maxPrice = maxPrice;
            
            currentPage = 1;
            performSearch();
        });
    }
    
    // 商家类型筛选
    const merchantTypeCheckboxes = document.querySelectorAll('input[name="merchantType"]');
    merchantTypeCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateFilters();
        });
    });
    
    // 标签筛选
    const tagCheckboxes = document.querySelectorAll('input[name="tag"]');
    tagCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateFilters();
        });
    });
}

// ==================== 更新筛选条件 ====================
function updateFilters() {
    // 更新分类筛选
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
    filters.categories = Array.from(categoryCheckboxes).map(cb => cb.value);
    
    // 更新商家类型筛选
    const merchantTypeCheckboxes = document.querySelectorAll('input[name="merchantType"]:checked');
    filters.merchantTypes = Array.from(merchantTypeCheckboxes).map(cb => cb.value);
    
    // 更新标签筛选
    const tagCheckboxes = document.querySelectorAll('input[name="tag"]:checked');
    filters.tags = Array.from(tagCheckboxes).map(cb => cb.value);
    
    currentPage = 1;
    performSearch();
}

// ==================== 重置筛选条件 ====================
function resetFilters() {
    // 重置所有复选框
    const checkboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = true;
    });
    
    // 重置价格区间
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    
    // 重置筛选对象
    filters = {
        categories: [],
        minPrice: null,
        maxPrice: null,
        merchantTypes: [],
        tags: []
    };
    
    // 重新获取默认分类
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
    filters.categories = Array.from(categoryCheckboxes).map(cb => cb.value);
    
    const merchantTypeCheckboxes = document.querySelectorAll('input[name="merchantType"]:checked');
    filters.merchantTypes = Array.from(merchantTypeCheckboxes).map(cb => cb.value);
    
    const tagCheckboxes = document.querySelectorAll('input[name="tag"]:checked');
    filters.tags = Array.from(tagCheckboxes).map(cb => cb.value);
    
    currentPage = 1;
    performSearch();
}

// ==================== 执行搜索 ====================
function performSearch() {
    // 获取搜索关键词
    searchKeyword = document.getElementById('searchInput').value.trim();
    
    // 更新URL参数
    const url = new URL(window.location);
    if (searchKeyword) {
        url.searchParams.set('search', searchKeyword);
    } else {
        url.searchParams.delete('search');
    }
    window.history.replaceState({}, '', url);
    
    // 筛选产品
    filteredProducts = filterProducts();
    
    // 排序产品
    sortProducts();
    
    // 渲染搜索结果
    renderSearchResults();
    
    // 更新购物车数量
    updateCartCount();
}

// ==================== 筛选产品 ====================
function filterProducts() {
    let result = [...productsData];
    
    // 关键词筛选
    if (searchKeyword) {
        const keyword = searchKeyword.toLowerCase();
        result = result.filter(product => {
            return product.name.toLowerCase().includes(keyword) ||
                   product.categoryName.toLowerCase().includes(keyword) ||
                   product.description.toLowerCase().includes(keyword) ||
                   (product.tags && product.tags.some(tag => tag.toLowerCase().includes(keyword)));
        });
    }
    
    // 分类筛选
    if (filters.categories.length > 0) {
        result = result.filter(product => filters.categories.includes(product.category));
    }
    
    // 价格筛选
    if (filters.minPrice !== null) {
        result = result.filter(product => product.price >= filters.minPrice);
    }
    
    if (filters.maxPrice !== null) {
        result = result.filter(product => product.price <= filters.maxPrice);
    }
    
    // 商家类型筛选
    if (filters.merchantTypes.length > 0) {
        result = result.filter(product => filters.merchantTypes.includes(product.sourceType));
    }
    
    // 标签筛选
    if (filters.tags.length > 0) {
        result = result.filter(product => {
            return product.tags && filters.tags.some(tag => product.tags.includes(tag));
        });
    }
    
    return result;
}

// ==================== 排序产品 ====================
function sortProducts() {
    switch (sortBy) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'sales':
            filteredProducts.sort((a, b) => b.sales - a.sales);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'relevance':
        default:
            // 默认按相关度排序（匹配关键词的位置）
            if (searchKeyword) {
                const keyword = searchKeyword.toLowerCase();
                filteredProducts.sort((a, b) => {
                    const aScore = calculateRelevanceScore(a, keyword);
                    const bScore = calculateRelevanceScore(b, keyword);
                    return bScore - aScore;
                });
            } else {
                // 如果没有关键词，按默认顺序
                filteredProducts.sort((a, b) => a.id.localeCompare(b.id));
            }
            break;
    }
}

// ==================== 计算相关度分数 ====================
function calculateRelevanceScore(product, keyword) {
    let score = 0;
    
    // 名称匹配
    if (product.name.toLowerCase().includes(keyword)) {
        score += 10;
    }
    
    // 分类匹配
    if (product.categoryName.toLowerCase().includes(keyword)) {
        score += 5;
    }
    
    // 描述匹配
    if (product.description.toLowerCase().includes(keyword)) {
        score += 3;
    }
    
    // 标签匹配
    if (product.tags) {
        product.tags.forEach(tag => {
            if (tag.toLowerCase().includes(keyword)) {
                score += 2;
            }
        });
    }
    
    return score;
}

// ==================== 渲染搜索结果 ====================
function renderSearchResults() {
    const searchResults = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    const noResults = document.getElementById('noResults');
    const loadMoreWrapper = document.getElementById('loadMoreWrapper');
    
    // 更新结果数量
    resultsCount.textContent = `找到 ${filteredProducts.length} 件商品`;
    
    if (filteredProducts.length === 0) {
        // 显示无结果提示
        searchResults.innerHTML = '';
        noResults.style.display = 'block';
        loadMoreWrapper.style.display = 'none';
        return;
    }
    
    // 隐藏无结果提示
    noResults.style.display = 'none';
    
    // 计算当前页显示的商品
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const currentProducts = filteredProducts.slice(startIndex, endIndex);
    
    // 如果是第一页，清空现有结果
    if (currentPage === 1) {
        searchResults.innerHTML = '';
    }
    
    // 渲染商品
    let resultsHTML = '';
    currentProducts.forEach((product, index) => {
        const actualIndex = startIndex + index;
        const badgeClass = product.badge || '';
        const badgeText = getBadgeText(product.badge);
        
        resultsHTML += `
            <div class="search-result-item" data-aos="fade-up" data-aos-delay="${index * 50}">
                <div class="result-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${badgeText ? `<span class="result-badge ${badgeClass}">${badgeText}</span>` : ''}
                </div>
                <div class="result-info">
                    <h3 class="result-name">${product.name}</h3>
                    <div class="result-merchant">
                        <i class="fas fa-store"></i>
                        <a href="#" class="merchant-link" data-merchant="${product.merchantId}">${getMerchantName(product.merchantId)}</a>
                    </div>
                    <p class="result-desc">${product.description}</p>
                    <div class="result-price">
                        <span class="current-price">¥${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="original-price">¥${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="result-actions">
                        <button class="result-btn btn-detail" data-product-id="${product.id}">
                            <i class="fas fa-info-circle"></i>
                            详情
                        </button>
                        <button class="result-btn btn-cart" data-product-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i>
                            加入购物车
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    // 如果是第一页，直接设置HTML
    if (currentPage === 1) {
        searchResults.innerHTML = resultsHTML;
    } else {
        // 否则追加HTML
        searchResults.insertAdjacentHTML('beforeend', resultsHTML);
    }
    
    // 显示/隐藏加载更多按钮
    if (endIndex < filteredProducts.length) {
        loadMoreWrapper.style.display = 'block';
    } else {
        loadMoreWrapper.style.display = 'none';
    }
    
    // 重新初始化AOS动画
    AOS.refresh();
    
    // 绑定商品事件
    bindProductEvents();
}

// ==================== 获取徽章文本 ====================
function getBadgeText(badge) {
    const badgeMap = {
        'hot': '热销',
        'new': '新品',
        'discount': '特惠',
        'organic': '有机'
    };
    return badgeMap[badge] || '';
}

// ==================== 获取商家名称 ====================
function getMerchantName(merchantId) {
    // 这里可以从商家数据中获取名称，暂时返回默认值
    const merchantNames = {
        'm001': '海南三亚热带水果种植基地',
        'm002': '椰风热带农产品专营店',
        'm003': '绿野鲜果汇',
        'm004': '热带果园直供店',
        'm005': '泰国进口水果直营店'
    };
    return merchantNames[merchantId] || '优质商家';
}

// ==================== 绑定商品事件 ====================
function bindProductEvents() {
    // 详情按钮
    const detailBtns = document.querySelectorAll('.btn-detail');
    detailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            window.location.href = `product-detail.html?id=${productId}`;
        });
    });
    
    // 加入购物车按钮
    const cartBtns = document.querySelectorAll('.btn-cart');
    cartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            addToCartFromSearch(productId);
        });
    });
    
    // 商家链接
    const merchantLinks = document.querySelectorAll('.merchant-link');
    merchantLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const merchantId = this.getAttribute('data-merchant');
            console.log('点击商家:', merchantId);
            // 这里可以跳转到商家详情页
            showMessage(`商家详情功能开发中...`);
        });
    });
}

// ==================== 从搜索结果添加到购物车 ====================
function addToCartFromSearch(productId) {
    // 获取现有购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // 检查商品是否已在购物车中
    const existingItemIndex = cartItems.findIndex(item => item.productId === productId);
    
    if (existingItemIndex >= 0) {
        // 如果已存在，增加数量
        cartItems[existingItemIndex].quantity += 1;
        
        // 保存购物车数据
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        
        showMessage('商品数量已增加');
    } else {
        // 如果不存在，获取商品详细信息并添加
        const product = productsData.find(p => p.id === productId);
        if (product) {
            cartItems.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1,
                specs: {} // 默认空规格
            });
            
            // 保存购物车数据
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            
            showMessage('已添加到购物车');
        }
    }
    
    // 更新购物车数量
    updateCartCount();
}

// ==================== 加载更多商品 ====================
function loadMoreProducts() {
    if (isLoading) return;
    
    isLoading = true;
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const loadingIcon = document.getElementById('loadingIcon');
    const loadMoreText = document.getElementById('loadMoreText');
    
    // 显示加载状态
    if (loadingIcon) loadingIcon.style.display = 'inline-block';
    if (loadMoreText) loadMoreText.textContent = '加载中...';
    
    // 模拟加载延迟
    setTimeout(() => {
        currentPage++;
        renderSearchResults();
        
        isLoading = false;
        
        // 恢复按钮状态
        if (loadingIcon) loadingIcon.style.display = 'none';
        if (loadMoreText) loadMoreText.textContent = '加载更多';
    }, 800);
}

// ==================== 显示搜索建议 ====================
function showSearchSuggestions(keyword) {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    
    if (!keyword || keyword.length < 2) {
        hideSearchSuggestions();
        return;
    }
    
    // 获取匹配的产品名称
    const suggestions = [];
    const lowerKeyword = keyword.toLowerCase();
    
    productsData.forEach(product => {
        if (product.name.toLowerCase().includes(lowerKeyword) && !suggestions.includes(product.name)) {
            suggestions.push(product.name);
            if (suggestions.length >= 5) return; // 最多显示5个建议
        }
    });
    
    if (suggestions.length === 0) {
        hideSearchSuggestions();
        return;
    }
    
    // 渲染搜索建议
    let suggestionsHTML = '';
    suggestions.forEach(suggestion => {
        suggestionsHTML += `
            <div class="suggestion-item" data-keyword="${suggestion}">
                <i class="fas fa-search"></i>
                ${suggestion}
            </div>
        `;
    });
    
    suggestionsContainer.innerHTML = suggestionsHTML;
    suggestionsContainer.style.display = 'block';
    
    // 绑定建议点击事件
    const suggestionItems = suggestionsContainer.querySelectorAll('.suggestion-item');
    suggestionItems.forEach(item => {
        item.addEventListener('click', function() {
            const keyword = this.getAttribute('data-keyword');
            document.getElementById('searchInput').value = keyword;
            hideSearchSuggestions();
            performSearch();
        });
    });
}

// ==================== 隐藏搜索建议 ====================
function hideSearchSuggestions() {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    if (suggestionsContainer) {
        suggestionsContainer.style.display = 'none';
    }
}

// ==================== 更新购物车数量 ====================
function updateCartCount() {
    let totalCount = 0;
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    cartItems.forEach(item => {
        totalCount += item.quantity || 1;
    });
    
    // 更新顶部购物车数量
    const topCartCount = document.getElementById('topCartCount');
    if (topCartCount) {
        topCartCount.textContent = totalCount;
    }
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