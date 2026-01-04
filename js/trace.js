// ==================== 产品溯源页面脚本 ====================

// 全局变量
let currentProduct = 'p001'; // 默认产品ID
let priceData = null;
let productData = null;
let traceData = null; // 新增：溯源数据
let priceChart = null;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 从 URL获取产品ID
    const urlParams = new URLSearchParams(window.location.search);
    currentProduct = urlParams.get('productId') || 'p001';
    
    // 加载数据并初始化页面
    loadProductData();
    
    // 初始化侧边栏导航
    initSidebarNav();
});

// ==================== 加载产品数据 ====================
async function loadProductData() {
    try {
        // 加载价格数据
        const priceResponse = await fetch('data/prices/product-prices.json');
        const priceJson = await priceResponse.json();
        priceData = priceJson.products;
        
        // 加载溯源数据
        const traceResponse = await fetch(`data/traceability/trace-${currentProduct}.json`);
        const traceJson = await traceResponse.json();
        traceData = traceJson.traceInfo;
        
        productData = priceData[currentProduct];
        
        if (productData && traceData) {
            // 渲染所有模块
            renderProductIntro();
            renderPriceChart();
            renderQualityReport();
            renderOriginInfo();
            renderProcessingInfo();
            renderProductionTimeline();
            renderLogisticsChain();
            updateBreadcrumb();
        }
    } catch (error) {
        console.error('加载数据失败:', error);
    }
}

