# Linear Colorblind

从参考图逐像素取样的 **Linear Colorblind 深色 + 浅色** 双主题，外加 **Fuma**、**Ember** 两个暗色变体。针对 TypeScript / TSX 语义高亮优化，内置终端 16 色与括号对配色。

| 主题名 | 类型 | 说明 |
| --- | --- | --- |
| `Linear Colorblind Dark` | dark | 深色主主题，背景 `#191a1c` |
| `Linear Colorblind Light` | light | 浅色版，背景 `#ffffff` |
| `Linear Colorblind Fuma` | dark | Fuma 文档站配色（Catppuccin Mocha 色系），背景 `#212121` |
| `Linear Colorblind Ember` | dark | 自研暖炭色护眼方案「炉火夜读」，背景 `#17120f` |

深色参考：

![深色参考](reference-original.png)

浅色参考：

![浅色参考](reference-light.png)

Fuma 参考：

![Fuma 参考](reference-fuma.png)

## 调色板

### Linear Colorblind Dark（深色）

| 用途 | 色值 |
| --- | --- |
| 背景 / 正文 / 行号 | `#191a1c` / `#e4e5e8` / `#5c5c60` |
| 声明关键字 `const` `async` `function` `interface` `await` | `#f69de0` |
| 控制关键字 `return` `if` `for` | `#ca9dfd` |
| 变量 / 布尔 / null | `#8fa6ff` |
| 属性 / 参数 / 标点 | `#f7bf8b` |
| 函数名 / 数字 | `#83dcdc` |
| 类型 | `#76cff6` |
| 字符串 | `#fcdf9f` |
| 强调色 | `#5e6ad2` |
| Diff 删除行 / 文字 | `#423512` / `#6a550b` |
| Diff 新增行 / 文字 | `#102655` / `#1c4585` |

### Linear Colorblind Light（浅色）

| 用途 | 色值 |
| --- | --- |
| 背景 / 正文 / 行号 | `#ffffff` / `#303031` / `#a5a7a6` |
| 声明关键字 | `#c92da3` |
| 控制关键字 `return` | `#8e55cb` |
| 变量 / 布尔 / null | `#516dde` |
| 属性 / 参数 / 标点 | `#c56001` |
| 函数名 / 数字 | `#2c7f7f` |
| 类型 | `#3596d0` |
| 字符串 | `#303031` |
| Diff 删除行 / 新增行 | `#fce4e5` / `#e2f5e5` |

浅色版里字符串是中性深灰（`#303031`），和原图一致 —— Linear 浅色模式不给字符串上色。

### Linear Colorblind Fuma（暗色）

底色是中性 `#212121`，语法色用 Catppuccin Mocha：

| 用途 | 色值 |
| --- | --- |
| 背景 / 正文 | `#212121` / `#cdd6f4` |
| 关键字 `import` `export` `async` `function` `const` `return` `if` | `#cba6f7`（mauve） |
| 字符串 | `#a6e3a1`（green） |
| 变量 / 属性 / JSX 标签名 | `#89b4fa`（blue） |
| 类型 / 大写常量 | `#f9e2af`（yellow） |
| 数字 / 布尔 / 参数 / JSX 属性名 | `#fab387`（peach） |
| 标点 / 运算符 / 注释 | `#9399b2`（overlay2） |
| 强调色（按钮、边框、活动指示） | `#cba6f7` |

### Linear Colorblind Ember（暗色 · 自研）

暖炭底 + 低蓝光，适合夜间长时间阅读。关键字用琥珀承担层级，其余 token 统一压饱和，避免整体发黄。

| 用途 | 色值 |
| --- | --- |
| 背景 / 正文 / 行号 | `#17120f` / `#e7ded3` / `#574a40` |
| 声明关键字 `import` `const` `interface` `async function` | `#e0a06a`（琥珀） |
| 控制流 `if` `return` | `#cf8d8b`（干枯玫瑰） |
| 字符串 | `#a4c99a`（灰绿） |
| 数字 | `#f2c894`（沙） |
| 函数名 / 方法 | `#8ab6c9`（灰青） |
| 类型 / 接口 | `#9fb4dd`（雾蓝） |
| 属性 / 参数 | `#d5b79c`（驼） |
| 布尔 / null / this | `#d2919e`（暗粉） |
| 标点 / 注释 | `#857a70` |
| 强调色（光标、焦点、选中） | `#e0a06a` / `#4a3524` |
| Diff 新增行 / 文字 | `#14251b` / `#254531` |
| Diff 删除行 / 文字 | `#2b1712` / `#4a2620` |
| CSS 选择器（`.class`、标签、`&`） | `#e0a06a` |
| CSS 伪类（`:hover` `:root`） | `#cf8d8b` |
| CSS at-rule（`@media` `@keyframes` `@import`） | `#cf8d8b` |
| CSS 属性名 / 自定义属性 | `#d5b79c` |
| CSS 数值与单位（`20px` `180ms`） | `#f2c894` |
| CSS 函数（`var()` `rgba()` `translateY()`） | `#8ab6c9` |
| CSS 属性值关键字（`solid` `ease` `none`） | `#d8cec2` |

效果预览（`preview-ember-nocturne.png` / `.html`，同源渲染，色值与主题 JSON 一一对应；样张代码是 CSS，用来验选择器、伪类、at-rule、单位这几类 token）：

![Ember 预览](preview-ember-nocturne.png)

## 跟随系统自动切换（推荐）

Cursor / VS Code 本身不判断明暗，靠这两个设置组合：

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Linear Colorblind Dark",
  "workbench.preferredLightColorTheme": "Linear Colorblind Light"
}
```

开了之后，系统切到深色外观就自动用 `Linear Colorblind Dark`，切到浅色就自动用 `Linear Colorblind Light`。想用暗色变体就把 `preferredDarkColorTheme` 换成 `Linear Colorblind Fuma` 或 `Linear Colorblind Ember`。

## 安装到 Cursor

主题已装到：`~/.cursor/extensions/local.linear-colorblind-1.3.1`

1. `⌘⇧P` → `Developer: Reload Window`
2. `⌘K ⌘T` 打开主题列表，能看到四个主题

重新安装（改过配色后同步）：

```bash
rm -rf "$HOME/.cursor/extensions/local.linear-colorblind-1.3.1"
cp -R "$HOME/Documents/Linear Colorblind Dark" "$HOME/.cursor/extensions/local.linear-colorblind-1.3.1"
```

卸载：删掉那个目录即可。

## 已知限制

参考图里 diff 区域的**斜向条纹**是 Linear 网页端用 CSS 纹理画的，Cursor / VS Code 的 diff 渲染不支持自定义纹理图案，只能用纯色底。

## 目录结构

```
Linear Colorblind Dark/
├── package.json
├── README.md
├── settings-reference.json
├── reference-original.png
├── reference-light.png
├── reference-fuma.png
├── preview-ember-nocturne.png
├── preview-ember-nocturne.html
├── demo/
│   └── example.ts
└── themes/
    ├── linear-colorblind-color-theme.json
    ├── linear-colorblind-light-color-theme.json
    ├── linear-colorblind-fuma-color-theme.json
    └── linear-colorblind-ember-color-theme.json
```