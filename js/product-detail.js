// ==================== 商品详情页脚本 ====================

// 当前轮播图索引
let currentSlide = 0;
let totalSlides = 0;

// 价格图表相关
let priceChart = null;
let currentProduct = 'p001'; // 默认商品ID
let currentPeriod = 'halfMonth'; // 默认显示近半月
let priceData = null;

// 从URL获取商品ID
function getProductIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    return productId || 'p001'; // 如果没有指定，默认p001
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('商品详情页加载完成');
    
    // 获取当前商品ID
    currentProduct = getProductIdFromURL();
    console.log('当前商品ID:', currentProduct);

    // 初始化所有功能
    initPriceChart();
    renderProductInfo();    // 新增：渲染商品基本信息
    renderProductCarousel(); // 新增：渲染商品图片轮播
    renderProductDetailImages(); // 新增：渲染商品详情图片
    renderProductSpecs();    // 新增：渲染规格参数
    renderTraceInfo();       // 新增：渲染溯源信息
    renderBreadcrumb();     // 新增：渲染面包岌
    initDietSuggestions();
    initDietPairings();
    initTabs();
    initQuantity();
    initSpecOptions();
    initDeliveryOptions();
    initActionButtons();
    initBreadcrumbSearch();  // 新增：初始化面包岌搜索
});

// ==================== 轮播图功能 ====================
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-img');
    totalSlides = slides.length;
    
    // 确保第一张图片显示
    if (slides.length > 0) {
        slides[0].classList.add('active');
    }
}

// 切换到指定幻灯片
function goToSlide(index) {
    const slides = document.querySelectorAll('.carousel-img');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    // 移除所有active类
    slides.forEach(slide => slide.classList.remove('active'));
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    
    // 添加新的active类
    slides[index].classList.add('active');
    thumbnails[index].classList.add('active');
    
    currentSlide = index;
}

// 上一张
function prevSlide() {
    let newIndex = currentSlide - 1;
    if (newIndex < 0) {
        newIndex = totalSlides - 1;
    }
    goToSlide(newIndex);
}

// 下一张
function nextSlide() {
    let newIndex = currentSlide + 1;
    if (newIndex >= totalSlides) {
        newIndex = 0;
    }
    goToSlide(newIndex);
}

// 键盘控制
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// ==================== 商品图片轮播图渲染 ====================
function renderProductCarousel() {
    // 等待价格数据加载
    if (!priceData || !priceData[currentProduct]) {
        console.log('等待价格数据加载...');
        setTimeout(renderProductCarousel, 500);
        return;
    }

    const productData = priceData[currentProduct];
    
    // 渲染轮播图和缩略图
    const carouselContainer = document.getElementById('carouselContainer');
    const thumbnailList = document.getElementById('thumbnailList');
    
    if (carouselContainer && thumbnailList && productData.images && productData.images.length > 0) {
        let carouselHTML = '';
        let thumbnailHTML = '';
        
        productData.images.forEach((imgSrc, index) => {
            // 轮播图HTML
            const isActive = index === 0 ? 'active' : '';
            carouselHTML += `
                <div class="carousel-slide">
                    <img src="${imgSrc}" alt="${productData.productName} - 图${index + 1}" class="carousel-img ${isActive}">
                </div>`;
            
            // 缩略图HTML
            thumbnailHTML += `
                <div class="thumbnail ${isActive}" onclick="goToSlide(${index})">
                    <img src="${imgSrc}" alt="图${index + 1}">
                </div>`;
        });
        
        carouselContainer.innerHTML = carouselHTML;
        thumbnailList.innerHTML = thumbnailHTML;
        
        // 重新初始化轮播图
        setTimeout(initCarousel, 100);
    }
}

// ==================== 商品详情图片渲染 ====================
function renderProductDetailImages() {
    // 等待价格数据加载
    if (!priceData || !priceData[currentProduct]) {
        console.log('等待价格数据加载...');
        setTimeout(renderProductDetailImages, 500);
        return;
    }

    const productData = priceData[currentProduct];
    
    // 渲染详情图片
    const detailImagesContainer = document.getElementById('detailImagesContainer');
    
    if (detailImagesContainer && productData.detailImages && productData.detailImages.length > 0) {
        let detailImagesHTML = '';
        
        productData.detailImages.forEach((imgSrc, index) => {
            detailImagesHTML += `
                <img src="${imgSrc}" alt="详情图${index + 1}" class="detail-img">`;
        });
        
        detailImagesContainer.innerHTML = detailImagesHTML;
    }
}

