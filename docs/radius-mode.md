# 新圆角换肤

默认是兼容圆角。要切到新圆角，在根节点加上 `bk-radius-new`：

```html
<html class="bk-radius-new">
```

组件使用场景变量，不要写死像素，也不要改基础变量的值。

- `--bk-radius-control` / `@bk-radius-control`：按钮、输入、选择等控件
- `--bk-radius-container` / `@bk-radius-container`：卡片、下拉、对话框等容器
- `--bk-radius-tag` / `@bk-radius-tag`
- `--bk-radius-capsule` / `@bk-radius-capsule`
- `--bk-radius-checkbox` / `@bk-radius-checkbox`
- `--bk-radius-expanded` / `@bk-radius-expanded`

| 变量 | 兼容（默认） | 新圆角 |
| --- | --- | --- |
| control、container | 2px | 6px |
| tag、capsule、checkbox | 2px | 4px |
| expanded | 4px | 6px |

基础档 `--bk-radius-none/s/m/l/xl/xxl/full` 仍是 0 / 2 / 4 / 6 / 8 / 12 / 999，换肤只改场景变量。
