// ==================== 病虫害详情页面脚本 ====================

// 全局变量
let pestData = null;
let currentPestId = 'p001'; // 默认病虫害ID
let currentSlide = 0;
let totalSlides = 0;

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('病虫害详情页面加载完成');
    
    // 初始化AOS动画
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true,
        offset: 100
    });
    
    // 获取URL参数
    parseURLParams();
    
    // 加载病虫害数据
    loadPestData();
    
    // 绑定事件监听器
    bindEventListeners();
    
    // 延迟执行图片检查，确保DOM已完全渲染
    setTimeout(ensureImagesLoad, 100);
});

// ==================== 文本格式化函数 ====================
// 将特殊标记转换为HTML样式
// **text** -> 加粗
// ==text== -> 高亮
// __text__ -> 下划线
function formatText(text) {
    if (!text) return '';
    
    return text
        // 处理加粗：**text** -> <span class="text-bold">text</span>
        .replace(/\*\*(.*?)\*\*/g, '<span class="text-bold">$1</span>')
        // 处理高亮：==text== -> <span class="text-highlight">text</span>
        .replace(/==(.*?)==/g, '<span class="text-highlight">$1</span>')
        // 处理下划线：__text__ -> <span class="text-underline">text</span>
        .replace(/__(.*?)__/g, '<span class="text-underline">$1</span>');
}

// ==================== 解析URL参数 ====================
function parseURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // 获取病虫害ID
    const pestId = urlParams.get('id');
    if (pestId) {
        currentPestId = pestId;
    }
}

// ==================== 加载病虫害数据 ====================
function loadPestData() {
    fetch('data/pests/pests.json')
        .then(response => response.json())
        .then(data => {
            // 查找当前病虫害数据
            pestData = data.pests.find(pest => pest.id === currentPestId);
            
            if (pestData) {
                // 渲染病虫害信息
                renderPestInfo();
                renderPestCarousel();
                renderTraceSection();
                renderControlMethods();
                renderRecommendProducts();
            } else {
                // 如果没有找到对应的病虫害，显示错误信息
                showError('未找到该病虫害信息');
            }
        })
        .catch(error => {
            console.error('病虫害数据加载失败:', error);
            showError('病虫害数据加载失败，请刷新页面重试');
        });
}

// ==================== 绑定事件监听器 ====================
function bindEventListeners() {
    // 轮播图控制按钮
    const carouselPrev = document.getElementById('carouselPrev');
    const carouselNext = document.getElementById('carouselNext');
    
    if (carouselPrev && carouselNext) {
        carouselPrev.addEventListener('click', prevSlide);
        carouselNext.addEventListener('click', nextSlide);
    }
    
    // 实现滑动渐入效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // 监听所有需要滑动渐入的元素
    setTimeout(() => {
        const traceItems = document.querySelectorAll('.trace-item');
        const controlMethods = document.querySelectorAll('.control-method');
        
        traceItems.forEach(item => {
            observer.observe(item);
        });
        
        controlMethods.forEach(item => {
            observer.observe(item);
        });
    }, 500);
    
    // 更新购物车数量
    updateCartCount();
}

// ==================== 渲染病虫害信息 ====================
function renderPestInfo() {
    // 更新页面标题
    document.title = `${pestData.name} - 病虫害详情 - 绿动直供`;
    
    // 更新面包屑导航
    document.getElementById('pestName').textContent = pestData.name;
    
    // 更新病虫害标题
    document.getElementById('pestTitle').textContent = pestData.name;
    
    // 更新病虫害元信息
    document.getElementById('pestSeason').textContent = pestData.season;
    document.getElementById('pestHost').textContent = pestData.host.join('、');
    document.getElementById('pestLevel').textContent = pestData.level;
    
    // 更新病虫害描述（应用文本格式化）
    document.getElementById('pestDescText').innerHTML = formatText(pestData.description);
    
    // 更新病虫害标签
    renderPestTags();
}

// ==================== 渲染病虫害标签 ====================
function renderPestTags() {
    const pestTags = document.getElementById('pestTags');
    
    let tagsHTML = '';
    pestData.tags.forEach(tag => {
        tagsHTML += `<span class="pest-tag">${tag}</span>`;
    });
    
    pestTags.innerHTML = tagsHTML;
}