// ==================== 规格参数渲染 ====================
function renderProductSpecs() {
    // 等待价格数据加载
    if (!priceData || !priceData[currentProduct]) {
        console.log('等待价格数据加载...');
        setTimeout(renderProductSpecs, 500);
        return;
    }

    const productData = priceData[currentProduct];
    
    // 渲染规格参数
    const specsTable = document.getElementById('specsTable');
    
    if (specsTable && productData.specs) {
        let specsHTML = '';
        
        const specs = productData.specs;
        
        // 根据specs对象的属性动态生成表格行
        if (specs.name) {
            specsHTML += `
                <tr>
                    <td class="spec-label">商品名称</td>
                    <td>${specs.name}</td>
                </tr>`;
        }
        if (specs.origin) {
            specsHTML += `
                <tr>
                    <td class="spec-label">产地</td>
                    <td>${specs.origin}</td>
                </tr>`;
        }
        if (specs.specification) {
            specsHTML += `
                <tr>
                    <td class="spec-label">规格</td>
                    <td>${specs.specification}</td>
                </tr>`;
        }
        if (specs.shelfLife) {
            specsHTML += `
                <tr>
                    <td class="spec-label">保质期</td>
                    <td>${specs.shelfLife}</td>
                </tr>`;
        }
        if (specs.storage) {
            specsHTML += `
                <tr>
                    <td class="spec-label">储存方式</td>
                    <td>${specs.storage}</td>
                </tr>`;
        }
        
        specsTable.innerHTML = specsHTML;
    }
}

