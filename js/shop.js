// ==================== 商城页面交互脚本 ====================

// AOS动画初始化
AOS.init({
    duration: 800,
    easing: 'ease-out',
    once: true,
    offset: 100
});

// ==================== 轮播图功能 ====================
(function() {
    const bannerSlider = document.querySelector('.banner-slider');
    const bannerItems = document.querySelectorAll('.banner-item');
    const prevBtn = document.querySelector('.banner-controls .prev-btn');
    const nextBtn = document.querySelector('.banner-controls .next-btn');
    const dotsContainer = document.querySelector('.banner-dots');
    
    if (!bannerSlider || bannerItems.length === 0) return;
    
    let currentIndex = 0;
    const totalBanners = bannerItems.length;
    let autoPlayTimer = null;
    
    // 创建指示点
    for (let i = 0; i < totalBanners; i++) {
        const dot = document.createElement('div');
        dot.className = 'banner-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    const dots = document.querySelectorAll('.banner-dot');
    
    // 切换到指定幻灯片
    function goToSlide(index) {
        bannerItems[currentIndex].classList.remove('active');
        dots[currentIndex].classList.remove('active');
        
        currentIndex = index;
        if (currentIndex >= totalBanners) currentIndex = 0;
        if (currentIndex < 0) currentIndex = totalBanners - 1;
        
        bannerItems[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }
    
    // 下一张
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }
    
    // 上一张
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }
    
    // 自动播放
    function startAutoPlay() {
        stopAutoPlay();
        autoPlayTimer = setInterval(nextSlide, 4000);
    }
    
    function stopAutoPlay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
    }
    
    // 按钮事件
    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoPlay();
    });
    
    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoPlay();
    });
    
    // 鼠标悬停暂停
    bannerSlider.addEventListener('mouseenter', stopAutoPlay);
    bannerSlider.addEventListener('mouseleave', startAutoPlay);
    
    // 启动自动播放
    startAutoPlay();
})();

// ==================== 倒计时功能 ====================
(function() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!hoursEl || !minutesEl || !secondsEl) return;
    
    // 设置倒计时结束时间（当天23:59:59）
    function getEndTime() {
        const now = new Date();
        const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
        return end;
    }
    
    function updateCountdown() {
        const now = new Date().getTime();
        const end = getEndTime().getTime();
        const distance = end - now;
        
        if (distance < 0) {
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }
        
        const hours = Math.floor(distance / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        hoursEl.textContent = hours.toString().padStart(2, '0');
        minutesEl.textContent = minutes.toString().padStart(2, '0');
        secondsEl.textContent = seconds.toString().padStart(2, '0');
    }
    
    // 初始化并每秒更新
    updateCountdown();
    setInterval(updateCountdown, 1000);
})();

// ==================== 购物车功能 ====================
(function() {
    let cartCount = 0;
    const cartCountEl = document.querySelector('.cart-count');
    const addCartBtns = document.querySelectorAll('.add-cart-btn');
    const rushBtns = document.querySelectorAll('.rush-btn');
    
    // 更新购物车数量
    function updateCartCount(count) {
        cartCount += count;
        if (cartCountEl) {
            cartCountEl.textContent = cartCount;
        }
    }
    
    // 添加到购物车动画
    function addToCartAnimation(button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> 已加入';
        button.style.background = 'linear-gradient(135deg, #66BB6A 0%, #4CAF50 100%)';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
        }, 1500);
    }
    
    // 加入购物车按钮事件
    addCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 获取商品信息
            const productCard = this.closest('.product-card');
            const productId = productCard?.getAttribute('data-product-id');
            
            if (productId) {
                // 添加到购物车
                addToCart(productId);
                updateCartCount(1);
                addToCartAnimation(this);
            } else {
                console.error('未找到商品ID');
            }
        });
    });
    
    // 立即抢购按钮事件
    rushBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 获取商品信息
            const offerCard = this.closest('.offer-card');
            const productId = offerCard?.getAttribute('data-product-id');
            
            if (productId) {
                // 添加到购物车
                addToCart(productId);
                updateCartCount(1);
                
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> 抢购成功';
                this.style.background = 'linear-gradient(135deg, #66BB6A 0%, #4CAF50 100%)';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = '';
                }, 1500);
            } else {
                console.error('未找到商品ID');
            }
        });
    });
})();