// ==================== 渲染产品简介 ====================
function renderProductIntro() {
    const container = document.getElementById('productIntro');
    
    const html = `
        <div class="intro-image">
            <img src="${productData.images?.[0] || 'img/placeholder.jpg'}" alt="${productData.productName}">
        </div>
        <div class="intro-details">
            <h1 class="intro-title">${productData.productName}</h1>
            <p class="intro-subtitle">${productData.merchant?.name || '绿动直供'}</p>
            <p class="intro-desc">${productData.fullDescription || '优质产品，源头直供，品质保证。'}</p>
            <div class="intro-specs">
                <div class="spec-item">
                    <span class="spec-label">产地：</span>
                    <span class="spec-value">${productData.specs?.origin || '海南'}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">规格：</span>
                    <span class="spec-value">${productData.specs?.specification || '5斤/箱'}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">保质期：</span>
                    <span class="spec-value">${productData.specs?.shelfLife || '7天'}</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">当前价格：</span>
                    <span class="spec-value">¥${productData.currentPrice?.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

// ==================== 渲染价格趋势图表 ====================
function renderPriceChart() {
    const chartDom = document.getElementById('priceChart');
    priceChart = echarts.init(chartDom);
    
    // 默认显示近半月数据
    updatePriceChart('halfMonth');
    
    // 绑定切换按钮
    const buttons = document.querySelectorAll('.chart-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updatePriceChart(this.dataset.period);
        });
    });
}

function updatePriceChart(period) {
    const data = productData[period] || [];
    
    const dates = data.map(item => item.date);
    const prices = data.map(item => item.price);
    
    const option = {
        title: {
            text: period === 'halfMonth' ? '近半月价格走势' : '近三月价格走势',
            left: 'center',
            textStyle: {
                color: '#264653',
                fontSize: 16,
                fontWeight: 600,
                fontFamily: 'Inter, PingFang SC, -apple-system, sans-serif'
            }
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#A8DADC',
            borderWidth: 1.5,
            textStyle: {
                color: '#264653'
            },
            formatter: function(params) {
                const date = params[0].axisValue;
                const price = params[0].data;
                return `日期: ${date}<br/>价格: ¥${price.toFixed(2)}`;
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: dates,
            axisLine: {
                lineStyle: {
                    color: '#A8DADC'
                }
            },
            axisLabel: {
                color: '#2A9D8F'
            }
        },
        yAxis: {
            type: 'value',
            name: '价格(元)',
            nameTextStyle: {
                color: '#2A9D8F'
            },
            axisLine: {
                lineStyle: {
                    color: '#A8DADC'
                }
            },
            axisLabel: {
                color: '#2A9D8F',
                formatter: '¥{value}'
            },
            splitLine: {
                lineStyle: {
                    color: '#E9F5F3'
                }
            }
        },
        series: [{
            name: '价格',
            type: 'line',
            smooth: true,
            symbolSize: 8,
            itemStyle: {
                color: '#2A9D8F'
            },
            lineStyle: {
                color: '#2A9D8F',
                width: 3
            },
            areaStyle: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        { offset: 0, color: 'rgba(42, 157, 143, 0.3)' },
                        { offset: 1, color: 'rgba(42, 157, 143, 0.05)' }
                    ]
                }
            },
            data: prices
        }]
    };
    
    priceChart.setOption(option);
}

// ==================== 渲染检测报告 ====================
function renderQualityReport() {
    const container = document.getElementById('qualityReport');
    
    // 使用真实溯源数据
    const qualityReport = traceData.qualityReport;
    
    // 按检测类别分组
    const reportGroups = {
        '营养成分': {
            title: '营养成分检测',
            icon: 'fa-flask',
            items: [
                { label: '蛋白质', value: '1.2g/100g' },
                { label: '脂肪', value: '0.5g/100g' },
                { label: '碳水化合物', value: '15.3g/100g' },
                { label: '维生素C', value: '58mg/100g' }
            ]
        },
        '农药残留': {
            title: '农药残留检测',
            icon: 'fa-leaf',
            items: qualityReport.items
                .filter(item => item.name.includes('农药'))
                .map(item => ({
                    label: item.name,
                    value: item.result,
                    pass: item.status === '合格'
                }))
        },
        '重金属': {
            title: '重金属检测',
            icon: 'fa-atom',
            items: qualityReport.items
                .filter(item => item.name.includes('重金属'))
                .map(item => ({
                    label: item.name,
                    value: item.result,
                    pass: item.status === '合格'
                }))
        },
        '微生物': {
            title: '微生物检测',
            icon: 'fa-virus',
            items: qualityReport.items
                .filter(item => item.name.includes('菌'))
                .map(item => ({
                    label: item.name,
                    value: item.result,
                    pass: item.status === '合格'
                }))
        }
    };
    
    // 过滤出有数据的分组
    const reports = Object.values(reportGroups).filter(group => group.items.length > 0);
    
    const html = reports.map(report => `
        <div class="report-card">
            <div class="report-title">
                <i class="fas ${report.icon}"></i>
                ${report.title}
            </div>
            <div class="report-items">
                ${report.items.map(item => `
                    <div class="report-item">
                        <span class="item-label">${item.label}</span>
                        <span class="item-value ${item.pass ? 'pass' : ''}">${item.value}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
    
    // 渲染报告轮播图
    renderReportCarousel();
}

// ==================== 渲染报告轮播图 ====================
let currentReportSlide = 0;
let reportImages = [];

function renderReportCarousel() {
    const track = document.getElementById('reportCarouselTrack');
    const indicators = document.getElementById('reportIndicators');
    
    // 使用溯源数据中的真实报告图片
    reportImages = traceData.qualityReport.images.map((imgUrl, index) => ({
        src: imgUrl,
        alt: `检测报告${index + 1}`
    }));
    
    // 渲染轮播项
    const slidesHtml = reportImages.map(img => `
        <div class="report-carousel-slide">
            <img src="${img.src}" alt="${img.alt}" onerror="this.src='img/placeholder.jpg'">
        </div>
    `).join('');
    track.innerHTML = slidesHtml;
    
    // 渲染指示器
    const indicatorsHtml = reportImages.map((_, index) => `
        <div class="indicator-dot ${index === 0 ? 'active' : ''}" onclick="goToReportSlide(${index})"></div>
    `).join('');
    indicators.innerHTML = indicatorsHtml;
}

function prevReportSlide() {
    currentReportSlide = (currentReportSlide - 1 + reportImages.length) % reportImages.length;
    updateReportCarousel();
}

function nextReportSlide() {
    currentReportSlide = (currentReportSlide + 1) % reportImages.length;
    updateReportCarousel();
}

function goToReportSlide(index) {
    currentReportSlide = index;
    updateReportCarousel();
}

function updateReportCarousel() {
    const track = document.getElementById('reportCarouselTrack');
    const indicators = document.querySelectorAll('#reportIndicators .indicator-dot');
    
    track.style.transform = `translateX(-${currentReportSlide * 100}%)`;
    
    indicators.forEach((dot, index) => {
        if (index === currentReportSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// ==================== 查看PDF报告 ====================
function viewReportPDF() {
    // 使用溯源数据中的PDF链接
    const pdfUrl = traceData.qualityReport.pdfUrl;
    window.open(pdfUrl, '_blank');
}

// ==================== 渲染产地信息 ====================
function renderOriginInfo() {
    // 初始化高德地图
    initAmapMap();
    
    // 渲染产地混合轮播
    renderOriginCarousel();
}

// ==================== 初始化高德地图 ====================
function initAmapMap() {
    // 检查 AMap 是否加载
    if (typeof AMap === 'undefined') {
        console.warn('高德地图 API 未加载，显示占位信息');
        showMapPlaceholder();
        return;
    }
    
    // 创建地图实例
    const map = new AMap.Map('amapContainer', {
        zoom: 12,
        center: [109.5, 18.233333], // 海南三亚坐标
        viewMode: '2D'
    });
    
    // 添加标记点
    const marker = new AMap.Marker({
        position: [109.5, 18.233333],
        title: productData.specs?.origin || '海南省三亚市',
        map: map
    });
    
    // 添加信息窗
    const infoWindow = new AMap.InfoWindow({
        content: `
            <div style="padding: 10px;">
                <h4 style="margin: 0 0 8px 0; color: #2e7d32;">${productData.productName}</h4>
                <p style="margin: 0; color: #666; font-size: 13px;">
                    <i class="fas fa-map-marker-alt"></i> ${productData.specs?.origin || '海南省三亚市'}<br/>
                    <i class="fas fa-leaf"></i> ${productData.merchant?.name || '绿动直供'}
                </p>
            </div>
        `
    });
    
    marker.on('click', function() {
        infoWindow.open(map, marker.getPosition());
    });
    
    // 默认显示信息窗
    setTimeout(() => {
        infoWindow.open(map, marker.getPosition());
    }, 500);
}

function showMapPlaceholder() {
    const container = document.getElementById('amapContainer');
    container.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #7cb342;">
            <i class="fas fa-map-marked-alt" style="font-size: 48px; color: #66bb6a; margin-bottom: 15px;"></i>
            <p style="font-size: 16px; color: #2e7d32; margin: 0;">产地：${productData.specs?.origin || '海南省三亚市'}</p>
            <p style="font-size: 13px; color: #7cb342; margin: 5px 0 0 0;">经纬度: 18°14'N, 109°30'E</p>
            <p style="font-size: 13px; color: #558b2f; margin-top: 10px; text-align: center;">热带季风气候，日照充足<br/>土壤肥沃，适合水果生长</p>
        </div>
    `;
}

// ==================== 渲染产地混合轮播 ====================
let currentOriginSlide = 0;
let originMedia = [];

function renderOriginCarousel() {
    const track = document.getElementById('originCarouselTrack');
    const indicators = document.getElementById('originIndicators');
    
    // 使用溯源数据中的混合媒体列表：图片 + 视频
    originMedia = traceData.originInfo.media.map(media => ({
        type: media.type,
        src: media.url, // JSON中是url，代码中使用src
        alt: media.alt || '产地媒体',
        poster: media.poster || 'img/placeholder.jpg'
    }));
    
    // 渲染混合媒体项
    const slidesHtml = originMedia.map(media => {
        if (media.type === 'video') {
            return `
                <div class="origin-carousel-slide">
                    <video controls poster="${media.poster}" onerror="this.poster='img/placeholder.jpg'">
                        <source src="${media.src}" type="video/mp4">
                        您的浏览器不支持视频播放
                    </video>
                </div>
            `;
        } else {
            return `
                <div class="origin-carousel-slide">
                    <img src="${media.src}" alt="${media.alt}" onerror="this.src='img/placeholder.jpg'">
                </div>
            `;
        }
    }).join('');
    track.innerHTML = slidesHtml;
    
    // 渲染指示器
    const indicatorsHtml = originMedia.map((_, index) => `
        <div class="indicator-dot ${index === 0 ? 'active' : ''}" onclick="goToOriginSlide(${index})"></div>
    `).join('');
    indicators.innerHTML = indicatorsHtml;
}

function prevOriginSlide() {
    currentOriginSlide = (currentOriginSlide - 1 + originMedia.length) % originMedia.length;
    updateOriginCarousel();
}

function nextOriginSlide() {
    currentOriginSlide = (currentOriginSlide + 1) % originMedia.length;
    updateOriginCarousel();
}

function goToOriginSlide(index) {
    currentOriginSlide = index;
    updateOriginCarousel();
}

function updateOriginCarousel() {
    const track = document.getElementById('originCarouselTrack');
    const indicators = document.querySelectorAll('#originIndicators .indicator-dot');
    const videos = track.querySelectorAll('video');
    
    // 暂停所有视频
    videos.forEach(video => video.pause());
    
    track.style.transform = `translateX(-${currentOriginSlide * 100}%)`;
    
    indicators.forEach((dot, index) => {
        if (index === currentOriginSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// ==================== 渲染加工信息 ====================
let currentProcessingSlide = 0;
let processingImages = [];

function renderProcessingInfo() {
    renderProcessingCarousel();
}

function renderProcessingCarousel() {
    const track = document.getElementById('processingCarouselTrack');
    const indicators = document.getElementById('processingIndicators');
    
    // 使用溯源数据中的加工企业资质、环境、车间图片
    processingImages = traceData.processingInfo.images.map(img => ({
        src: img.url, // JSON中是url，代码中使用src
        alt: img.alt || '加工图片'
    }));
    
    // 渲染轮播项
    const slidesHtml = processingImages.map(img => `
        <div class="origin-carousel-slide">
            <img src="${img.src}" alt="${img.alt}" onerror="this.src='img/placeholder.jpg'">
        </div>
    `).join('');
    track.innerHTML = slidesHtml;
    
    // 渲染指示器
    const indicatorsHtml = processingImages.map((_, index) => `
        <div class="indicator-dot ${index === 0 ? 'active' : ''}" onclick="goToProcessingSlide(${index})"></div>
    `).join('');
    indicators.innerHTML = indicatorsHtml;
}

function prevProcessingSlide() {
    currentProcessingSlide = (currentProcessingSlide - 1 + processingImages.length) % processingImages.length;
    updateProcessingCarousel();
}

function nextProcessingSlide() {
    currentProcessingSlide = (currentProcessingSlide + 1) % processingImages.length;
    updateProcessingCarousel();
}

function goToProcessingSlide(index) {
    currentProcessingSlide = index;
    updateProcessingCarousel();
}

function updateProcessingCarousel() {
    const track = document.getElementById('processingCarouselTrack');
    const indicators = document.querySelectorAll('#processingIndicators .indicator-dot');
    
    track.style.transform = `translateX(-${currentProcessingSlide * 100}%)`;
    
    indicators.forEach((dot, index) => {
        if (index === currentProcessingSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// ==================== 渲染生产过程时间线 ====================
function renderProductionTimeline() {
    const container = document.getElementById('productionTimeline');
    
    // 使用溯源数据中的生产过程时间线
    const timeline = traceData.productionProcess;
    
    const html = timeline.map(item => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-date">${item.date}</div>
                <div class="timeline-desc">${item.description || item.desc}</div>
                <div class="timeline-images">
                    ${item.images.map(img => `
                        <img src="${img}" alt="${item.title}" onerror="this.src='img/placeholder.jpg'">
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
}

// ==================== 渲染加工运输链 ====================
function renderLogisticsChain() {
    const container = document.getElementById('logisticsFlow');
    
    // 使用溯源数据中的物流链数据
    const steps = traceData.logisticsChain.map(step => ({
        icon: `fa-${step.icon}`, // JSON中只有icon名，需要添加fa-前缀
        title: step.step,
        desc: step.description || step.desc,
        image: step.image
    }));
    
    const html = steps.map(step => `
        <div class="chain-step">
            <div class="step-icon">
                <i class="fas ${step.icon}"></i>
            </div>
            <div class="step-title">${step.title}</div>
            <div class="step-desc">${step.desc}</div>
            <div class="step-image">
                <img src="${step.image}" alt="${step.title}" onerror="this.src='img/placeholder.jpg'">
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
}

// ==================== 更新面包屑 ====================
function updateBreadcrumb() {
    const categoryLink = document.getElementById('categoryLink');
    const productLink = document.getElementById('productLink');
    
    if (categoryLink && productData.category) {
        categoryLink.textContent = productData.category;
    }
    
    if (productLink && productData.productName) {
        productLink.textContent = productData.productName;
        productLink.href = `product-detail.html?productId=${currentProduct}`;
    }
}

// ==================== 窗口调整时重绘图表 ====================
window.addEventListener('resize', function() {
    if (priceChart) {
        priceChart.resize();
    }
});

// ==================== 侧边栏导航功能 ====================
function initSidebarNav() {
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    const sections = document.querySelectorAll('.trace-section');
    
    // 点击导航项滚动到对应区域
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetId = this.dataset.target;
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // 滚动到目标区域，留出一些上边距
                const offsetTop = targetSection.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // 更新激活状态
                updateActiveNav(this);
            }
        });
    });
    
    // 监听滚动事件，自动高亮当前区域
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateActiveNavOnScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
}

function updateActiveNav(activeItem) {
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => item.classList.remove('active'));
    activeItem.classList.add('active');
}

function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('.trace-section');
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    const scrollPos = window.scrollY + 150;
    
    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
            sidebarItems.forEach(item => item.classList.remove('active'));
            const targetItem = document.querySelector(`[data-target="${section.id}"]`);
            if (targetItem) {
                targetItem.classList.add('active');
            }
        }
    });
}
