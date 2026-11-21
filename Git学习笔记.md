# Git学习笔记
## Git配置
```bash
$ git config --global user.name "Your Name"
$ git config --global user.email "email@example.com"
```
*注意 “” 前面有空格*

## 在Git上创建版本库
1. 创建空目录
![](https://picgocloud.com/m/8txr12pg/e45d61d7-02de-4c82-8940-71f34240bdcf.png)
2. 把目录改为版本库
![](https://picgocloud.com/m/8txr12pg/355e889f-8aaf-412a-abf2-a66f77a01a65.png)
3. 在版本库中添加文件
![](https://picgocloud.com/m/8txr12pg/9a81b2a3-9f38-44ab-abc7-f175c9cc9aeb.png)
> 这里一开始我直接添加了文件，但是没有成功，*需要先创建好文件再添加*

> 需要注意add 和commit 两步都不能缺，git add 是放到暂存区，git commit才是存到本地仓库，且git commit 后面要加"- m说明"，否则会出现如下情况
> ![](https://picgocloud.com/m/8txr12pg/e5b157c4-a568-4e72-aa82-dd973b1c59aa.png)

> 最后可以用git status查看工作区的状态，如果git status显示文件被修改过，还可以用git diff可以查看修改内容

## 用Git Bash发送文件到GitHub仓库
1. 首先需要在GitHub上建立一个仓库（上一阶段已经建好了tasks仓库）
![](https://picgocloud.com/m/8txr12pg/bbd43cfb-cb11-40ad-9486-904bf922f932.png)

2. 需要通过链接让Git关联到GitHub上创建的远程库
> 这里我一开始复制的是SSH的链接，但是显示端口网络不通，我又改为http协议的链接，才能够进行发送

> **发送成功之后，我还发现这份文档和我之前在GitHub提交的笔记不在同一分支里**
>这是因为Git软件的本地配置是master且我没有进行提前配置修改
>为避免这个问题，下次可以通过git clone来保证本地和远程一致
>![](https://picgocloud.com/m/8txr12pg/058777b9-0cf6-4427-a68e-462266ab2ad6.png)

## 关于提PR
1. 先Fork 原仓库
![](https://picgocloud.com/m/8txr12pg/bf6f6592-7d93-405d-988f-d818df194cce.png)

2. 通过Git Bash将学习感想发送到我fork的仓库中
![](https://picgocloud.com/m/8txr12pg/0a798a93-88dd-4d51-85e7-285884a5eebf.png)

4. 最后从网页上完成提pr的操作
![](https://picgocloud.com/m/8txr12pg/668ba712-ff68-4c54-afa7-b0d6f378b8e1.png)
## 使用Git Bash的感想
刚开始使用Git Bash需要理清逻辑，查询记忆命令语句确实比较麻烦，相比之下更方便的提交方式有：
- VS Code 源代码管理面板，点按钮就能 add/commit，改动的行的高亮很直观；
- GitHub Desktop，纯图形操作、分支图清晰；
- GitHub 网页直接编辑，零配置改单个小文件

*它们的共同优点是上手快、不用记命令，缺点是都把 Git 底层细节封装起来了，遇到冲突或回滚等复杂情况时就查不出具体问题很难处理*
所以我觉得熟练掌握命令行，只利用图形化工具作为辅助，对于后续学习还是很有必要的。
