# 绿动直供 - 海南农产品推荐平台

## 项目介绍

绿动直供是一个专注于海南热带农产品推荐的电商平台，提供从产地直采到餐桌的全程服务，包括产品展示、膳食搭配、农产品溯源和病虫害识别等功能。

## 功能特性

- **产品直供**：精选海南热带农产品，产地直采，品质保证
- **膳食搭配**：提供科学的膳食营养搭配建议
- **产品溯源**：全程追溯农产品从田间到餐桌的每一个环节
- **病虫害识别**：智能识别农业病虫害，提供防治建议
- **社区交流**：用户共享绿色成果和健康生活经验

## 技术栈

- **前端框架**：HTML5, CSS3, JavaScript (ES6+)
- **样式库**：Bootstrap 5, Font Awesome
- **动画效果**：AOS (Animate On Scroll)
- **数据可视化**：ECharts

## 项目结构

```
hnncp/
├── css/             # 样式文件
├── data/            # 模拟数据
├── img/             # 图片资源
├── js/              # JavaScript文件
├── webfonts/        # 字体文件
├── index.html       # 首页
├── shop.html        # 商城页面
├── product-detail.html # 产品详情页
├── product-trace.html  # 产品溯源页
├── pest-detail.html    # 病虫害详情页
├── cart.html        # 购物车页面
├── profile.html     # 用户中心
├── login.html       # 登录页面
├── search.html      # 搜索页面
├── trace.html       # 溯源页面
├── features-usage-guide.html # 功能使用指南
├── .gitignore       # Git忽略配置
└── README.md        # 项目说明文档
```

## 部署说明

### GitHub Pages部署

1. 将项目推送到GitHub仓库
2. 在仓库设置中，将GitHub Pages的源设置为：
   - 分支：`main` 或 `master`
   - 目录：`/`（根目录）
3. 等待部署完成，访问 `https://your-username.github.io/your-repo-name/`

### 本地开发

直接在浏览器中打开 `index.html` 文件即可查看效果。

## 注意事项

1. 项目使用相对路径引用资源，确保在部署时保持目录结构不变
2. 数据文件存放在 `data/` 目录下，使用JSON格式
3. 图片资源存放在 `img/` 目录下，按类别分类
4. 所有外部资源均已下载到本地，确保离线访问时也能正常显示

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 贡献

欢迎提交Issue和Pull Request！

## 许可证

MIT License