// ==================== 溯源信息渲染 ====================
function renderTraceInfo() {
    // 加载溯源数据
    fetch(`data/traceability/trace-${currentProduct}.json`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(traceData => {
            console.log('溯源数据加载成功:', traceData);
            
            const traceInfo = traceData.traceInfo;
            const traceInfoGrid = document.getElementById('traceInfoGrid');
            
            if (traceInfoGrid && traceInfo) {
                let traceHTML = '';
                
                // 生成溯源信息HTML
                // 种植基地信息
                if (traceInfo.originInfo) {
                    traceHTML += `
                        <div class="trace-item">
                            <div class="trace-icon">
                                <i class="fas fa-seedling"></i>
                            </div>
                            <div class="trace-content">
                                <h4>种植基地</h4>
                                <p>${traceInfo.originInfo.location.fullAddress}</p>
                                <span class="trace-date">认证日期：2023-01-15</span>
                            </div>
                        </div>`;
                }
                
                // 质量认证信息
                if (traceInfo.qualityReport) {
                    traceHTML += `
                        <div class="trace-item">
                            <div class="trace-icon">
                                <i class="fas fa-certificate"></i>
                            </div>
                            <div class="trace-content">
                                <h4>质量认证</h4>
                                <p>农药残留未检出 · 重金属符合标准</p>
                                <span class="trace-date">报告编号：${traceInfo.qualityReport.reportNumber}</span>
                            </div>
                        </div>`;
                }
                
                // 采摘日期信息（从生产过程获取）
                if (traceInfo.productionProcess && traceInfo.productionProcess.length > 0) {
                    const lastProcess = traceInfo.productionProcess[traceInfo.productionProcess.length - 1];
                    traceHTML += `
                        <div class="trace-item">
                            <div class="trace-icon">
                                <i class="fas fa-calendar-check"></i>
                            </div>
                            <div class="trace-content">
                                <h4>采摘日期</h4>
                                <p>${lastProcess.date} ${lastProcess.title}</p>
                                <span class="trace-date">新鲜度：48小时内</span>
                            </div>
                        </div>`;
                }
                
                // 物流信息
                if (traceInfo.logisticsChain && traceInfo.logisticsChain.length > 0) {
                    traceHTML += `
                        <div class="trace-item">
                            <div class="trace-icon">
                                <i class="fas fa-truck"></i>
                            </div>
                            <div class="trace-content">
                                <h4>物流信息</h4>
                                <p>冷链运输 · 全程控温5°C</p>
                                <span class="trace-date">预计送达：24小时</span>
                            </div>
                        </div>`;
                }
                
                // 检测报告
                if (traceInfo.qualityReport) {
                    traceHTML += `
                        <div class="trace-item">
                            <div class="trace-icon">
                                <i class="fas fa-flask"></i>
                            </div>
                            <div class="trace-content">
                                <h4>检测报告</h4>
                                <p>农药残留未检出 · 重金属符合标准</p>
                                <span class="trace-date">报告编号：${traceInfo.qualityReport.reportNumber}</span>
                            </div>
                        </div>`;
                }
                
                // 扫码查询
                traceHTML += `
                    <div class="trace-item">
                        <div class="trace-icon">
                            <i class="fas fa-qrcode"></i>
                        </div>
                        <div class="trace-content">
                            <h4>扫码查询</h4>
                            <p>扫描商品二维码查看完整溯源链</p>
                            <button class="trace-btn">查看二维码</button>
                        </div>
                    </div>`;
                
                traceInfoGrid.innerHTML = traceHTML;
            }
        })
        .catch(error => {
            console.error('加载溯源数据失败:', error);
            // 如果加载失败，显示错误信息
            const traceInfoGrid = document.getElementById('traceInfoGrid');
            if (traceInfoGrid) {
                traceInfoGrid.innerHTML = `<div class="trace-error">溯源数据加载失败: ${error.message}</div>`;
            }
        });
}

// ==================== 会认信息渲染 ====================
function renderProductInfo() {
    // 等待价格数据加载
    if (!priceData || !priceData[currentProduct]) {
        console.log('等待价格数据加载...');
        setTimeout(renderProductInfo, 500);
        return;
    }

    const productData = priceData[currentProduct];
    
    // 渲染商品信息
    const productInfoEl = document.getElementById('productInfo');
    if (productInfoEl) {
        productInfoEl.innerHTML = `
            <div class="source-badge origin">${productData.merchant.badge}</div>
            <h1 class="product-title">${productData.productName} 新鲜直采 香甘多污</h1>
            <div class="product-subtitle">精选${productData.category}优质农产品 · 新鲜直达您的餐桌</div>
            
            <div class="merchant-info">
                <i class="fas fa-store"></i>
                <a href="#" class="merchant-link">${productData.merchant.name}</a>
            </div>
        `;
    }
    
    // 渲染价格信息
    const priceSection = document.getElementById('priceSection');
    if (priceSection) {
        const discount = Math.round(((productData.originalPrice - productData.currentPrice) / productData.originalPrice) * 100);
        priceSection.innerHTML = `
            <div class="price-row">
                <span class="label"><i class="fas fa-tag"></i> 价格</span>
                <div class="price-info">
                    <span class="current-price">¥${productData.currentPrice.toFixed(2)}</span>
                    <span class="original-price">¥${productData.originalPrice.toFixed(2)}</span>
                    <span class="discount-badge"><i class="fas fa-fire"></i> ${discount}%益</span>
                </div>
            </div>
            <div class="promotion-info">
                <i class="fas fa-gift"></i>
                <span>满99元包邮 · 新用户立减10元</span>
            </div>
        `;
    }
    
    // 渲染库存信息
    const stockInfo = document.getElementById('stockInfo');
    if (stockInfo) {
        stockInfo.textContent = `库存：${productData.stock}件`;
    }
}

// ==================== 面包岌渲染 ====================
function renderBreadcrumb() {
    if (!priceData || !priceData[currentProduct]) {
        console.log('等待价格数据加载...');
        setTimeout(renderBreadcrumb, 500);
        return;
    }

    const productData = priceData[currentProduct];
    const breadcrumbEl = document.getElementById('breadcrumb');
    
    if (breadcrumbEl) {
        breadcrumbEl.innerHTML = `
            <a href="index.html">首页</a>
            <i class="fas fa-chevron-right"></i>
            <a href="shop.html">商城</a>
            <i class="fas fa-chevron-right"></i>
            <a href="#">${productData.category}</a>
            <i class="fas fa-chevron-right"></i>
            <span>${productData.productName}</span>
        `;
    }
}

// ==================== 价格图表功能 ====================
function initPriceChart() {
    // 加载价格数据
    fetch('data/prices/product-prices.json')
        .then(response => response.json())
        .then(data => {
            priceData = data.products;
            renderPriceChart();
            initChartControls();
        })
        .catch(error => {
            console.error('价格数据加载失败:', error);
        });
}

function renderPriceChart() {
    if (!priceData || !priceData[currentProduct]) {
        console.error('商品价格数据不存在');
        return;
    }

    const productData = priceData[currentProduct];
    const chartData = productData[currentPeriod];
    
    // 提取日期和价格
    const dates = chartData.map(item => item.date);
    const prices = chartData.map(item => item.price);
    
    // 初始化或更新图表
    const chartDom = document.getElementById('priceChart');
    if (!priceChart) {
        priceChart = echarts.init(chartDom);
    }
    
    const option = {
        tooltip: {
            trigger: 'axis',
            formatter: function(params) {
                return params[0].name + '<br/>价格: ¥' + params[0].value;
            }
        },
        grid: {
            left: '50px',
            right: '30px',
            top: '30px',
            bottom: '40px'
        },
        xAxis: {
            type: 'category',
            data: dates,
            boundaryGap: false,
            axisLine: {
                lineStyle: {
                    color: '#e5e5e5'
                }
            },
            axisLabel: {
                color: '#999',
                fontSize: 12
            }
        },
        yAxis: {
            type: 'value',
            name: '价格(元)',
            nameTextStyle: {
                color: '#999',
                fontSize: 12
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#999',
                fontSize: 12,
                formatter: '¥{value}'
            },
            splitLine: {
                lineStyle: {
                    color: '#f0f0f0'
                }
            }
        },
        series: [
            {
                name: '价格',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 6,
                data: prices,
                lineStyle: {
                    color: '#1890ff',
                    width: 2
                },
                itemStyle: {
                    color: '#1890ff'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            {
                                offset: 0,
                                color: 'rgba(24, 144, 255, 0.3)'
                            },
                            {
                                offset: 1,
                                color: 'rgba(24, 144, 255, 0.05)'
                            }
                        ]
                    }
                }
            }
        ]
    };
    
    priceChart.setOption(option);
    
    // 响应式调整
    window.addEventListener('resize', function() {
        if (priceChart) {
            priceChart.resize();
        }
    });
}