// ==================== 返回顶部功能 ====================
(function() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    // 监听滚动事件
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
})();

// ==================== 搜索功能 ====================
(function() {
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    
    if (!searchBtn || !searchInput) return;
    
    // 检查URL参数，如果有search参数，自动填充并搜索
    function checkURLParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const searchKeyword = urlParams.get('search');
        
        if (searchKeyword) {
            searchInput.value = searchKeyword;
            // 延迟执行搜索，确保页面加载完成
            setTimeout(() => {
                performSearch(searchKeyword);
            }, 100);
        }
    }
    
    // 执行搜索逻辑
    function performSearch(keyword) {
        if (!keyword) return;
        
        console.log('搜索关键词:', keyword);
        
        // 高亮显示搜索框
        searchInput.style.borderColor = '#1890ff';
        searchInput.style.boxShadow = '0 0 0 2px rgba(24, 144, 255, 0.2)';
        
        setTimeout(() => {
            searchInput.style.borderColor = '';
            searchInput.style.boxShadow = '';
        }, 1500);
        
        // 跳转到搜索结果页面
        window.location.href = `search.html?search=${encodeURIComponent(keyword)}`;
    }
    
    searchBtn.addEventListener('click', function() {
        const keyword = searchInput.value.trim();
        if (keyword) {
            performSearch(keyword);
        } else {
            alert('请输入搜索关键词');
        }
    });
    
    // 回车搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
    
    // 热门关键词点击
    const keywords = document.querySelectorAll('.hot-keywords .keyword');
    keywords.forEach(keyword => {
        keyword.addEventListener('click', function(e) {
            e.preventDefault();
            searchInput.value = this.textContent;
            searchBtn.click();
        });
    });
    
    // 页面加载时检查URL参数
    checkURLParams();
})();

// ==================== 商品详情按钮功能 ====================
(function() {
    // 详情按钮点击事件
    const detailBtns = document.querySelectorAll('.detail-btn');
    detailBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card, .offer-card');
            const productId = productCard?.getAttribute('data-product-id');
            
            if (productId) {
                window.location.href = `product-detail.html?id=${productId}`;
            } else {
                console.error('未找到商品ID');
            }
        });
    });
    
    // 快速查看按钮
    const quickViewBtns = document.querySelectorAll('.quick-view');
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productId = productCard?.getAttribute('data-product-id');
            
            if (productId) {
                window.location.href = `product-detail.html?id=${productId}`;
            }
        });
    });
    
    // 产品卡片点击
    const productCards = document.querySelectorAll('.product-card, .offer-card');
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            if (productId) {
                window.location.href = `product-detail.html?id=${productId}`;
            }
        });
    });
})();

// ==================== 溯源按钮功能 ====================
(function() {
    const traceBtns = document.querySelectorAll('.trace-btn, .trace-btn-small');
    
    traceBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card, .offer-card');
            const productId = productCard?.getAttribute('data-product-id');
            
            if (productId) {
                window.location.href = `product-trace.html?productId=${productId}`;
            } else {
                console.error('未找到商品ID');
            }
        });
    });
})();

// ==================== 查看膳食方案功能 ====================
(function() {
    const viewPlanBtns = document.querySelectorAll('.view-plan-btn');
    
    viewPlanBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const dietaryCard = this.closest('.dietary-card');
            const planName = dietaryCard.querySelector('.dietary-title').textContent;
            
            console.log('查看膳食方案:', planName);
            alert(`查看方案: ${planName}\n\n（这里可以跳转到详情页）`);
        });
    });
})();

// ==================== 分类菜单悬停效果 ====================
(function() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const categoryName = this.querySelector('span').textContent;
            console.log('选择分类:', categoryName);
            alert(`查看分类: ${categoryName}\n\n（这里可以跳转到分类页面）`);
        });
    });
})();

