# JavaScript 学习笔记
## 初步认识
前端开发中HTML，CSS和JavaScript这三种语言缺一不可
> HTML 定义网页的内容
> CSS 描述网页的布局
> JavaScript 控制网页的行为

*而HTML是一种轻量化的编程语言,他和C语言有什么不同呢?*
一个主要不同在于,C语言是在操作系统中运行,JS是在浏览器中运行,所以JavaScript 插入 HTML 页面后，可由所有的现代浏览器执行。

## 用法
**格式**：HTML 中的JS代码必须位于`<script>`与 </script> 标签之间。
**位置**:
- 内部：HTML 页面的`<body>`和`<head>`部分中
- 外部:也可以使用外部文件来放置脚本代码,但是要注意在HTML中利用script标签链接该文件
`<script  src="myScript.js"></script>`
  > **注意外部文件不包含`<script>`，直接写代码**

##  语法
- JavaScript 使用关键字 **var** 来定义变量，const定义常量
- 大小写：JavaScript 对大小写是敏感的，例如：函数 **getElementById** 与 **getElementbyID** 不同   
  > JavaScript 中，常见的是驼峰法的命名规则，如 lastName (而不是lastname)

## 语句
JavaScript的语句可以理解为发给浏览器的命令，如：
`document.getElementById("demo").innerHTML = "你好 Dolly";`
意思是向 id="demo" 的 HTML 元素输出文本 "你好 Dolly"

## JavaScript HTML DOM
DOM的意思是文档对象模型，浏览器把网页变成的一组"对象"。每个标签在 JS 里都是一个可以操作的对象，能进行读属性、改文字等操作。
*类似于C语言中的指针*
其中最简单的方法是**通过id查找HTML元素**，如
`var x=document.getElementById("intro");`
这段代码就是查找 id="intro" 的元素
