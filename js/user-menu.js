// 用户菜单交互
const userIcon = document.getElementById('userIcon');
const userDropdown = document.getElementById('userDropdown');
const profileLink = document.getElementById('profileLink');
const logoutLink = document.getElementById('logoutLink');
const logoutModal = document.getElementById('logoutModal');

// 点击用户图标切换下拉菜单
userIcon.addEventListener('click', function(e) {
    e.stopPropagation();
    userDropdown.classList.toggle('show');
});

// 点击页面其他地方关闭下拉菜单
document.addEventListener('click', function(e) {
    if (!userIcon.contains(e.target) && !userDropdown.contains(e.target)) {
        userDropdown.classList.remove('show');
    }
});

// 个人中心点击
profileLink.addEventListener('click', function(e) {
    e.preventDefault();
    // 跳转到用户中心页面（这里可以替换为实际的用户中心页面URL）
    window.location.href = 'profile.html';
});

// 退出登录点击
logoutLink.addEventListener('click', function(e) {
    e.preventDefault();
    userDropdown.classList.remove('show');
    
    // 显示退出模态框
    logoutModal.classList.add('show');
    
    // 2秒后自动关闭
    setTimeout(function() {
        logoutModal.classList.remove('show');
        // 这里可以添加退出登录后的逻辑，比如跳转到登录页
        // window.location.href = 'login.html';
    }, 2000);
});

// 点击模态框背景关闭
logoutModal.addEventListener('click', function(e) {
    if (e.target === logoutModal) {
        logoutModal.classList.remove('show');
    }
});
