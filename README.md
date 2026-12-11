# BABE 主站

## 这次改了什么

- 页脚的 X（Twitter）和 Telegram 原来只是文字，点了没反应，现在可以直接打开 x.com/babecoinstyle 和 t.me/babe_community。
- 页脚一个元素写了两个 style，第二个不生效，已合并。
- 新窗口打开的外部链接加了 `rel="noopener noreferrer"`，防止被打开的网站反过来控制你的页面。
- `script.js` 在找不到菜单元素时会报错，已加上判断。

## 怎么改买币地址

在 `index.html` 里搜 `CUpJnhJbfAUrfH5mgRTehC49x9TDz6wmvG3kHeQgXBup`，买币按钮和下面的 Jupiter 交易框各有一处，换成新地址即可。

## 价格显示

首页的 “BABE Price” 部分用 DexScreener 显示价格和走势图，它会收录 Raydium 上的小池子。原来直接把 Jupiter 网页嵌进来，那个框一直是空的。

- 价格那一行：`index.html` 底部脚本里的 `BABE_MINT` 是代币地址，程序会自动用流动性最大的池子的价格。
- 走势图：`iframe` 里的 `CxS73zbY8Jo4BpRFPVceKNp4sNu1bMh7o98b6JTJ6Kq9` 是 BABE/USDC 池子的地址，换池子时改这里。

## 背景动画代码

About 和 Disclaimer 页面的背景动画用到 three.js（r121）和 Vanta（0.5.24）。这两个文件现在放在 `vendor/` 文件夹里，跟网站一起发布，不再从外部网站加载，外部网站被人改了也影响不到你的页面。文件取自 npm 上的官方版本，版本号和原来一样。
