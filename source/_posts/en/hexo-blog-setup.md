---
title: Setting Up a Bilingual Hexo Blog from Scratch
date: 2026-12-04 15:10:00
lang: en
author: liqz02
tags:
  - Hexo
  - Git
  - GitHub Pages
---

This is a record of taking a clean Windows machine all the way to "I can write posts, push them, and have them go live automatically" — including the snags I actually hit. If you want to set up a site like this, walking through it once beats browsing the docs.

## 1. A dedicated SSH key

GitHub authentication shouldn't share a key with anything else. Generate a separate one, give it a distinct name, and troubleshooting becomes much easier.

```powershell
ssh-keygen -t ed25519 -C "github" -f "$env:USERPROFILE\.ssh\github_ed25519" -N ""
```

`-N ""` means no passphrase, which is convenient for pushing a static site — the trade-off is that anyone who gets hold of the private key can push code with it, so it must stay on your machine only. If you want to be safer, drop `-N ""`, let `ssh-keygen` prompt for a passphrase, and manage the key with `ssh-agent`.

The public key is in `github_ed25519.pub`; copy the whole line into GitHub under Settings → SSH and GPG keys. Verify:

```powershell
ssh -T git@github.com
```

If you see `Hi <your-username>! You've successfully authenticated`, it works. The "does not provide shell access" line that follows is normal, not an error.

One detail that's easy to miss: when the key file isn't named the default `id_ed25519`, SSH won't pick it automatically for `github.com`. Either pass it explicitly via `GIT_SSH_COMMAND` each time, or put it in `~/.ssh/config`:

```
Host github.com
    HostName github.com
    User git
    IdentityFile C:/Users/<your-name>/.ssh/github_ed25519
    IdentitiesOnly yes
```

`IdentitiesOnly yes` matters. It stops SSH from offering every key on the machine one by one — some servers drop the connection after the sixth attempt.

## 2. Set your identity right after installing Git

With Git for Windows installed, `git version` works in any new terminal. Windows that are already open cannot see the updated PATH and need to be reopened — when "I installed it but the command isn't found", nine times out of ten the environment variables simply haven't refreshed; the install didn't fail.

```powershell
git config --global user.name "lqz"
git config --global user.email "2799107054@qq.com"
```

Use the same email as your GitHub account so commits attach to your avatar and contribution graph. The `12345678+username@users.noreply.github.com` address GitHub offers works too.

## 3. The `npm install` business

Run `npx hexo new` right after cloning and you'll get:

```
ERROR Cannot find module 'hexo'
```

The dependencies were never installed — the `node_modules` directory doesn't exist. `npx` only fetches from the registry when it can't find something locally, and `hexo-cli` depends on the project's own `hexo`, so this step is bound to fail.

Run the install once and it's fixed, along with a wall of `deprecated` warnings:

```
npm warn deprecated inflight@1.0.6
npm warn deprecated glob@7.2.3
npm warn deprecated moize@6.1.7
```

These come from older packages in Hexo's dependency tree. They don't affect the build — ignore them. What actually matters is the final `added N packages` line and the exit code.

There's another trap: repos like this often ship without a `.gitignore`, so `node_modules` sits there untracked, and a single `git add -A` shoves hundreds of packages into the repo. Add one:

```
node_modules/
public/
public_zh/
db.json
.deploy_git/
*.log
```

## 4. The bilingual directory convention

This site serves English at the root and Chinese under `/zh/`. The split is done by build configuration, not by a plugin:

- `_config.yml` ignores `_posts/zh/**` and produces the English site
- `_config.zh.yml` sets `language: zh-CN`, `root: /zh/`, `public_dir: public_zh`, and ignores `_posts/en/**`

So posts **must live in per-language directories** and **must declare `lang`**:

```yaml
---
title: Title
date: 2026-12-04 15:10:00
lang: en
author: liqz02
---
```

The permalink is `:year/:month/:day/:name/`, where `:name` is the filename rather than the path including subdirectories, so the `_posts/en|zh` layer never leaks into the URL. That also means **the filename determines the post URL** — use an English slug; a Chinese filename turns into a long string of percent-encoded characters.

## 5. Writing and publishing

From the repository root:

```powershell
npx hexo new "My New Post"
npx hexo server          # preview at http://localhost:4000
```

`hexo new` scaffolds a file from `post.md` in `scaffolds`, but it only writes to the root of `source/_posts/` — it does **not** put the file under `zh` or `en`, and it doesn't add `lang`. Move it and fill in the front-matter yourself afterwards, or just write the file by hand, which is faster than wrestling with the CLI.

Publishing needs no separate deploy step:

```powershell
git add -A
git commit -m "post: My New Post"
git push
```

Once it lands on `main`, GitHub Actions builds and publishes to GitHub Pages within a minute or two.

## The short version

Four things genuinely stop people: a non-default SSH key filename that never gets selected, a stale PATH in terminals opened before Git was installed, a missing `node_modules` that makes the `hexo` module fail to load, and `hexo new` not placing files in the language subdirectory. Everything else is convention — read `_config.yml` once and it's clear.