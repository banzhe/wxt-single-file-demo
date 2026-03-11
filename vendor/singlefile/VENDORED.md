# SingleFile Vendored Runtime

当前目录中的以下文件直接复制自SingleFile-MV3，未做源码修改：

- `single-file-background.js`
- `single-file-bootstrap.bundle.js`
- `single-file-bootstrap.js`
- `single-file-extension-core.js`
- `single-file-frames.bundle.js`
- `single-file-hooks-frames.js`
- `single-file.js`

来源信息：

- upstream 项目：`SingleFile-MV3`
- upstream 版本：`1.22.98`
- upstream commit：`aa5441cdb8d5cd5ff03026ff4d77f14c96a39718`

升级方式：

1. 从同名 upstream 版本核对所需文件。
2. 直接替换本目录对应文件。
3. 重新执行 `bun run compile` 与 `bun dev`，并用 `playwright_local` 验证 popup 保存链路。