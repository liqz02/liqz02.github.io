---
title: 从零搭好一个双语 Hexo 博客
date: 2026-12-04 15:10:00
lang: zh-CN
author: liqz02
tags:
  - Hexo
  - Git
  - GitHub Pages
---

这篇记录把「本地一台干净的 Windows 机器」推到「能写文章、能推送、能自动上线」的全过程写下来，包含实际踩到的坑。如果你也想给自己的站点配一套，照着走一遍比翻文档快。

## 一、一把专用的 SSH 密钥

GitHub 的 SSH 认证不该和别的用途共用一把钥匙，单独生成一把、单独命名，出问题好排查。

```powershell
ssh-keygen -t ed25519 -C "github" -f "$env:USERPROFILE\.ssh\github_ed25519" -N ""
```

`-N ""` 表示不设口令，适合用来推送静态站点——代价是这把私钥一旦泄露任何人都能用来推代码，所以要保证它只留在本机。想要更稳妥，去掉 `-N ""` 让 `ssh-keygen` 交互式设置口令，再用 `ssh-agent` 托管。

公钥在 `github_ed25519.pub`，内容整行复制到 GitHub 的 Settings → SSH and GPG keys。验证：

```powershell
ssh -T git@github.com
```

看到 `Hi <你的用户名>! You've successfully authenticated` 就通了。注意这句后面跟着的 “does not provide shell access” 是正常提示，不是报错。

有一处细节容易漏：文件名不是默认的 `id_ed25519` 时，SSH 在连 `github.com` 时不会自动选中它。要么每次用 `GIT_SSH_COMMAND` 指定，要么写进 `~/.ssh/config`：

```
Host github.com
    HostName github.com
    User git
    IdentityFile C:/Users/<你>/.ssh/github_ed25519
    IdentitiesOnly yes
```

`IdentitiesOnly yes` 很关键，它防止 SSH 把本地所有钥匙挨个尝试一遍，某些服务器上试到第六把就拒绝连接。

## 二、Git 装好之后先配对身份

Git for Windows 装完，新终端里 `git version` 就能用。已经开着的窗口读不到新的 PATH，需要重开——这个「装了但命令找不到」的现象，九成是环境变量没刷新，不是装失败。

```powershell
git config --global user.name "lqz"
git config --global user.email "2799107054@qq.com"
```

邮箱建议和 GitHub 账号里的邮箱一致，这样提交记录会正确挂到你的头像和贡献图上。如果是在 GitHub 生成的那串 `12345678+username@users.noreply.github.com`，也可以直接用。

## 三、`npm install` 那点事

克隆下来直接 `npx hexo new` 会报：

```
ERROR Cannot find module 'hexo'
```

原因是依赖根本没装上——`node_modules` 目录不存在。`npx` 只在本地找不到时才尝试远程拉取，而 hexo-cli 依赖项目内的 `hexo`，所以必然是这一步失败。

重跑一次安装就好，顺带会刷出一堆 `deprecated` 警告：

```
npm warn deprecated inflight@1.0.6
npm warn deprecated glob@7.2.3
npm warn deprecated moize@6.1.7
```

这些是 Hexo 依赖树里老包发出的弃用通知，不影响构建，忽略即可。真正要看的是最后的 `added N packages` 和退出码。

还有一个隐患：这类仓库常常没带 `.gitignore`，`node_modules` 会以未跟踪状态躺在那里，一个 `git add -A` 就把几百个包塞进仓库。补上：

```
node_modules/
public/
public_zh/
db.json
.deploy_git/
*.log
```

## 四、双语站点的目录约定

本站英文为默认站点（根路径），中文是子路径 `/zh/`，靠构建配置隔离，不靠插件：

- `_config.yml` 忽略 `_posts/zh/**`，产出英文站
- `_config.zh.yml` 设 `language: zh-CN`、`root: /zh/`、`public_dir: public_zh`，并忽略 `_posts/en/**`

所以文章要**按语言分目录**，并且必须标注 `lang`：

```yaml
---
title: 标题
date: 2026-12-04 15:10:00
lang: zh-CN
author: liqz02
---
```

permalink 用的是 `:year/:month/:day/:name/`，`:name` 取文件名而不是包含子目录的路径，所以 `_posts/en|zh` 的层级不会跑进 URL 里。这也意味着**文件名直接决定文章地址**，起名时顺手用英文 slug，中文文件名会变成一长串百分号编码。

## 五、写与发

在仓库根目录：

```powershell
npx hexo new "文章标题"
npx hexo server          # 本地预览 http://localhost:4000
```

`hexo new` 会根据 `scaffolds/post.md` 生成文件，但只会落在 `source/_posts/` 根目录，**不会**自动进 `zh` 或 `en` 子目录，也不会补 `lang`。生成后要手动移动并补 front-matter——或者干脆直接手写文件，比折腾命令行更快。

发布不需要额外部署动作：

```powershell
git add -A
git commit -m "post: 文章标题"
git push
```

推到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages，一两分钟内生效。

## 小结

四处真正会让人卡住的地方：SSH 密钥的文件名不是默认值导致不被选中、装完 Git 旧终端读不到新 PATH、`node_modules` 缺失导致 `hexo` 模块加载失败、以及 `hexo new` 不落语言子目录。剩下的都是配置约定，读一遍 `_config.yml` 就清楚了。