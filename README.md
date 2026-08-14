# MatchMind 羽毛球比赛人格 V1

纯静态前端，可直接部署 GitHub Pages。

## 本地运行
直接打开 `index.html` 即可。为了避免部分浏览器本地文件限制，也可运行：

```bash
python3 -m http.server 8000
```

然后访问 localhost:8000。

## GitHub Pages
1. 新建 repo，把本目录 3 个文件推上去。
2. Settings → Pages。
3. Source 选择 `Deploy from a branch`。
4. Branch 选 `main` / `(root)`。
5. 保存，等待 GitHub Pages 地址生成。
6. 如需自己的域名，在 Pages 的 Custom domain 中填写域名，并按 GitHub 提示配置 DNS。

## ¥0.99 支付
当前 V1 为演示模式：点击“解锁”直接调用 `unlockReport()`。

正式接微信支付时：
- 点击按钮 → 请求你自己的后端创建支付订单
- 支付成功回调 / 查询订单确认成功
- 再调用 `unlockReport()`
- **不要把商户密钥或任何支付 secret 放进 GitHub Pages 前端**

## V1 已实现
- 12 道比赛情境题
- 4 维计分
- 6 种比赛人格
- 免费结果
- 雷达图
- 免费分享卡 PNG
- ¥0.99 付费墙 UI
- 基于四维 + 关键题答案的规则化深度分析
- 3 条动态训练建议
- localStorage 保存最近结果
