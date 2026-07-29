# 部署到 GitHub Pages 教程

## 步骤 1: 在 GitHub 上创建新仓库

1. 访问 GitHub: https://github.com/new
2. 创建新仓库:
   - 仓库名称: `attachment-merge-plugin`
   - 描述: `Merge multiple attachment fields in Lark Base - 飞书多维表格附件字段合并插件`
   - 公开仓库 (Public)
   - 不要初始化 README、.gitignore 或 LICENSE（我们已经有了）

## 步骤 2: 推送代码到 GitHub

在项目目录执行以下命令（替换 `YOUR_USERNAME` 为你的 GitHub 用户名）:

```bash
# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/attachment-merge-plugin.git

# 推送代码到 main 分支
git push -u origin main
```

## 步骤 3: 部署到 GitHub Pages

执行以下命令自动部署:

```bash
npm run deploy
```

这个命令会:
1. 构建生产版本 (`npm run build`)
2. 将 `dist/` 目录推送到 `gh-pages` 分支
3. 自动触发 GitHub Pages 部署

## 步骤 4: 启用 GitHub Pages

1. 访问仓库设置页面:
   `https://github.com/YOUR_USERNAME/attachment-merge-plugin/settings/pages`

2. 在 "Build and deployment" 部分:
   - **Source**: 选择 `Deploy from a branch`
   - **Branch**: 选择 `gh-pages` 分支，目录选 `/ (root)`
   - 点击 **Save**

3. 等待几分钟，GitHub 会自动部署

## 步骤 5: 获取插件 URL

部署完成后，插件访问地址为:

```
https://YOUR_USERNAME.github.io/attachment-merge-plugin/
```

## 步骤 6: 在飞书多维表格中安装插件

1. 打开飞书多维表格
2. 点击右上角的 **"+"** → **"添加边栏插件"**
3. 选择 **"开发者模式"**
4. 输入插件 URL: `https://YOUR_USERNAME.github.io/attachment-merge-plugin/`
5. 点击确认

插件安装完成！现在你可以分享这个 URL 给其他人使用。

---

## 更新插件

每次修改代码后，执行以下命令更新部署:

```bash
# 提交更改
git add .
git commit -m "更新说明"
git push

# 重新部署
npm run deploy
```

---

## 示例链接

假设你的 GitHub 用户名是 `burning`:

- 仓库地址: `https://github.com/burning/attachment-merge-plugin`
- 插件地址: `https://burning.github.io/attachment-merge-plugin/`

---

## 常见问题

### Q: 部署后插件无法加载？

A: 确保:
1. GitHub Pages 已启用
2. 使用的是 `gh-pages` 分支
3. URL 正确（注意大小写）
4. 等待 1-2 分钟让 GitHub Pages 完成部署

### Q: 如何查看部署状态？

A: 访问仓库的 **Actions** 页面查看部署进度

### Q: 可以自定义域名吗？

A: 可以！在仓库设置的 GitHub Pages 部分配置自定义域名

---

## 下一步

- 分享插件 URL 给需要使用的人
- 收集用户反馈
- 迭代改进功能
- 准备提交到飞书官方插件市场

祝使用愉快！
