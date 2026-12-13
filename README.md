# 3dhmiWeb

在线访问：[https://nanihaikeyidai.github.io/3dhmiWeb/](https://nanihaikeyidai.github.io/3dhmiWeb/)

这是一个纯前端 Web 应用，通过 GitHub Pages 发布。首次发布前，请在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。启用后，推送到 `main` 分支会自动构建并部署；也可以在 **Actions → Deploy to GitHub Pages → Run workflow** 中手动触发。

## 演示与下载

- [单文件网页版](index.html)（下载后用浏览器打开）
- [88 秒功能演示 MP4](video/AERIS-S7-3DHMI.mp4)（1080p，中文字幕，原创配乐）

从仓库根目录依次运行 video/show.py、video/music.py 和 video/encode.py，可在 work/ 生成画面帧、配乐和无声视频。需要 Python、Playwright、Chrome、NumPy、SciPy、OpenCV、PyAV 和中文字体。合成时将 score.wav 作为 silent.mp4 的音轨，保留视频流并编码为 AAC。
