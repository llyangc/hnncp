// AOS动画库初始化
AOS.init({
    duration: 800,
    easing: 'ease-out',
    once: false,
    mirror: false
});

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    var navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 卡片轮播功能
(function() {
    const wrapper = document.querySelector('.services-wrapper');
    const servicesContainer = document.querySelector('.services');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const boxes = document.querySelectorAll('.box');
    
    let currentIndex = 0;
    const cardWidth = boxes[0].offsetWidth + 60; // 卡片宽度 + 间距(60px)
    const visibleCards = 2; // 一次显示2张卡片
    const totalCards = boxes.length;
    let autoPlayTimer = null;
    const autoPlayInterval = 3000; // 3秒自动切换
    
    // 鼠标拖拽变量
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    
    // 更新轮播位置
    function updateCarousel() {
        const translateX = -currentIndex * cardWidth;
        servicesContainer.style.transform = `translateX(${translateX}px)`;
    }
    
    // 下一张（支持循环）
    function next() {
        currentIndex++;
        if (currentIndex >= totalCards) {
            currentIndex = 0; // 循环回第一张
        }
        updateCarousel();
    }
    
    // 上一张（支持循环）
    function prev() {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = totalCards - 1; // 循环到最后一张
        }
        updateCarousel();
    }
    
    // 启动自动播放
    function startAutoPlay() {
        stopAutoPlay(); // 先清除旧的定时器
        autoPlayTimer = setInterval(next, autoPlayInterval);
    }
    
    // 停止自动播放
    function stopAutoPlay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
    }
    
    // 按钮点击事件
    nextBtn.addEventListener('click', function() {
        next();
        startAutoPlay(); // 重新启动自动播放
    });
    
    prevBtn.addEventListener('click', function() {
        prev();
        startAutoPlay(); // 重新启动自动播放
    });
    
    // 鼠标拖拽事件
    function touchStart(e) {
        isDragging = true;
        startPos = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        servicesContainer.style.transition = 'none';
        stopAutoPlay(); // 拖拽时停止自动播放
    }
    
    function touchMove(e) {
        if (!isDragging) return;
        const currentPosition = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        currentTranslate = prevTranslate + currentPosition - startPos;
        servicesContainer.style.transform = `translateX(${currentTranslate}px)`;
    }
    
    function touchEnd() {
        isDragging = false;
        servicesContainer.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        const movedBy = currentTranslate - prevTranslate;
        
        // 如果拖动超过100px，则切换卡片
        if (movedBy < -100) {
            next();
        } else if (movedBy > 100) {
            prev();
        } else {
            updateCarousel();
        }
        
        prevTranslate = -currentIndex * cardWidth;
        currentTranslate = prevTranslate;
        startAutoPlay(); // 拖拽结束后恢复自动播放
    }
    
    // 添加拖拽监听
    wrapper.addEventListener('mousedown', touchStart);
    wrapper.addEventListener('mousemove', touchMove);
    wrapper.addEventListener('mouseup', touchEnd);
    wrapper.addEventListener('mouseleave', touchEnd);
    
    wrapper.addEventListener('touchstart', touchStart);
    wrapper.addEventListener('touchmove', touchMove);
    wrapper.addEventListener('touchend', touchEnd);
    
    // 鼠标悬停时暂停自动播放
    wrapper.addEventListener('mouseenter', stopAutoPlay);
    wrapper.addEventListener('mouseleave', startAutoPlay);
    
    // 防止图片拖拽
    boxes.forEach(box => {
        const img = box.querySelector('img');
        img.addEventListener('dragstart', (e) => e.preventDefault());
        
        // 卡片点击跳转
        box.addEventListener('click', function(e) {
            const url = this.getAttribute('data-url');
            if (url) {
                window.location.href = url;
            }
        });
    });
    
    // 启动自动播放
    startAutoPlay();
})();

// 移动端菜单交互
(function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    // 菜单切换
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
    
    // 点击菜单外部关闭菜单
    document.addEventListener('click', function(e) {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    });
    
    // 点击菜单链接后关闭菜单
    const navLinks = document.querySelectorAll('#navMenu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
})();
