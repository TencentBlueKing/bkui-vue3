# 官方 Magicbox 新圆角 mode（`bk-radius-new`）

本文说明的是 **官方 ★ BK Magicbox / bkui-vue3 自带的圆角模式开关**，不是项目级换肤。

项目若要按业务改圆角映射（只改场景档引用、不改官方七档数值），请看同目录 [`magicbox-project-theme-skinning.md`](./magicbox-project-theme-skinning.md)。**不要**把本文的 `.bk-radius-new` 整包当成项目换肤手段（它会把控件和容器都指到同一套新值，卡片等容器拿不到独立圆角策略）。

## 怎么开

默认是兼容圆角。要切到官方新圆角，在根节点加上 `bk-radius-new`：

```html
<html class="bk-radius-new">
```

## 场景变量（组件用这些，不要写死像素）

- `--bk-radius-control` / `@bk-radius-control`：按钮、输入、选择等控件
- `--bk-radius-container` / `@bk-radius-container`：卡片、对话框，以及 Select / Dropdown / Table 过滤 / TagInput 等下拉弹出容器
- `--bk-radius-tag` / `@bk-radius-tag`
- `--bk-radius-capsule` / `@bk-radius-capsule`
- `--bk-radius-checkbox` / `@bk-radius-checkbox`
- `--bk-radius-expanded` / `@bk-radius-expanded`：仅用于默认即 `4px` 的展开态元素（Tab 卡片及已拍板的 DatePicker 日格 / TimePicker 选中条）；下拉弹出容器走 `container`，不绑 `expanded`

| 变量 | 兼容（默认） | 官方新圆角（`bk-radius-new`） |
| --- | --- | --- |
| control、container | 2px | 6px |
| tag、capsule、checkbox | 2px | 4px |
| expanded | 4px | 6px |

基础档 `--bk-radius-none/s/m/l/xl/xxl/full` 仍是 0 / 2 / 4 / 6 / 8 / 12 / 999。官方新圆角 mode 只改场景变量落到哪一档／哪套值，不改这七个基础数字本身。