function initChartControls() {
    const chartBtns = document.querySelectorAll('.chart-btn');
    
    chartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const period = this.getAttribute('data-period');
            
            // 移除所有active类
            chartBtns.forEach(b => b.classList.remove('active'));
            // 添加当前active类
            this.classList.add('active');
            
            // 更新当前周期
            currentPeriod = period;
            
            // 重新渲染图表
            renderPriceChart();
        });
    });
}

// ==================== 搭配建议动态渲染 ====================
function initDietSuggestions() {
    // 等待价格数据加载
    if (!priceData || !priceData[currentProduct]) {
        console.log('等待价格数据加载...');
        setTimeout(initDietSuggestions, 500);
        return;
    }

    const productData = priceData[currentProduct];
    const suggestionsContainer = document.querySelector('#dietSuggestions .suggestion-list');
    
    if (!suggestionsContainer) return;
    
    // 如果有搭配建议数据
    if (productData.suggestions && productData.suggestions.length > 0) {
        let suggestionsHTML = '';
        
        productData.suggestions.forEach(suggestion => {
            suggestionsHTML += `
                <div class="suggestion-item">
                    <div class="suggestion-icon">
                        <img src="${suggestion.image}" alt="${suggestion.title}" class="suggestion-image">
                    </div>
                    <div class="suggestion-content">
                        <h5>${suggestion.title}</h5>
                        <p>${suggestion.description}</p>
                    </div>
                </div>
            `;
        });
        
        suggestionsContainer.innerHTML = suggestionsHTML;
    } else {
        // 如果没有搭配建议，显示空状态
        suggestionsContainer.innerHTML = '<p class="suggestion-empty">暂无搭配建议</p>';
    }
}

