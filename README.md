<p align="center">
  <a href="https://linjunwu985-alt.github.io/oil-book-replica/">
    <img src="online.svg" alt="在线访问网站" height="56">
  </a>
</p>

# Oil Book 首页复刻

对 [Oil Book](https://book.oiloil.org/) 首页的 1:1 前端复刻，纯静态 HTML / CSS / JavaScript，无需构建。

> 仅供学习交流。页面中的文章标题、摘要、界面文案、封面图与品牌素材版权归原站作者 Oil 欧呦所有，封面图直接引用原站地址。如有问题请联系删除。

## 本地预览

直接打开 `index.html`，或在当前目录启动一个静态服务：

```bash
python3 -m http.server 4173
```

## 说明

- 复刻范围为首页；文章页、列表页、英文版、登录与 Pro 购买未包含，相关链接指向原站。
- 搜索只覆盖首屏内置的条目。
- 页面带 `noindex`，并把 `canonical` 指向原站。

## 目录

```
index.html          页面结构
css/base.css        设计 token、重置、背景、外壳
css/header.css      通知条、页头
css/timeline.css    时间线
css/overlays.css    来源调研卡片、搜索弹窗
js/data.js          条目与推荐阅读数据
js/app.js           交互逻辑
```
