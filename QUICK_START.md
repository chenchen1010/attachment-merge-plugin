# 快速开始 - 5 分钟部署到 GitHub Pages

## 第一步：创建 GitHub 仓库（1 分钟）

1. 访问 https://github.com/new
2. 填写信息:
   - Repository name: `attachment-merge-plugin`
   - Description: `飞书多维表格附件字段合并插件`
   - 选择 **Public**（公开）
   - **不要**勾选 "Add a README file"
3. 点击 **Create repository**

---

## 第二步：推送代码到 GitHub（1 分钟）

复制 GitHub 页面显示的命令，或在项目目录执行:

```bash
# 将 YOUR_USERNAME 替换为你的 GitHub 用户名
git remote add origin https://github.com/YOUR_USERNAME/attachment-merge-plugin.git
git push -u origin main
```

**示例**（假设用户名是 `burning`）:
```bash
git remote add origin https://github.com/burning/attachment-merge-plugin.git
git push -u origin main
```

---

## 第三步：部署到 GitHub Pages（2 分钟）

在项目目录执行:

```bash
npm run deploy
```

这个命令会:
1. 构建生产版本
2. 推送到 `gh-pages` 分支
3. 自动触发 GitHub Pages 部署

---

## 第四步：启用 GitHub Pages（1 分钟）

1. 访问仓库设置页面:
   ```
   https://github.com/YOUR_USERNAME/attachment-merge-plugin/settings/pages
   ```

2. 配置:
   - **Source**: Deploy from a branch
   - **Branch**: `gh-pages` + `/ (root)`
   - 点击 **Save**

3. 等待 1-2 分钟，刷新页面查看部署状态

---

## 第五步：获取插件 URL

部署成功后，你的插件访问地址为:

```
https://YOUR_USERNAME.github.io/attachment-merge-plugin/
```

**示例**（假设用户名是 `burning`）:
```
https://burning.github.io/attachment-merge-plugin/
```

---

## 第六步：在飞书中安装插件

1. 打开飞书多维表格
2. 点击右上角 **"+"** → **"添加边栏插件"**
3. 选择 **"开发者模式"**
4. 输入插件 URL（上一步获取的地址）
5. 点击确认

完成！现在你可以把这个 URL 分享给其他人使用了。

---

## 🎉 恭喜完成部署！

### 分享给别人使用

直接把插件 URL 发给他们:
```
https://YOUR_USERNAME.github.io/attachment-merge-plugin/
```

他们只需要在飞书多维表格中按照第六步操作即可使用。

---

## 📝 常见问题

**Q: 部署后打开 URL 显示 404？**

A: 等待 1-2 分钟让 GitHub Pages 完成部署，然后刷新页面。

**Q: 如何更新插件？**

A: 修改代码后执行:
```bash
git add .
git commit -m "更新说明"
git push
npm run deploy
```

**Q: 可以给多个飞书表格使用吗？**

A: 可以！每个表格都可以独立安装这个插件，共享同一个 URL。

---

## 🚀 下一步

- ✅ 分享 URL 给团队成员
- ✅ 收集使用反馈
- ✅ 准备提交到飞书官方市场（参考发布资料）

需要帮助？加入反馈群: https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=c9fg3e32-5b83-4b23-8ea9-4866b2bd9854
