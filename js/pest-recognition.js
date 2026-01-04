/**
 * 农业病虫害识别模块
 * 处理可伸缩界面、图片上传和跳转逻辑
 */

document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const pestRecognitionHeader = document.getElementById('pestRecognitionHeader');
    const pestToggleBtn = document.getElementById('pestToggleBtn');
    const pestRecognitionContent = document.getElementById('pestRecognitionContent');
    const uploadArea = document.getElementById('uploadArea');
    const pestImageInput = document.getElementById('pestImageInput');
    const uploadPreview = document.getElementById('uploadPreview');
    const previewImage = document.getElementById('previewImage');

    // 默认收缩状态
    let isExpanded = false;

    // 切换展开/收缩
    function togglePestRecognition() {
        isExpanded = !isExpanded;
        
        if (isExpanded) {
            pestRecognitionContent.classList.add('expanded');
            pestToggleBtn.classList.add('active');
        } else {
            pestRecognitionContent.classList.remove('expanded');
            pestToggleBtn.classList.remove('active');
        }
    }

    // 点击标题区域切换展开/收缩
    if (pestRecognitionHeader) {
        pestRecognitionHeader.addEventListener('click', togglePestRecognition);
    }

    // 点击上传区域触发文件选择
    if (uploadArea) {
        uploadArea.addEventListener('click', function() {
            pestImageInput.click();
        });
    }

    // 处理文件选择
    if (pestImageInput) {
        pestImageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            
            if (file) {
                // 验证文件类型
                const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
                if (!validTypes.includes(file.type)) {
                    alert('请上传 JPG 或 PNG 格式的图片！');
                    return;
                }

                // 验证文件大小（限制为5MB）
                const maxSize = 5 * 1024 * 1024; // 5MB
                if (file.size > maxSize) {
                    alert('图片大小不能超过 5MB！');
                    return;
                }

                // 读取并显示图片
                const reader = new FileReader();
                reader.onload = function(event) {
                    previewImage.src = event.target.result;
                    
                    // 隐藏上传区域，显示预览
                    uploadArea.style.display = 'none';
                    uploadPreview.style.display = 'block';
                    
                    // 模拟识别过程（2秒后跳转）
                    setTimeout(function() {
                        // 显示警告提示
                        showTestWarning();
                    }, 2000);
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // 显示测试阶段警告并跳转
    function showTestWarning() {
        // 创建自定义警告模态框
        const warningModal = document.createElement('div');
        warningModal.className = 'pest-warning-modal';
        warningModal.innerHTML = `
            <div class="pest-warning-content">
                <button class="pest-warning-close" id="closeWarningBtn">
                    <i class="fas fa-times"></i>
                </button>
                <div class="pest-warning-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h3>测试阶段提示</h3>
                <p>该接口暂未开放</p>
                <p class="pest-warning-hint">我们正在努力完善病虫害识别功能，敬请期待！</p>
                <button class="pest-warning-btn" onclick="window.location.href='pest-detail.html';">
                    了解更多病虫害信息
                </button>
            </div>
        `;
        
        // 添加样式
        const style = document.createElement('style');
        style.textContent = `
            .pest-warning-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.6);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
            }
            
            .pest-warning-content {
                position: relative;
                background: white;
                border-radius: 8px;
                padding: 40px;
                max-width: 480px;
                text-align: center;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            }
            
            .pest-warning-close {
                position: absolute;
                top: 15px;
                right: 15px;
                width: 32px;
                height: 32px;
                border: none;
                background: #f5f5f5;
                border-radius: 4px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s ease;
            }
            
            .pest-warning-close:hover {
                background: #e0e0e0;
            }
            
            .pest-warning-close i {
                font-size: 1rem;
                color: #666;
            }
            
            .pest-warning-icon {
                width: 70px;
                height: 70px;
                margin: 0 auto 20px;
                background: #ff9800;
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .pest-warning-icon i {
                font-size: 2rem;
                color: white;
            }
            
            .pest-warning-content h3 {
                font-size: 1.5rem;
                color: #333;
                margin: 0 0 12px 0;
                font-weight: 600;
                font-family: 'Microsoft YaHei', sans-serif;
            }
            
            .pest-warning-content p {
                font-size: 1rem;
                color: #666;
                margin: 8px 0;
                line-height: 1.6;
                font-family: 'Microsoft YaHei', sans-serif;
            }
            
            .pest-warning-hint {
                font-size: 0.9rem !important;
                color: #999 !important;
                margin-top: 15px !important;
            }
            
            .pest-warning-btn {
                margin-top: 25px;
                padding: 12px 30px;
                background: #64B5F6;
                color: white;
                border: none;
                border-radius: 4px;
                font-size: 1rem;
                font-weight: 500;
                cursor: pointer;
                transition: background 0.2s ease;
                font-family: 'Microsoft YaHei', sans-serif;
            }
            
            .pest-warning-btn:hover {
                background: #42A5F5;
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(warningModal);
        
        // 关闭按钮事件
        const closeBtn = document.getElementById('closeWarningBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                warningModal.remove();
                resetUploadArea();
            });
        }
        
        // 点击模态框背景关闭
        warningModal.addEventListener('click', function(e) {
            if (e.target === warningModal) {
                warningModal.remove();
                resetUploadArea();
            }
        });
    }

    // 重置上传区域
    function resetUploadArea() {
        uploadArea.style.display = 'block';
        uploadPreview.style.display = 'none';
        previewImage.src = '';
        pestImageInput.value = '';
    }

    // 初始化AOS动画（如果存在）
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
});