// ==================== 渲染病虫害轮播图 ====================
function renderPestCarousel() {
    const carouselContainer = document.querySelector('.carousel-container');
    const carouselIndicators = document.getElementById('carouselIndicators');
    
    if (!carouselContainer || !carouselIndicators) return;
    
    // 清空现有内容
    carouselContainer.innerHTML = '';
    carouselIndicators.innerHTML = '';
    
    // 获取轮播图图片列表，确保至少有一张图片
    const images = pestData.images || ['img/pest-placeholder.jpg'];
    totalSlides = images.length;
    
    // 渲染轮播图
    images.forEach((image, index) => {
        // 创建轮播图幻灯片
        const slide = document.createElement('div');
        slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        slide.innerHTML = `<img src="${image}" alt="${pestData.name}" class="carousel-img">`;
        carouselContainer.appendChild(slide);
        
        // 创建轮播图指示器
        const indicator = document.createElement('div');
        indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
        indicator.addEventListener('click', () => goToSlide(index));
        carouselIndicators.appendChild(indicator);
    });
    
    // 初始化轮播图自动播放
    startAutoPlay();
}

// ==================== 轮播图控制 ====================
function prevSlide() {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }
    goToSlide(currentSlide);
}

function nextSlide() {
    currentSlide++;
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }
    goToSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    
    // 更新轮播图幻灯片
    const slides = document.querySelectorAll('.carousel-slide');
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });
    
    // 更新轮播图指示器
    const indicators = document.querySelectorAll('.carousel-indicator');
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === currentSlide);
    });
}

// ==================== 轮播图自动播放 ====================
let autoPlayTimer = null;

function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(nextSlide, 5000);
}

function stopAutoPlay() {
    if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
    }
}

// 鼠标悬停时停止自动播放
const pestCarousel = document.getElementById('pestCarousel');
if (pestCarousel) {
    pestCarousel.addEventListener('mouseenter', stopAutoPlay);
    pestCarousel.addEventListener('mouseleave', startAutoPlay);
}