// ==================== 促销卡片点击 ====================
(function() {
    const promoCards = document.querySelectorAll('.promo-card');
    
    promoCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            console.log('点击促销:', title);
            alert(`${title}\n\n（这里可以跳转到活动页面）`);
        });
    });
})();

// ==================== 商家点击功能 ====================
(function() {
    const merchantLinks = document.querySelectorAll('.merchant-name');
    
    merchantLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const merchantId = this.getAttribute('data-merchant');
            const merchantName = this.textContent;
            
            console.log('点击商家:', merchantName, 'ID:', merchantId);
            // 这里可以跳转到商家详情页
            alert(`商家: ${merchantName}\nID: ${merchantId}\n\n（商家详情页正在开发中...）`);
            // window.location.href = `merchant.html?id=${merchantId}`;
        });
    });
})();

// ==================== 悬浮购物车功能 ====================
function goToCart() {
    console.log('跳转到购物车页面');
    window.location.href = 'cart.html';
}

// 更新悬浮购物车徽章
function updateFloatingCartCount() {
    const floatingBadge = document.getElementById('floating-cart-count');
    if (floatingBadge) {
        floatingBadge.textContent = cartCount;
        // 如果没有商品，隐藏徽章
        if (cartCount === 0) {
            floatingBadge.style.display = 'none';
        } else {
            floatingBadge.style.display = 'flex';
        }
    }
}

// 修改原有的updateCartCount函数
function updateCartCount(count) {
    cartCount += count;
    if (cartCountEl) {
        cartCountEl.textContent = cartCount;
    }
    // 更新悬浮按钮
    updateFloatingCartCount();
}

// 页面加载时初始化悬浮购物车
window.addEventListener('DOMContentLoaded', function() {
    updateFloatingCartCount();
});

// ==================== 页面加载完成提示 ====================
window.addEventListener('load', function() {
    console.log('🌴 绿动直供商城加载完成！');
    console.log('🥭 热带农产品专业供应商');
    console.log('🍃 家庭膳食营养调控专家');
});

// ==================== 产品进度条动画 ====================
(function() {
    const progressFills = document.querySelectorAll('.progress-fill');
    
    // 使用IntersectionObserver实现滚动到可见区域时动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const targetWidth = fill.style.width;
                fill.style.width = '0%';
                
                setTimeout(() => {
                    fill.style.width = targetWidth;
                }, 100);
                
                observer.unobserve(fill);
            }
        });
    }, { threshold: 0.5 });
    
    progressFills.forEach(fill => {
        observer.observe(fill);
    });
})();

// ==================== 用户中心点击 ====================
(function() {
    const userCenter = document.querySelector('.user-icon-box');
    
    if (userCenter) {
        userCenter.addEventListener('click', function() {
            console.log('用户中心点击');
            alert('用户中心\n\n（这里可以跳转到个人中心页面）');
        });
    }
})();

// ==================== 添加到购物车功能 ====================
function addToCart(productId) {
    // 获取现有购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // 检查商品是否已在购物车中
    const existingItemIndex = cartItems.findIndex(item => item.productId === productId);
    
    if (existingItemIndex >= 0) {
        // 如果已存在，增加数量
        cartItems[existingItemIndex].quantity += 1;
        
        // 保存购物车数据
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    } else {
        // 如果不存在，获取商品详细信息并添加
        fetch('data/products/all-products.json')
            .then(response => response.json())
            .then(data => {
                const product = data.products.find(p => p.id === productId);
                if (product) {
                    // 添加新商品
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
                }
            })
            .catch(error => {
                console.error('获取商品信息失败:', error);
                // 即使获取详细信息失败，也添加基本商品信息
                cartItems.push({
                    productId: productId,
                    name: '商品名称',
                    price: 0,
                    image: 'img/placeholder.jpg',
                    quantity: 1,
                    specs: {}
                });
                
                // 保存购物车数据
                localStorage.setItem('cartItems', JSON.stringify(cartItems));
            });
    }
    
    console.log('商品已添加到购物车:', productId);
}
