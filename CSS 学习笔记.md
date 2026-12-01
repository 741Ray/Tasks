# CSS学习笔记
## 一、认识 CSS
CSS 指层叠样式表 (**C**ascading **S**tyle **S**heets)，用来给HTML文档添加样式，**样式通常保存在外部的 .css 文件中**



## 二、建立项目结构
在VS Code打开文件夹，分别新建两个文件：
1. index.html文件用来编写HTML骨架
2. style.css用来编写CSS样式 

## 三、CSS基础知识
### 语法
- CSS 规则由两个主要的部分构成：选择器，以及一条或多条声明
  > 选择器通常是您需要改变样式的 HTML 元素

- 每条声明由一个属性和一个值组成
  > 属性和值被`:`分开
  > 声明由`{}`括起来，内部以`;`结束
> 例
>` p`
`{
    color:red;
    text-align:center;
}`
- CSS注释以 /* 开始, 以 */ 结束
  > 注意和C语言不同

### 选择器
  通过id/class选择器为HTML中特定的元素设定样式
### 插入方式
- 外部样式表（类似于PPT母版）
将一个文件的样式应用于多个页面，通过HTML文档头部的`<link>`标签进行链接   **注意link是单标签**
> 例
> `<head>`
`<link rel="stylesheet" type="text/css" ``href="mystyle.css">`
`</head>`
- 内部样式表
用`<style>`链接，是双标签
