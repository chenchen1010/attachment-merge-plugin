# 附件字段合并插件 | Attachment Field Merger

一键批量合并多个附件字段到一个字段，突破单个字段捷径 5 张图片限制，支持智能去重和秒级批量处理。

Merge multiple attachment fields into one with smart deduplication and batch processing. Break through the 5-image limit per field shortcut.

---

## 功能特性 | Features

- **突破限制** - 配合字段捷径实现无限量图片采集
  - Break through limits - Unlimited image collection with field shortcuts

- **智能去重** - 基于 Token 的精准去重算法
  - Smart deduplication - Token-based precise deduplication

- **极速处理** - 批量操作支持千条记录秒级完成
  - Ultra-fast - Process thousands of records in seconds

- **灵活模式** - 覆盖/追加双模式
  - Flexible modes - Overwrite or append modes

- **简单易用** - 3 步完成合并操作
  - Easy to use - Complete in 3 steps

---

## 在线使用 | Online Demo

直接在飞书多维表格中安装使用:

```
https://YOUR_USERNAME.github.io/attachment-merge-plugin/
```

> 注意: 将 `YOUR_USERNAME` 替换为实际的 GitHub 用户名

---

## 使用教程 | How to Use

### 步骤 1: 安装插件

1. 打开飞书多维表格
2. 点击右上角 **"+"** → **"添加边栏插件"**
3. 选择 **"开发者模式"**
4. 输入插件 URL
5. 点击确认

### 步骤 2: 配置合并选项

1. 选择 2-4 个源附件字段
2. 选择目标附件字段
3. 选择处理范围（选中记录/当前视图/整个表）
4. 选择写入模式（覆盖/追加）
5. 选择是否去重

### 步骤 3: 执行合并

点击 **"开始合并"** 按钮，等待处理完成。

---

## 典型应用场景 | Use Cases

### 场景一: 突破图片采集限制

电商运营需要采集商品详情图 10 张+，但单个字段捷径限制只能转 5 张。

**解决方案**:
1. 使用 3 个「链接转图片」字段捷径分别采集（每个 5 张）
2. 使用本插件一键合并到目标字段
3. 实现 15+ 张图片无限量采集

### 场景二: 项目文档整合

将「初稿附件」+「修订附件」+「最终交付物」一键合并归档。

### 场景三: 素材库去重

运营表中「产品图」+「营销图」智能去重合并。

---

## 核心优势 | Advantages

| 功能 | 说明 |
|------|------|
| **突破限制** | 配合字段捷径实现无限量图片采集 |
| **智能去重** | Token 级别精准去重，比文件名更准确 |
| **极速处理** | 批量操作，千条记录秒级完成 |
| **灵活模式** | 覆盖/追加双模式，满足不同需求 |
| **简单易用** | 3 步搞定，无需复杂配置 |

---

## 技术栈 | Tech Stack

- React 18.2
- TypeScript 4.7+
- Vite 3.0
- Semi Design UI
- Lark Base SDK 0.5+
- i18next (国际化)

---

## 本地开发 | Local Development

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 部署到 GitHub Pages

```bash
npm run deploy
```

详细部署说明请查看 [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 版本规划 | Roadmap

### v1.0（当前版本）
- [x] 基础合并功能
- [x] Token 去重
- [x] 批量处理
- [x] 覆盖/追加模式
- [x] 多语言支持（中文、英文、日文）

### v1.1（计划中）
- [ ] 字段映射规则保存
- [ ] 定时自动合并
- [ ] 合并历史记录
- [ ] 更多去重选项（文件名、大小）

### v2.0（规划中）
- [ ] 支持更多字段类型合并
- [ ] 高级筛选条件
- [ ] 数据导入导出

---

## 许可证 | License

ISC

---

## 联系我们 | Contact

- 用户反馈群: https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=c9fg3e32-5b83-4b23-8ea9-4866b2bd9854
- 问题反馈: GitHub Issues
- 邮箱: zhongqi@qwjxqn.xyz

---

**祝使用愉快！| Enjoy!**
