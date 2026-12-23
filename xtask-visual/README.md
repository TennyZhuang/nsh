# xtask: Compare what a platform draws with the web

What `cargo xtask visual` finds on Linux (GTK 4) today: 13 of 146 pages alike (73 demos, light and dark), 93.5% similar on average.
In a difference picture, the marked pixels are the ones that do not match the web.


## Faults, grouped across pages

| Fault | Pages |
|---|---|
| text height -1 | 72 |
| text y -1 | 17 |
| text height +1 | 3 |
| text height +7 | 3 |
| text width -1 | 3 |
| view y -1 | 3 |
| text height -2 | 2 |
| view height -1 | 2 |
| 36 children → 37 | 1 |
| canvas y +1 | 1 |
| canvas y -1 | 1 |
| text height +8 | 1 |

## `el-input`: 46.1%

| Web (reference) | Linux | Difference |
|---|---|---|
| ![web](el-input.light.web.png) | ![linux](el-input.light.linux.png) | ![difference](el-input.light.diff.png) |

## `guide-forms`: 40.5%

| Web (reference) | Linux | Difference |
|---|---|---|
| ![web](guide-forms.light.web.png) | ![linux](guide-forms.light.linux.png) | ![difference](guide-forms.light.diff.png) |

## `el-text`: 67.0%

| Web (reference) | Linux | Difference |
|---|---|---|
| ![web](el-text.light.web.png) | ![linux](el-text.light.linux.png) | ![difference](el-text.light.diff.png) |

## `el-button`: 72.5%

| Web (reference) | Linux | Difference |
|---|---|---|
| ![web](el-button.light.web.png) | ![linux](el-button.light.linux.png) | ![difference](el-button.light.diff.png) |

## `el-list`: 82.0%

| Web (reference) | Linux | Difference |
|---|---|---|
| ![web](el-list.light.web.png) | ![linux](el-list.light.linux.png) | ![difference](el-list.light.diff.png) |

## `el-data-table`: 89.2%

| Web (reference) | Linux | Difference |
|---|---|---|
| ![web](el-data-table.light.web.png) | ![linux](el-data-table.light.linux.png) | ![difference](el-data-table.light.diff.png) |

## `el-slider`: 92.5%

| Web (reference) | Linux | Difference |
|---|---|---|
| ![web](el-slider.light.web.png) | ![linux](el-slider.light.linux.png) | ![difference](el-slider.light.diff.png) |

