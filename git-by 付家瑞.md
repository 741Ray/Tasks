# 从"打开 GitHub 要半天"到第一次提 PR —— 我的 Git 学习感想

 付家瑞

## 学习背景

阶段一我主要在用 GitHub 网页和 Markdown：建了 `Tasks` 仓库、写了 Markdown 练习和学习笔记，也真切体验了一把"光是打开 GitHub 就花了半天"——当时卡在 `Could not find any IP that can be successfully connected` 的报错页上，我改 DNS、开 Watt Toolkit 加速器、换手机热点，折腾了很久。后来才明白：DNS 改了没用，因为 hosts 文件把 `github.com` 指向了 `127.0.0.1`，优先级比 DNS 高；而手机热点连不到 GitHub 的境外 IP，加速器的上游也超时。那次经历让我意识到，遇到问题不能只试表面操作，得一层层往下查。

阶段二开始学 Git 命令行。我的目标很明确：用 Git Bash 把 `hello.md` 推到远程仓库，再把 Git 学习感想通过 PR 交给组织仓库。

