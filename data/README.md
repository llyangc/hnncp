# 数据文件说明文档

## 📁 目录结构

```
data/
├── categories/              # 商品分类数据
│   └── categories.json      # 8大分类信息
├── merchants/               # 商家信息
│   └── merchants.json       # 商家列表（源头/代理/销售）
├── products/                # 商品数据
│   ├── all-products.json    # 全部商品（50+）
│   ├── tropical-fruits.json # 热带水果分类
│   ├── vegetables.json      # 蔬菜分类
│   └── flash-sales.json     # 限时秒杀商品
├── prices/                  # 价格数据
│   └── product-prices.json  # 商品价格走势数据
├── dietary-plans/           # 膳食方案
│   └── meal-plans.json      # 4种膳食套餐
├── traceability/            # 溯源数据
│   └── trace-p001.json      # 产品溯源完整链路
├── reviews/                 # 用户评价
│   └── reviews-p001.json    # 商品评价数据
├── orders/                  # 订单数据
│   └── user-orders-u001.json # 用户订单记录
├── users/                   # 用户数据
│   └── user-u001.json       # 用户个人信息
└── search/                  # 搜索配置
    └── search-config.json   # 热搜词、搜索推荐
```

---

## 📊 数据文件详解

### 1. 商品分类 (categories.json)

**包含分类：**
- 热带水果 (cat001) - 156个产品
- 新鲜蔬菜 (cat002) - 89个产品
- 有机粮油 (cat003) - 45个产品
- 海鲜水产 (cat004) - 67个产品
- 禽蛋肉类 (cat005) - 52个产品
- 膳食套餐 (cat006) - 28个产品
- 营养调理 (cat007) - 34个产品
- 礼品礼盒 (cat008) - 21个产品

**数据结构：**
```json
{
  "id": "cat001",
  "name": "热带水果",
  "slug": "tropical-fruits",
  "icon": "lemon",
  "description": "新鲜热带水果直供",
  "productCount": 156,
  "image": "img/category-tropical.jpg"
}
```

---

### 2. 商家信息 (merchants.json)

**商家类型：**
- **源头商家 (origin)**: 产地直供
- **代理商家 (agent)**: 代理销售
- **销售商家 (seller)**: 零售商家

**数据结构：**
```json
{
  "id": "m001",
  "name": "海南三亚热带水果种植基地",
  "type": "origin",
  "rating": 4.9,
  "sales": 12580,
  "location": "海南省三亚市",
  "description": "20年种植经验，1000亩自有果园",
  "certification": ["有机认证", "绿色食品"]
}
```

---

### 3. 商品数据 (all-products.json)

**包含10个完整商品：**
- p001: 海南贵妃芒果
- p002: 海南新鲜椰青
- p003: 红心火龙果
- p004: 海南红心木瓜
- p005: 新鲜西红柿
- p006: 有机黄瓜
- p007: 海南金钻凤梨
- p008: 泰国金枕榴莲
- p009: 广西香蕉
- p010: 海南妃子笑荔枝

**数据字段：**
- 基础信息：id, name, category, description
- 价格信息：price, originalPrice
- 图片资源：image, images[]
- 营养标签：nutrition[]
- 商家信息：merchantId, sourceType
- 库存销量：stock, sales, rating, reviewCount
- 规格选项：weight[], packageType[]

---

### 4. 价格数据 (product-prices.json)

**包含价格走势：**
- 近半月价格（15天数据）
- 近三月价格（14周数据）
- 商品详细信息
- 膳食搭配建议（水果类）
- 烹饪搭配建议（蔬菜类）

**水果类搭配示例：**
```json
"suggestions": [
  {
    "title": "早餐搭配",
    "description": "芒果 + 燕麦片 + 牛奶",
    "image": "img/fruit-mixed.jpg"
  }
]
```

**蔬菜类搭配示例：**
```json
"pairings": [
  {
    "name": "西红柿炒鸡蛋",
    "ingredients": [...],
    "steps": [...],
    "benefits": [...]
  }
]
```

---

### 5. 膳食方案 (meal-plans.json)

**4种套餐：**
- mp001: 家庭营养套餐 (¥398/周)
- mp002: 健身减脂套餐 (¥158/周)
- mp003: 老年营养套餐 (¥188/周)
- mp004: 儿童成长套餐 (¥168/周)

**包含信息：**
- 适用人群
- 套餐内容
- 营养成分
- 销量评分

---

### 6. 产品溯源 (trace-p001.json)

**溯源完整链路：**

#### 6.1 产品简介
- 基本信息、规格参数、产品描述

#### 6.2 检测报告
- 报告编号、检测机构
- 检测项目：农药残留、重金属、微生物
- 检测结果：合格/不合格
- 报告图片（4张）+ PDF

#### 6.3 产地信息
- 地理位置（含经纬度）
- 气候环境
- 土壤条件
- 媒体展示（图片+视频）

#### 6.4 加工信息
- 加工厂位置
- 加工步骤：验收→清洗→包装
- 车间图片（6张）：执照、许可证、车间、设备

#### 6.5 生产过程
- 4个阶段：种植→生长→成熟→采摘
- 每个阶段含3张图片

