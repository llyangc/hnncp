// 个人中心页面交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // 初始化AOS动画
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });

    // 导航栏滚动效果
    initNavbarScroll();

    // 标签页切换
    initTabSwitch();

    // 订单筛选
    initOrderFilters();

    // 其他交互功能
    initInteractions();
});

// 导航栏滚动效果
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// 标签页切换
function initTabSwitch() {
    const menuItems = document.querySelectorAll('.menu-item');
    const tabContents = document.querySelectorAll('.tab-content');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');

            // 移除所有活动状态
            menuItems.forEach(mi => mi.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));

            // 添加当前活动状态
            this.classList.add('active');
            const targetTab = document.getElementById(tabName + '-tab');
            if (targetTab) {
                targetTab.classList.add('active');
            }

            // 滚动到顶部
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
}

// 订单筛选
function initOrderFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有活动状态
            filterBtns.forEach(fb => fb.classList.remove('active'));
            
            // 添加当前活动状态
            this.classList.add('active');
            
            const status = this.getAttribute('data-status');
            filterOrders(status);
        });
    });
}

// 筛选订单
function filterOrders(status) {
    const orderCards = document.querySelectorAll('.order-card');
    
    orderCards.forEach(card => {
        if (status === 'all') {
            card.style.display = 'block';
        } else {
            const orderStatus = card.querySelector('.order-status');
            if (orderStatus) {
                const statusClass = orderStatus.classList;
                if (statusClass.contains(status)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        }
    });
}

// 其他交互功能
function initInteractions() {
    // 头像编辑按钮
    const avatarEditBtn = document.querySelector('.avatar-edit-btn');
    if (avatarEditBtn) {
        avatarEditBtn.addEventListener('click', function() {
            alert('上传头像功能开发中...');
        });
    }

    // 新增地址按钮
    const addAddressBtn = document.querySelector('.add-address-btn');
    if (addAddressBtn) {
        addAddressBtn.addEventListener('click', function() {
            alert('新增地址功能开发中...');
        });
    }

    // 地址操作按钮
    const addrBtns = document.querySelectorAll('.addr-btn');
    addrBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const text = this.textContent.trim();
            
            if (text.includes('编辑')) {
                alert('编辑地址功能开发中...');
            } else if (text.includes('删除')) {
                if (confirm('确定要删除这个地址吗？')) {
                    this.closest('.address-card').remove();
                }
            } else if (text.includes('设为默认')) {
                // 移除其他默认标签
                document.querySelectorAll('.address-card').forEach(card => {
                    card.classList.remove('default');
                    const tag = card.querySelector('.address-tag');
                    if (tag) tag.remove();
                });
                
                // 设置当前为默认
                const card = this.closest('.address-card');
                card.classList.add('default');
                const tag = document.createElement('div');
                tag.className = 'address-tag';
                tag.textContent = '默认';
                card.appendChild(tag);
                
                // 更新按钮
                this.innerHTML = '<i class="fas fa-edit"></i> 编辑';
            }
        });
    });

    // 订单操作按钮
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const text = this.textContent.trim();
            
            if (text.includes('查看物流')) {
                alert('查看物流功能开发中...');
            } else if (text.includes('再次购买')) {
                alert('已添加到购物车！');
            } else if (text.includes('评价晒单')) {
                alert('评价功能开发中...');
            }
        });
    });

    // 收藏操作按钮
    const favBtns = document.querySelectorAll('.fav-btn');
    favBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('remove')) {
                if (confirm('确定要取消收藏吗？')) {
                    this.closest('.favorite-card').remove();
                }
            } else if (this.classList.contains('cart')) {
                alert('已添加到购物车！');
            }
        });
    });

    // 膳食收藏操作按钮 - 使用事件委托处理动态加载的内容
    
    // 初始化时加载膳食搭配收藏
    loadDietPairingFavorites();
    
    // 为膳食收藏区域添加事件委托
    const mealFavoritesTab = document.getElementById('meal-favorites-tab');
    if (mealFavoritesTab) {
        mealFavoritesTab.addEventListener('click', function(e) {
            // 处理膳食搭配收藏的删除按钮
            if (e.target.closest('.meal-fav-btn')) {
                const btn = e.target.closest('.meal-fav-btn');
                
                if (btn.classList.contains('remove')) {
                    if (confirm('确定要取消收藏这个膳食搭配吗？')) {
                        // 从localStorage中移除
                        const card = btn.closest('.meal-favorite-card');
                        const pairingName = card.querySelector('.meal-favorite-name').textContent;
                        
                        let favorites = JSON.parse(localStorage.getItem('dietPairingFavorites') || '[]');
                        favorites = favorites.filter(item => item.name !== pairingName);
                        localStorage.setItem('dietPairingFavorites', JSON.stringify(favorites));
                        
                        // 移除DOM元素
                        card.remove();

                        // 检查是否还有收藏
                        const remainingCards = document.querySelectorAll('.meal-favorite-card');
                        if (remainingCards.length === 0) {
                            const grid = document.querySelector('.meal-favorites-grid');
                            if (grid) {
                                grid.innerHTML = '<div style="text-align: center; padding: 60px 20px; color: #999;"><i class="fas fa-heart" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.3;"></i><p style="font-size: 1.1rem;">暂无收藏的膳食搭配</p><p style="margin-top: 10px;">去<a href="product-detail.html?id=p005" style="color: #64B5F6;">商品详情页</a>收藏搭配吧</p></div>';
                            }
                        }
                    }
                } else if (btn.classList.contains('add-cart')) {
                    alert('已添加到购物车！');
                }
            }
        });
    }
    
    // 加载膳食搭配收藏
    function loadDietPairingFavorites() {
        const favorites = JSON.parse(localStorage.getItem('dietPairingFavorites') || '[]');
        const mealFavoritesContainer = document.querySelector('#meal-favorites-tab .meal-favorites-grid');
        
        if (mealFavoritesContainer && favorites.length > 0) {
            // 清空当前内容
            mealFavoritesContainer.innerHTML = '';
            
            // 渲染收藏的搭配
            favorites.forEach(fav => {
                const cardHTML = `
                    <div class="meal-favorite-card">
                        <img src="${fav.image}" alt="${fav.name}" class="meal-favorite-img">
                        <div class="meal-favorite-info">
                            <h4 class="meal-favorite-name">${fav.name}</h4>
                            <p class="meal-favorite-desc">主料: ${fav.mainIngredient} · 营养丰富</p>
                            <div class="meal-favorite-tags">
                                <span class="meal-tag"><i class="fas fa-apple-alt"></i> 营养搭配</span>
                                <span class="meal-tag"><i class="fas fa-heart"></i> 已收藏</span>
                            </div>
                            <div class="meal-favorite-nutrition">
                                <div class="nutrition-item">
                                    <span class="nutrition-label">收藏时间</span>
                                    <span class="nutrition-value">${new Date(fav.dateAdded).toLocaleDateString()}</span>
                                </div>
                                <div class="nutrition-item">
                                    <span class="nutrition-label">来源</span>
                                    <span class="nutrition-value">商品详情页</span>
                                </div>
                            </div>
                            <div class="meal-favorite-footer">
                                <div class="meal-favorite-price">
                                    <span class="price-label">搭配方案</span>
                                    <span class="price-unit">膳食搭配</span>
                                </div>
                                <div class="meal-favorite-actions">
                                    <button class="meal-fav-btn remove"><i class="fas fa-trash"></i></button>
                                    <button class="meal-fav-btn add-cart"><i class="fas fa-shopping-cart"></i> 加入购物车</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                mealFavoritesContainer.innerHTML += cardHTML;
            });
        } else if (mealFavoritesContainer && favorites.length === 0) {
            mealFavoritesContainer.innerHTML = '<div style="text-align: center; padding: 60px 20px; color: #999;"><i class="fas fa-heart" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.3;"></i><p style="font-size: 1.1rem;">暂无收藏的膳食搭配</p><p style="margin-top: 10px;">去<a href="product-detail.html?id=p005" style="color: #64B5F6;">商品详情页</a>收藏搭配吧</p></div>';
        }
    }

    // 表单保存按钮
    const formBtns = document.querySelectorAll('.form-btn');
    formBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.classList.contains('primary')) {
                alert('保存成功！');
            }
        });
    });

    // 输入框修改按钮
    const inputBtns = document.querySelectorAll('.input-btn');
    inputBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input && input.hasAttribute('readonly')) {
                alert('修改功能开发中...');
            }
        });
    });

    // 安全中心按钮
    const securityBtns = document.querySelectorAll('.security-btn');
    securityBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const text = this.textContent.trim();
            
            if (text === '修改') {
                alert('修改功能开发中...');
            } else if (text === '查看') {
                alert('查看登录记录功能开发中...');
            }
        });
    });

    // 快速查看按钮
    const quickViewBtns = document.querySelectorAll('.quick-view');
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('快速查看功能开发中...');
        });
    });
}

// 加载用户数据（从JSON文件）
async function loadUserData() {
    try {
        const response = await fetch('data/users/user-u001.json');
        const userData = await response.json();
        
        // 更新页面数据
        updateUserInfo(userData);
        
        // 加载订单数据
        loadOrderData();
    } catch (error) {
        console.error('加载用户数据失败:', error);
    }
}

// 更新用户信息
function updateUserInfo(userData) {
    // 更新用户名
    const userName = document.querySelector('.user-name');
    if (userName) userName.textContent = userData.userName;
    
    // 更新昵称
    const userNickname = document.querySelector('.user-nickname');
    if (userNickname) userNickname.textContent = userData.nickname;
    
    // 更新积分
    const pointsValue = document.querySelector('.stat-value:not(.gold)');
    if (pointsValue) pointsValue.textContent = userData.points.toLocaleString();
    
    // 更新会员等级
    const vipLevel = document.querySelector('.stat-value.gold');
    if (vipLevel) {
        const levelMap = {
            'gold': '黄金会员',
            'silver': '白银会员',
            'bronze': '青铜会员'
        };
        vipLevel.textContent = levelMap[userData.vipLevel] || '普通会员';
    }
}

// 加载订单数据
async function loadOrderData() {
    try {
        const response = await fetch('data/orders/user-orders-u001.json');
        const orderData = await response.json();
        
        // 这里可以动态渲染订单列表
        console.log('订单数据:', orderData);
    } catch (error) {
        console.error('加载订单数据失败:', error);
    }
}

// 页面加载完成后加载数据
window.addEventListener('load', function() {
    loadUserData();
});