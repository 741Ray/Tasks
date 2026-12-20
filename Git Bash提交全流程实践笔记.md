# Git Bash 提交全流程实践笔记
## （一）本地---->远程
1. **git clone** + tasks仓库链接
> 相当于把GitHub上的仓库克隆一份到本地（这里Git自动保存在了桌面上![enter image description here](https://picgocloud.com/m/8txr12pg/53dc05c4-f11a-47a4-a76f-541ae785e0c0.png)

   
-   **git status** 用来查看当前本地仓库的状态
> 这里可以看出仓库是干净的，没有未完成提交的记录![enter image description here](https://picgocloud.com/m/8txr12pg/5d28bdf5-c321-4bbd-bc8f-20459c8a2a21.png)
- **ls** (list) 用来查看当前仓库里的具体文件
![enter image description here](https://picgocloud.com/m/8txr12pg/8137d632-a08c-4262-b2a2-d50c2253df84.png)
- **cat** (concatenate) 用来查看写入某个文件中的具体内容![enter image description here](https://picgocloud.com/m/8txr12pg/e19eb007-4b59-47ad-9c10-972634a9a811.png)
2. **git add** + 文件名 （把指定文件放到暂存区）
> 查看仓库状态可以看到已经添加了这个新文件![enter image description here](https://picgocloud.com/m/8txr12pg/a3793039-98d5-48b1-812d-43688f8948db.png)
3. **git commit** 将新文件正式提交到本地仓库（可以理解为在Git上留痕）![enter image description here](https://picgocloud.com/m/8txr12pg/7d689fbc-a088-42ed-b7f6-b9372e6ac14d.png)再次查看仓库状态可以看到是干净的，没有改动记录了
4. **git push** 将修改内容推送到远程仓库，即GItHub网页上![enter image description here](https://picgocloud.com/m/8txr12pg/05051dee-800a-4597-a010-37b341baa4c4.png)
## （二）远程---->本地
**git pull** 相当于在GitHub网页上进行了改动，需要将其拉取回本地仓库![enter image description here](https://picgocloud.com/m/8txr12pg/d89fddd6-b0d9-48f1-802b-6cbbd4c2dfb2.png)对比前后list可以发现增加了git pull_test
## (三）尝试从自己的仓库里新建分支提交pr
1.  **git checkout -b pr-practice**查看新建的分支
2. 按照**本地---->远程**将pr_practice.md上传到GitHub上新建的分支![enter image description here](https://picgocloud.com/m/8txr12pg/36865e24-b1ef-4095-a242-01d843fb0218.png)
3. 回到GitHub即可看到提示，从新分支向main分支提pr, main分支可再将文件进行合并![enter image description here](https://picgocloud.com/m/8txr12pg/e11e8165-adcc-4fcb-a69c-3c345a1efb73.png)
4. 然后回到**远程---->本地**，将main分支的变化拉取到本地仓库
这里注意要先切回main分支 ![这里](https://picgocloud.com/m/8txr12pg/631d174b-8b87-417e-9cca-515780b090b8.png)可以看到list里增加了pr_practice.md