#### 6.6 运输链
- 5个环节：采摘→分拣→包装→冷链→配送
- 每个环节含图片

---

### 7. 用户评价 (reviews-p001.json)

**评价统计：**
- 平均评分：4.9
- 总评价数：2258
- 好评率：93%
- 评分分布：5星/4星/3星/2星/1星

**评价标签：**
- 服务可以 (380)
- 口感很好 (680)
- 香味超浓 (450)
- 等...

**评价详情：**
- 用户信息、评分、时间
- 评价内容、图片
- 商家回复

---

### 8. 订单数据 (user-orders-u001.json)

**订单状态：**
- pending: 待支付
- paid: 已支付
- shipped: 已发货
- delivered: 已送达
- completed: 已完成
- cancelled: 已取消

**包含信息：**
- 订单基本信息
- 商品明细
- 配送地址
- 物流跟踪
- 评价记录

---

### 9. 用户信息 (user-u001.json)

**包含模块：**
- 基本信息：姓名、头像、联系方式
- 会员等级：gold（金牌会员）
- 积分：12580
- 收货地址：2个（家/公司）
- 收藏商品：3个
- 购物车：1个商品
- 偏好设置：饮食类型、过敏源
- 统计数据：订单数、消费金额、评价数

---

### 10. 搜索配置 (search-config.json)

**热门搜索词：**
- 海南芒果 (15800)
- 椰子 (12500)
- 火龙果 (9800)
- 膳食套餐 (8600)
- ...

**搜索推荐：**
- 8个推荐关键词

**分类搜索：**
- 每个分类的热门关键词

---

## 🎨 图片资源需求

### 产品图片
```
img/product-mango.jpg          # 海南贵妃芒果
img/product-coconut.jpg        # 椰青
img/product-dragon-fruit.jpg   # 火龙果
img/product-papaya.jpg         # 木瓜
img/product-tomato.jpg         # 西红柿
img/product-cucumber.jpg       # 黄瓜
img/product-pineapple.jpg      # 凤梨
img/product-durian.jpg         # 榴莲
img/product-banana.jpg         # 香蕉
img/product-lychee.jpg         # 荔枝
```

### 溯源图片
```
# 产地图片
img/origin-farm-{1-4}.jpg

# 加工图片
img/processing-license.jpg           # 营业执照
img/processing-certificate.jpg       # 生产许可证
img/processing-workshop-{1-4}.jpg    # 车间图片

# 生产过程
img/process-plant-{1-3}.jpg         # 种植阶段
img/process-grow-{1-3}.jpg          # 生长管理
img/process-mature-{1-3}.jpg        # 果实成熟
img/process-harvest-{1-3}.jpg       # 采摘包装

# 检测报告
img/quality-report-cover.jpg
img/quality-report-pesticide.jpg
img/quality-report-heavy-metal.jpg
img/quality-report-microbe.jpg

# 物流链
img/logistics-harvest.jpg
img/logistics-sort.jpg
img/logistics-pack.jpg
img/logistics-transport.jpg
img/logistics-delivery.jpg
```

### 膳食方案图片
```
img/diet-family.jpg        # 家庭套餐
img/diet-fitness.jpg       # 健身套餐
img/diet-senior.jpg        # 老年套餐
img/diet-kids.jpg          # 儿童套餐
```

### 其他图片
```
img/avatar-default.jpg     # 默认头像
img/banner-tropical.jpg    # 热带水果banner
img/banner-dietary.jpg     # 膳食套餐banner
img/banner-organic.jpg     # 有机蔬菜banner
```

---

## 🔧 使用说明

### 前端调用示例

#### 1. 加载商品列表
```javascript
fetch('data/products/all-products.json')
  .then(res => res.json())
  .then(data => {
    console.log(data.products);
  });
```

#### 2. 加载价格走势
```javascript
fetch('data/prices/product-prices.json')
  .then(res => res.json())
  .then(data => {
    const product = data.products['p001'];
    console.log(product.halfMonth); // 近半月价格
  });
```

#### 3. 加载溯源信息
```javascript
fetch('data/traceability/trace-p001.json')
  .then(res => res.json())
  .then(data => {
    console.log(data.traceInfo);
  });
```

---

## 📝 扩展建议

### 新增产品
1. 在 `all-products.json` 添加产品信息
2. 在对应分类JSON文件添加
3. 在 `product-prices.json` 添加价格数据
4. 创建对应的溯源文件 `trace-pXXX.json`
5. 创建对应的评价文件 `reviews-pXXX.json`

### 新增商家
在 `merchants.json` 添加商家信息

### 新增分类
在 `categories.json` 添加新分类

---

## 🌟 数据完整性

✅ **已完成：**
- 10个完整商品数据
- 8大商品分类
- 5个商家信息
- 4个膳食方案
- 完整溯源链路（p001）
- 用户订单评价系统
- 搜索配置

📌 **待扩展：**
- 更多商品数据（目标50+）
- 更多溯源数据
- 更多用户评价
- 优惠券系统
- 积分商城数据

---

## 📞 联系方式

如需添加或修改数据，请联系开发团队。

---

**最后更新时间：** 2025-12-28
**版本号：** v1.0