// ==================== 渲染虫害追踪板块 ====================
function renderTraceSection() {
    const traceContainer = document.getElementById('traceContainer');
    
    if (!traceContainer) return;
    
    let traceHTML = '';
    
    pestData.trace.forEach((trace, index) => {
        // 交替布局
        const isReverse = index % 2 !== 0;
        
        traceHTML += `
            <div class="trace-item ${isReverse ? 'reverse' : ''}">
                <div class="trace-item-image">
                    <img src="${trace.image}" alt="${trace.title}">
                </div>
                <div class="trace-item-content">
                    <h4 class="trace-item-title">${trace.title}</h4>
                    <div class="trace-item-text">${formatText(trace.description)}</div>
                    ${trace.list ? `
                        <ul class="trace-item-list">
                            ${trace.list.map(item => `<li>${formatText(item)}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            </div>
        `;
    });
    
    traceContainer.innerHTML = traceHTML;
}

// ==================== 渲染病虫害防治措施 ====================
function renderControlMethods() {
    const controlMethods = document.getElementById('controlMethods');
    
    if (!controlMethods) return;
    
    let methodsHTML = '';
    
    // 默认图片数组（当JSON中没有指定图片时使用）
    const defaultImages = [
        'img/disease/合理密植芒果.jpeg',
        'img/disease/芒果套袋.jpeg',
        'img/disease/粉剂.jpg',
        'img/disease/抑制剂.jpeg'
    ];
    
    pestData.controlMethods.forEach((method, index) => {
        // 交替布局
        const isReverse = index % 2 !== 0;
        
        // 优先使用JSON中的图片路径，如果没有则使用默认图片
        let imageUrl;
        if (method.image) {
            // 如果图片路径不包含img/，则添加img/disease/前缀
            imageUrl = method.image.includes('img/') ? method.image : `img/disease/${method.image}`;
        } else {
            // 使用默认图片，循环使用
            imageUrl = defaultImages[index % defaultImages.length];
        }
        
        // 使用JSON中定义的图标
        const icon = method.icon || 'fas fa-shield-alt';
        
        methodsHTML += `
            <div class="control-method ${isReverse ? 'reverse' : ''}">
                <div class="control-method-image">
                    <img src="${imageUrl}" alt="${method.title}">
                </div>
                <div class="control-method-content-wrapper">
                    <h4 class="control-method-title">
                        <i class="${icon}"></i>
                        ${method.title}
                    </h4>
                    <div class="control-method-content">
                        ${formatText(method.description)}
                        ${method.steps ? `
                            <ul>
                                ${method.steps.map(step => `<li>${formatText(step)}</li>`).join('')}
                            </ul>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    controlMethods.innerHTML = methodsHTML;
}

// ==================== 渲染推荐商品 ====================
function renderRecommendProducts() {
    const recommendProducts = document.getElementById('recommendProducts');
    
    if (!recommendProducts) return;
    
    // 如果没有推荐商品，不渲染
    if (!pestData.recommendProducts || pestData.recommendProducts.length === 0) {
        recommendProducts.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1;">暂无推荐商品</p>';
        return;
    }
    
    // 尝试从产品数据文件加载商品信息
    fetch('data/products/all-products.json')
        .then(response => response.json())
        .then(data => {
            let productsHTML = '';
            
            pestData.recommendProducts.forEach((productId, index) => {
                // 从产品数据中查找对应的商品
                const product = data.products.find(p => p.id === productId);
                
                // 如果找到商品，使用实际数据；否则使用默认数据
                const productInfo = product || {
                    id: productId,
                    name: `防治产品 ${index + 1}`,
                    price: 99.00,
                    image: 'img/disease/甲基硫.jpeg'
                };
                
                productsHTML += `
                    <div class="recommend-product">
                        <div class="recommend-product-image">
                            <img src="${productInfo.image}" alt="${productInfo.name}">
                        </div>
                        <div class="recommend-product-info">
                            <h4 class="recommend-product-name">${productInfo.name}</h4>
                            <div class="recommend-product-price">¥${productInfo.price.toFixed(2)}</div>
                            <a href="product-detail.html?id=${productInfo.id}" class="recommend-product-btn">
                                <i class="fas fa-info-circle"></i>
                                查看详情
                            </a>
                        </div>
                    </div>
                `;
            });
            
            recommendProducts.innerHTML = productsHTML;
        })
        .catch(error => {
            console.error('产品数据加载失败:', error);
            // 如果加载失败，使用默认数据
            let productsHTML = '';
            
            pestData.recommendProducts.forEach((productId, index) => {
                const defaultProduct = {
                    id: productId,
                    name: `防治产品 ${index + 1}`,
                    price: 99.00,
                    image: 'img/disease/甲基硫.jpeg'
                };
                
                productsHTML += `
                    <div class="recommend-product">
                        <div class="recommend-product-image">
                            <img src="${defaultProduct.image}" alt="${defaultProduct.name}">
                        </div>
                        <div class="recommend-product-info">
                            <h4 class="recommend-product-name">${defaultProduct.name}</h4>
                            <div class="recommend-product-price">¥${defaultProduct.price.toFixed(2)}</div>
                            <a href="product-detail.html?id=${defaultProduct.id}" class="recommend-product-btn">
                                <i class="fas fa-info-circle"></i>
                                查看详情
                            </a>
                        </div>
                    </div>
                `;
            });
            
            recommendProducts.innerHTML = productsHTML;
        });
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

// ==================== 显示错误信息 ====================
function showError(message) {
    const pestInfoSection = document.querySelector('.pest-info-section');
    if (pestInfoSection) {
        pestInfoSection.innerHTML = `
            <div class="container" style="text-align: center; padding: 60px 20px;">
                <div style="font-size: 60px; color: #ff4d4f; margin-bottom: 20px;">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h2 style="color: #666; margin-bottom: 15px;">错误</h2>
                <p style="color: #999; margin-bottom: 30px;">${message}</p>
                <a href="#" onclick="history.back()" style="display: inline-block; padding: 10px 25px; background-color: #1890ff; color: #fff; text-decoration: none; border-radius: 4px; transition: background-color 0.3s;">
                    返回上一页
                </a>
            </div>
        `;
    }
}

// ==================== 图片加载处理 ====================
// 确保所有图片加载正常，失败时显示本地占位图片
function ensureImagesLoad() {
    const images = document.querySelectorAll('img');
    // 使用本地占位图片（实际存在的文件）
    const placeholderUrl = 'img/placeholder.jpg';
    
    images.forEach(img => {
        // 保存原始图片URL
        const originalUrl = img.src;
        
        // 创建新的图片对象进行预加载
        const imgObj = new Image();
        
        // 图片加载失败时替换为本地占位图片
        imgObj.onerror = function() {
            img.src = placeholderUrl;
            img.alt = '图片加载失败，显示占位图';
        };
        
        // 设置图片源开始加载
        imgObj.src = originalUrl;
    });
}

// 在页面加载完成后执行图片检查
document.addEventListener('load', ensureImagesLoad);