// ==================== 膳食搭配功能 ====================
function initDietPairings() {
    // 检查是否为水果
    if (!priceData || !priceData[currentProduct]) {
        console.log('等待价格数据加载...');
        // 如果价格数据还未加载，等待500ms后重试
        setTimeout(initDietPairings, 500);
        return;
    }

    const productData = priceData[currentProduct];
    const pairingsContainer = document.getElementById('dietPairings');
    
    if (!pairingsContainer) return;
    
    // 如果是水果，显示提示信息
    if (productData.is_fruits) {
        pairingsContainer.innerHTML = `
            <h4><i class="fas fa-concierge-bell"></i> 精选搭配</h4>
            <p class="pairing-note">此商品为水果类，一般不需要复杂搭配，直接食用口感最佳。</p>
        `;
        return;
    }
    
    // 如果是菜品且有搭配信息
    if (productData.pairings && productData.pairings.length > 0) {
        let pairingsHTML = `
            <h4><i class="fas fa-concierge-bell"></i> 精选搭配</h4>
            <div class="pairing-list">
        `;
        
        productData.pairings.forEach(pairing => {
            // 生成食材图片HTML
            let ingredientsHTML = '';
            pairing.ingredients.forEach((ingredient, index) => {
                if (index > 0) {
                    ingredientsHTML += '<div class="plus-icon">+</div>';
                }
                ingredientsHTML += `
                    <div class="ingredient-box">
                        <img src="${ingredient.image}" alt="${ingredient.name}" onerror="this.src='img/placeholder.jpg'">
                        <div class="ingredient-name">${ingredient.name} ${ingredient.amount}</div>
                    </div>
                `;
            });
            
            // 生成食材标签HTML（添加点击搜索功能）
            let ingredientTagsHTML = '';
            pairing.ingredients.forEach(ingredient => {
                const ingredientName = ingredient.name;
                ingredientTagsHTML += `<span class="ingredient-tag" onclick="searchIngredient('${ingredientName}')" style="cursor: pointer;" title="点击搜索 ${ingredientName}">
                    <i class="fas fa-search"></i> ${ingredientName} ${ingredient.amount}
                </span>`;
            });
            
            // 生成步骤HTML
            let stepsHTML = '';
            pairing.steps.forEach(step => {
                stepsHTML += `<li>${step}</li>`;
            });
            
            // 生成益处标签HTML
            let benefitsHTML = '';
            pairing.benefits.forEach(benefit => {
                benefitsHTML += `<span class="benefit-tag"><i class="fas fa-check-circle"></i> ${benefit}</span>`;
            });
            
            // 生成收藏按钮
            const pairingId = pairing.name.replace(/[\s\u3000]/g, '_'); // 生成唯一ID
            pairingsHTML += `
                <div class="pairing-item" data-pairing-id="${pairingId}">
                    <div class="pairing-images">
                        <div class="ingredients-images">
                            ${ingredientsHTML}
                        </div>
                        <div class="result-image">
                            <img src="${pairing.resultImage}" alt="${pairing.name}" onerror="this.src='img/placeholder.jpg'">
                            <span class="result-label">成品效果</span>
                        </div>
                    </div>
                    <div class="pairing-content">
                        <div class="pairing-title">
                            <i class="fas fa-utensils"></i>
                            ${pairing.name}
                        </div>
                        <div class="pairing-ingredients">
                            <h5>🧑‍🍳 所需食材</h5>
                            <div class="ingredient-list">
                                ${ingredientTagsHTML}
                            </div>
                        </div>
                        <div class="pairing-steps">
                            <h5>📖 制作步骤</h5>
                            <ol>
                                ${stepsHTML}
                            </ol>
                        </div>
                        <div class="pairing-benefits">
                            <h5>✨ 营养益处</h5>
                            <div class="benefit-tags">
                                ${benefitsHTML}
                            </div>
                        </div>
                        <div class="pairing-actions">
                            <button class="pairing-fav-btn" onclick="togglePairingFavorite('${pairingId}', '${pairing.name}', '${pairing.resultImage}', '${pairing.ingredients[0].name}')">
                                <i class="fas fa-heart"></i> 收藏搭配
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        pairingsHTML += '</div>';
        pairingsContainer.innerHTML = pairingsHTML;
    } else {
        pairingsContainer.innerHTML = `
            <h4><i class="fas fa-concierge-bell"></i> 精选搭配</h4>
            <p class="pairing-note">暂无搭配推荐信息</p>
        `;
    }
}

// ==================== 食材搜索功能 ====================
function searchIngredient(ingredientName) {
    // 跳转到商城页，并将食材名称作为搜索参数
    window.location.href = `shop.html?search=${encodeURIComponent(ingredientName)}`;
}

// ==================== 标签页切换 ====================
function initTabs() {
    const tabs = document.querySelectorAll('.detail-tabs .tab');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // 移除所有active类
            tabs.forEach(t => t.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // 添加当前active类
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // 检查URL中是否有hash，如果有则自动切换到对应标签页
    const hash = window.location.hash.substring(1); // 移除#号
    if (hash) {
        // 查找对应的标签页
        const targetTab = document.querySelector(`.detail-tabs .tab[data-tab="${hash}"]`);
        if (targetTab) {
            // 移除所有active类
            tabs.forEach(t => t.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // 激活目标标签页
            targetTab.classList.add('active');
            const targetPane = document.getElementById(hash);
            if (targetPane) {
                targetPane.classList.add('active');
                
                // 平滑滚动到目标区域
                setTimeout(() => {
                    targetPane.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            }
        }
    }
}

// ==================== 数量加减 ====================
function initQuantity() {
    // 全局函数，在HTML中使用
}

function changeQty(delta) {
    const input = document.getElementById('quantity');
    let value = parseInt(input.value);
    const min = parseInt(input.min);
    const max = parseInt(input.max);
    
    value += delta;
    
    if (value < min) value = min;
    if (value > max) value = max;
    
    input.value = value;
}

// 手动输入验证
document.addEventListener('DOMContentLoaded', function() {
    const qtyInput = document.getElementById('quantity');
    if (qtyInput) {
        qtyInput.addEventListener('change', function() {
            let value = parseInt(this.value);
            const min = parseInt(this.min);
            const max = parseInt(this.max);
            
            if (isNaN(value) || value < min) {
                value = min;
            }
            if (value > max) {
                value = max;
            }
            
            this.value = value;
        });
    }
});

// ==================== 规格选项切换 ====================
function initSpecOptions() {
    const specOptions = document.querySelectorAll('.spec-option');

    specOptions.forEach(option => {
        option.addEventListener('click', function() {
            const radio = this.querySelector('input[type="radio"]');
            const name = radio.name;
            
            // 移除同组的active类
            document.querySelectorAll(`input[name="${name}"]`).forEach(input => {
                input.closest('.spec-option').classList.remove('active');
            });
            
            // 添加当前active类
            this.classList.add('active');
            radio.checked = true;
            
            // 更新价格（可选）
            updatePrice();
        });
    });
}

// ==================== 配送方式选择 ====================
function initDeliveryOptions() {
    const deliveryOptions = document.querySelectorAll('.delivery-option');

    deliveryOptions.forEach(option => {
        option.addEventListener('click', function() {
            const radio = this.querySelector('input[type="radio"]');
            
            // 移除所有active类
            deliveryOptions.forEach(opt => opt.classList.remove('active'));
            
            // 添加当前active类
            this.classList.add('active');
            radio.checked = true;
            
            // 显示不同的配送信息
            updateDeliveryInfo(radio.value);
        });
    });

    // 地址选择器点击
    const addressSelector = document.querySelector('.address-selector');
    if (addressSelector) {
        addressSelector.addEventListener('click', function() {
            alert('地址选择功能开发中...');
            // 这里可以打开地址选择弹窗
        });
    }
}

// 更新配送信息
function updateDeliveryInfo(deliveryType) {
    const addressSection = document.querySelector('.delivery-address');
    
    if (deliveryType === 'pickup') {
        // 自提时显示门店选择
        console.log('切换到自提模式');
        // 可以更新UI显示门店列表
    } else {
        // 配送时显示地址选择
        console.log('切换到配送模式');
    }
}

// ==================== 面包岌搜索功能 ====================
function initBreadcrumbSearch() {
    const searchInput = document.getElementById('breadcrumbSearch');
    const searchBtn = document.querySelector('.breadcrumb-search .search-btn');
    const optionBtns = document.querySelectorAll('.search-option-btn');
    
    if (!searchInput || !searchBtn) return;
    
    // 搜索选项切换
    optionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            optionBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // 搜索按钙点击事件
    searchBtn.addEventListener('click', function() {
        performBreadcrumbSearch();
    });
    
    // 回车键搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performBreadcrumbSearch();
        }
    });
}

function performBreadcrumbSearch() {
    const keyword = document.getElementById('breadcrumbSearch').value.trim();
    const searchType = document.querySelector('.search-option-btn.active')?.dataset.type || 'all';
    
    if (!keyword) {
        alert('请输入搜索关键词');
        return;
    }
    
    // 跳转到搜索结果页面，带上搜索类型参数
    window.location.href = `search.html?search=${encodeURIComponent(keyword)}&type=${searchType}`;
}

// ==================== 按钙操作 ====================
function initActionButtons() {
    const addCartBtn = document.querySelector('.btn-add-cart');
    const buyNowBtn = document.querySelector('.btn-buy-now');

    // 加入购物车
    if (addCartBtn) {
        addCartBtn.addEventListener('click', function() {
            const selectedSpecs = getSelectedSpecs();
            const quantity = document.getElementById('quantity').value;
            const deliveryType = document.querySelector('input[name="delivery"]:checked').value;
            
            console.log('加入购物车:', {
                specs: selectedSpecs,
                quantity: quantity,
                delivery: deliveryType
            });
            
            // 添加到购物车
            addToCartWithSpecs(currentProduct, selectedSpecs, quantity);
            
            // 显示成功提示
            showMessage('已加入购物车！');
        });
    }

    // 立即购买
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            const selectedSpecs = getSelectedSpecs();
            const quantity = document.getElementById('quantity').value;
            const deliveryType = document.querySelector('input[name="delivery"]:checked').value;
            
            console.log('立即购买:', {
                specs: selectedSpecs,
                quantity: quantity,
                delivery: deliveryType
            });
            
            // 跳转到结算页面
            alert('跳转到结算页面（开发中...）');
            // window.location.href = 'checkout.html';
        });
    }
}

// 获取选中的规格
function getSelectedSpecs() {
    const specs = {};
    
    document.querySelectorAll('.spec-item').forEach(item => {
        const label = item.querySelector('.spec-label').textContent;
        const selected = item.querySelector('input[type="radio"]:checked');
        if (selected) {
            specs[label] = selected.nextElementSibling.textContent;
        }
    });
    
    return specs;
}

// 更新价格（根据规格）
function updatePrice() {
    const weight = document.querySelector('input[name="weight"]:checked')?.value;
    const type = document.querySelector('input[name="type"]:checked')?.value;
    
    // 根据选择的规格更新价格
    let basePrice = 68;
    
    if (weight === '10') {
        basePrice = 128;
    } else if (weight === '15') {
        basePrice = 180;
    }
    
    if (type === 'gift') {
        basePrice += 20; // 礼盒装加20元
    }
    
    // 更新显示的价格
    const priceElement = document.querySelector('.current-price');
    if (priceElement) {
        priceElement.textContent = `¥${basePrice.toFixed(2)}`;
    }
}

// 显示消息提示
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

// ==================== 图片放大功能 ====================
document.addEventListener('DOMContentLoaded', function() {
    const zoomBtn = document.querySelector('.zoom-btn');
    if (zoomBtn) {
        zoomBtn.addEventListener('click', function() {
            const mainImg = document.getElementById('mainImg');
            // 打开图片查看器
            alert('图片放大功能开发中...');
            // 这里可以实现图片放大预览
        });
    }
});

// ==================== 购物车计数更新 ====================
function updateCartCount() {
    const cartCountEl = document.querySelector('.cart-count');
    if (cartCountEl) {
        let count = parseInt(cartCountEl.textContent) || 0;
        count++;
        cartCountEl.textContent = count;
    }
}

// ==================== 查看完整溯源 ====================
function viewFullTrace() {
    // 获取当前商品ID
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 'p001';
    
    // 跳转到溯源页面
    window.location.href = `product-trace.html?productId=${productId}`;
}

// ==================== 膳食搭配收藏功能 ====================
function togglePairingFavorite(pairingId, pairingName, pairingImage, pairingMainIngredient) {
    // 从localStorage获取收藏列表
    let favorites = JSON.parse(localStorage.getItem('dietPairingFavorites') || '[]');
    
    // 检查是否已收藏
    const existingIndex = favorites.findIndex(item => item.id === pairingId);
    
    if (existingIndex > -1) {
        // 如果已收藏，取消收藏
        favorites.splice(existingIndex, 1);
        showMessage('已取消收藏');
        
        // 更新按钮状态
        const btn = document.querySelector(`[data-pairing-id="${pairingId}"] .pairing-fav-btn`);
        if (btn) {
            btn.innerHTML = '<i class="fas fa-heart"></i> 收藏搭配';
            btn.style.backgroundColor = '#64B5F6';
        }
    } else {
        // 如果未收藏，添加收藏
        const favoriteItem = {
            id: pairingId,
            name: pairingName,
            image: pairingImage,
            mainIngredient: pairingMainIngredient,
            productId: currentProduct,
            dateAdded: new Date().toISOString()
        };
        favorites.push(favoriteItem);
        showMessage('已收藏搭配');
        
        // 更新按钮状态
        const btn = document.querySelector(`[data-pairing-id="${pairingId}"] .pairing-fav-btn`);
        if (btn) {
            btn.innerHTML = '<i class="fas fa-heart"></i> 已收藏';
            btn.style.backgroundColor = '#ff6b6b';
        }
    }
    
    // 保存到localStorage
    localStorage.setItem('dietPairingFavorites', JSON.stringify(favorites));
    
    // 更新收藏计数
    updateFavoriteCount();
}

// 更新收藏计数
function updateFavoriteCount() {
    const favorites = JSON.parse(localStorage.getItem('dietPairingFavorites') || '[]');
    const count = favorites.length;
    
    // 这里可以更新UI上的收藏计数
    console.log(`当前收藏的搭配数量: ${count}`);
}

// 初始化收藏按钮状态
function initFavoriteButtons() {
    const favorites = JSON.parse(localStorage.getItem('dietPairingFavorites') || '[]');
    
    favorites.forEach(fav => {
        const btn = document.querySelector(`[data-pairing-id="${fav.id}"] .pairing-fav-btn`);
        if (btn) {
            btn.innerHTML = '<i class="fas fa-heart"></i> 已收藏';
            btn.style.backgroundColor = '#ff6b6b';
        }
    });
}

// 页面加载完成后初始化收藏状态
window.addEventListener('load', function() {
    setTimeout(initFavoriteButtons, 1000); // 等待搭配内容加载完成
});

// ==================== 添加到购物车功能（带规格） ====================
function addToCartWithSpecs(productId, specs, quantity) {
    // 获取现有购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // 检查商品是否已在购物车中
    const existingItemIndex = cartItems.findIndex(item => 
        item.productId === productId && JSON.stringify(item.specs) === JSON.stringify(specs)
    );
    
    if (existingItemIndex >= 0) {
        // 如果已存在，增加数量
        cartItems[existingItemIndex].quantity += parseInt(quantity);
    } else {
        // 如果不存在，添加新商品
        // 获取商品详细信息
        fetch('data/products/all-products.json')
            .then(response => response.json())
            .then(data => {
                const product = data.products.find(p => p.id === productId);
                if (product) {
                    cartItems.push({
                        productId: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        quantity: parseInt(quantity),
                        specs: specs // 添加规格信息
                    });
                    
                    // 保存购物车数据
                    localStorage.setItem('cartItems', JSON.stringify(cartItems));
                }
            })
            .catch(error => {
                console.error('获取商品信息失败:', error);
            });
        
        // 先保存基本信息，等详细信息加载后再更新
        cartItems.push({
            productId: productId,
            quantity: parseInt(quantity),
            specs: specs
        });
    }
    
    // 保存购物车数据
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    console.log('商品已添加到购物车:', productId, specs, quantity);
}
