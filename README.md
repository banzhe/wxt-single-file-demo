# WXT + SingleFile Capture

这是一个演示如何在 WXT 中集成 SingleFile 的 demo 项目。

本仓库提供一个基于 WXT 的浏览器扩展，用于在 popup 中一键调用 SingleFile 保存当前页面。

## SingleFile 集成

- 当前实现 vendoring 了 `SingleFile-MV3` 的最小运行时，来源说明见 [vendor/singlefile/VENDORED.md](vendor/singlefile/VENDORED.md)。
- vendored 文件直接来自 upstream `SingleFile-MV3` 仓库对应版本，升级时先更新 upstream 版本，再整体替换本仓库中的同名文件。
- 当前已知不支持的页面类型：
  - `chrome://*`
  - `edge://*`
  - `about:*`
  - 扩展自身页面和 `about:blank`
