# linux: Count the font's line gap in a natural line height

NSH's demo pages, drawn by the web and by Linux (GTK 4), before and after the change, on the same machine with the same fonts.
The web is the reference. In a difference picture, the marked pixels are the ones that do not match the web.

| | Before | After |
|---|---|---|
| Pages alike (146: 73 demos, light and dark) | 13 | **108** |
| Average similarity | 93.5% | **96.5%** |


## `el-button`, light: 72.5% → 86.5%

| Web (reference) | Linux before | Linux after |
|---|---|---|
| ![web](el-button.light.web.png) | ![before](el-button.light.before.png) | ![after](el-button.light.after.png) |

| Before, against the web | After, against the web |
|---|---|
| ![diff before](el-button.light.before.diff.png) | ![diff after](el-button.light.after.diff.png) |

## `el-data-table`, light: 89.2% → 97.7%

| Web (reference) | Linux before | Linux after |
|---|---|---|
| ![web](el-data-table.light.web.png) | ![before](el-data-table.light.before.png) | ![after](el-data-table.light.after.png) |

| Before, against the web | After, against the web |
|---|---|
| ![diff before](el-data-table.light.before.diff.png) | ![diff after](el-data-table.light.after.diff.png) |

## `el-alert-dialog`, light: 90.0% → 97.5%

| Web (reference) | Linux before | Linux after |
|---|---|---|
| ![web](el-alert-dialog.light.web.png) | ![before](el-alert-dialog.light.before.png) | ![after](el-alert-dialog.light.after.png) |

| Before, against the web | After, against the web |
|---|---|
| ![diff before](el-alert-dialog.light.before.diff.png) | ![diff after](el-alert-dialog.light.after.diff.png) |

## `el-slider`, light: 92.5% → 99.1%

| Web (reference) | Linux before | Linux after |
|---|---|---|
| ![web](el-slider.light.web.png) | ![before](el-slider.light.before.png) | ![after](el-slider.light.after.png) |

| Before, against the web | After, against the web |
|---|---|
| ![diff before](el-slider.light.before.diff.png) | ![diff after](el-slider.light.after.diff.png) |

## `el-list`, light: 82.0% → 89.2%

| Web (reference) | Linux before | Linux after |
|---|---|---|
| ![web](el-list.light.web.png) | ![before](el-list.light.before.png) | ![after](el-list.light.after.png) |

| Before, against the web | After, against the web |
|---|---|
| ![diff before](el-list.light.before.diff.png) | ![diff after](el-list.light.after.diff.png) |

## `el-text`, light: 67.0% → 87.2%

| Web (reference) | Linux before | Linux after |
|---|---|---|
| ![web](el-text.light.web.png) | ![before](el-text.light.before.png) | ![after](el-text.light.after.png) |

| Before, against the web | After, against the web |
|---|---|
| ![diff before](el-text.light.before.diff.png) | ![diff after](el-text.light.after.diff.png) |

## `el-data-table`, dark: 94.8% → 98.6%

| Web (reference) | Linux before | Linux after |
|---|---|---|
| ![web](el-data-table.dark.web.png) | ![before](el-data-table.dark.before.png) | ![after](el-data-table.dark.after.png) |

| Before, against the web | After, against the web |
|---|---|
| ![diff before](el-data-table.dark.before.diff.png) | ![diff after](el-data-table.dark.after.diff.png) |

## `el-toggle`, dark: 93.9% → 98.7%

| Web (reference) | Linux before | Linux after |
|---|---|---|
| ![web](el-toggle.dark.web.png) | ![before](el-toggle.dark.before.png) | ![after](el-toggle.dark.after.png) |

| Before, against the web | After, against the web |
|---|---|
| ![diff before](el-toggle.dark.before.diff.png) | ![diff after](el-toggle.dark.after.diff.png) |

## Every page

| Page | Scheme | Before | After | Change |
|---|---|---|---|---|
| el-text | light | 67.0% | 87.2% | +20.1 |
| el-text | dark | 68.5% | 88.5% | +20.0 |
| guide-forms | light | 40.5% | 54.6% | +14.1 |
| el-button | dark | 73.1% | 87.1% | +14.0 |
| el-button | light | 72.5% | 86.5% | +13.9 |
| el-keyboard | light | 79.8% | 93.7% | +13.9 |
| el-scroll | light | 89.9% | 99.5% | +9.6 |
| el-keyboard | dark | 86.2% | 95.7% | +9.5 |
| el-data-table | light | 89.2% | 97.7% | +8.5 |
| el-alert-dialog | light | 90.0% | 97.5% | +7.5 |
| el-list | light | 82.0% | 89.2% | +7.2 |
| el-slider | light | 92.5% | 99.1% | +6.6 |
| el-color-picker | light | 88.9% | 95.5% | +6.5 |
| el-toggle | light | 91.9% | 98.3% | +6.5 |
| el-input | light | 46.1% | 52.2% | +6.1 |
| el-shortcut-input | light | 92.8% | 98.6% | +5.8 |
| el-scroll | dark | 93.9% | 99.5% | +5.6 |
| el-number-input | light | 93.2% | 98.7% | +5.5 |
| el-alert-dialog | dark | 92.5% | 97.8% | +5.3 |
| guide-scrolling | light | 94.8% | 99.8% | +5.0 |
| el-view | light | 88.4% | 93.2% | +4.9 |
| el-toggle | dark | 93.9% | 98.7% | +4.7 |
| el-color-picker | dark | 91.9% | 96.5% | +4.6 |
| el-slider | dark | 94.5% | 99.2% | +4.6 |
| guide-components | light | 95.1% | 99.5% | +4.4 |
| el-toolbar | light | 94.2% | 98.6% | +4.4 |
| guide-forms | dark | 87.6% | 92.0% | +4.3 |
| el-view | dark | 90.2% | 94.4% | +4.3 |
| el-text-selection | light | 87.3% | 91.5% | +4.2 |
| el-checkbox | light | 91.7% | 95.9% | +4.2 |
| el-hover-card | dark | 92.5% | 96.6% | +4.2 |
| el-command | light | 95.0% | 99.2% | +4.1 |
| guide-layout | dark | 94.2% | 98.2% | +4.0 |
| el-radio | light | 93.5% | 97.4% | +3.9 |
| guide-layout | light | 94.3% | 98.2% | +3.9 |
| el-data-table | dark | 94.8% | 98.6% | +3.8 |
| el-checkbox | dark | 94.1% | 97.7% | +3.7 |
| guide-scrolling | dark | 96.1% | 99.8% | +3.6 |
| el-list | dark | 88.7% | 92.3% | +3.6 |
| el-rich-editor | light | 93.9% | 97.5% | +3.6 |
| el-date-picker | light | 93.0% | 96.6% | +3.5 |
| el-date-picker | dark | 92.9% | 96.5% | +3.5 |
| el-hover-card | light | 93.1% | 96.5% | +3.4 |
| el-plot-pie | light | 95.4% | 98.7% | +3.3 |
| el-toolbar | dark | 95.6% | 98.8% | +3.2 |
| el-plot-pie | dark | 95.8% | 99.0% | +3.2 |
| el-scrollbar | light | 92.7% | 95.9% | +3.2 |
| el-carousel | light | 95.3% | 98.4% | +3.2 |
| el-radio | dark | 95.2% | 98.3% | +3.0 |
| el-switch | light | 93.4% | 96.4% | +3.0 |
| el-rich-editor | dark | 94.7% | 97.7% | +3.0 |
| el-number-input | dark | 96.0% | 98.9% | +3.0 |
| el-combobox | light | 93.8% | 96.7% | +2.9 |
| el-shortcut-input | dark | 96.1% | 98.9% | +2.8 |
| el-collapsible | light | 94.6% | 97.4% | +2.8 |
| el-tree | light | 96.4% | 99.2% | +2.8 |
| el-dock | light | 95.5% | 98.2% | +2.8 |
| el-select | light | 94.5% | 97.3% | +2.8 |
| el-safe-area | dark | 93.8% | 96.4% | +2.7 |
| el-plot-ranges | light | 96.5% | 99.1% | +2.7 |
| el-safe-area | light | 93.7% | 96.3% | +2.6 |
| guide-components | dark | 97.1% | 99.7% | +2.6 |
| el-plot-dual | light | 96.6% | 99.2% | +2.6 |
| el-switch | dark | 95.5% | 98.0% | +2.6 |
| el-editor | light | 95.3% | 97.9% | +2.5 |
| ui-navigation | light | 90.7% | 93.2% | +2.5 |
| el-scrollbar | dark | 95.9% | 98.4% | +2.5 |
| el-drag-and-drop | light | 95.8% | 98.3% | +2.5 |
| el-carousel | dark | 96.1% | 98.5% | +2.5 |
| el-select | dark | 94.8% | 97.3% | +2.5 |
| el-combobox | dark | 94.0% | 96.5% | +2.5 |
| el-collapsible | dark | 95.8% | 98.3% | +2.4 |
| el-avatar | light | 94.7% | 97.0% | +2.4 |
| el-tree | dark | 96.9% | 99.3% | +2.3 |
| el-dialog | light | 91.5% | 93.8% | +2.3 |
| el-text-selection | dark | 93.3% | 95.6% | +2.3 |
| el-menu | light | 95.9% | 98.2% | +2.3 |
| el-otp-input | light | 95.6% | 97.8% | +2.2 |
| el-menu | dark | 96.2% | 98.4% | +2.2 |
| el-popover | dark | 95.5% | 97.7% | +2.2 |
| el-command | dark | 97.2% | 99.4% | +2.2 |
| el-editor | dark | 96.3% | 98.4% | +2.1 |
| el-dock | dark | 96.3% | 98.4% | +2.1 |
| el-dialog | dark | 93.4% | 95.5% | +2.1 |
| el-overlay | dark | 93.8% | 95.7% | +2.0 |
| el-plot-ranges | dark | 97.4% | 99.3% | +2.0 |
| el-plot | dark | 96.8% | 98.7% | +2.0 |
| el-image | dark | 97.4% | 99.4% | +2.0 |
| el-plot | light | 95.9% | 97.9% | +1.9 |
| el-popover | light | 95.2% | 97.1% | +1.9 |
| el-plot-dual | dark | 97.5% | 99.4% | +1.9 |
| el-avatar | dark | 96.6% | 98.5% | +1.9 |
| el-image | light | 97.5% | 99.4% | +1.9 |
| ui-navigation | dark | 94.8% | 96.6% | +1.8 |
| el-drag-and-drop | dark | 96.6% | 98.4% | +1.8 |
| el-sheet | light | 96.0% | 97.8% | +1.8 |
| el-diff-view | light | 95.9% | 97.6% | +1.7 |
| el-link | light | 94.7% | 96.5% | +1.7 |
| el-otp-input | dark | 96.5% | 98.2% | +1.7 |
| el-tabs | light | 93.7% | 95.4% | +1.7 |
| el-split-view | light | 97.7% | 99.3% | +1.6 |
| el-split-view | dark | 97.9% | 99.5% | +1.6 |
| el-diff-view | dark | 96.4% | 97.9% | +1.6 |
| el-accordion | light | 95.4% | 96.9% | +1.5 |
| el-tabs | dark | 95.8% | 97.3% | +1.5 |
| el-overlay | light | 93.8% | 95.3% | +1.5 |
| el-tooltip | light | 97.4% | 98.8% | +1.4 |
| el-link | dark | 95.9% | 97.4% | +1.4 |
| el-accordion | dark | 96.7% | 98.1% | +1.4 |
| el-sheet | dark | 97.0% | 98.3% | +1.4 |
| el-tooltip | dark | 97.8% | 99.1% | +1.3 |
| el-table | light | 97.7% | 99.0% | +1.2 |
| el-resizable | light | 97.2% | 98.2% | +1.1 |
| el-pagination | light | 96.3% | 97.3% | +1.1 |
| el-input | dark | 94.8% | 95.8% | +1.0 |
| el-resizable | dark | 97.8% | 98.7% | +0.9 |
| el-pagination | dark | 97.8% | 98.6% | +0.8 |
| el-title-bar | dark | 97.6% | 98.3% | +0.7 |
| el-table | dark | 98.7% | 99.2% | +0.6 |
| el-title-bar | light | 97.6% | 98.1% | +0.5 |
| guide-tailwind | light | 99.2% | 99.5% | +0.3 |
| guide-styling | light | 98.5% | 98.8% | +0.3 |
| guide-styling | dark | 98.8% | 99.0% | +0.3 |
| el-control-flow | light | 92.2% | 92.5% | +0.3 |
| el-control-flow | dark | 94.4% | 94.6% | +0.2 |
| guide-tailwind | dark | 99.1% | 99.3% | +0.2 |
| mod-canvas | light | 98.6% | 98.8% | +0.2 |
| mod-canvas | dark | 98.9% | 99.1% | +0.2 |
| el-canvas | light | 99.6% | 99.7% | +0.1 |
| el-canvas | dark | 99.6% | 99.7% | +0.1 |
| text-view | light | 96.6% | 96.6% | +0.0 |
| text-view | dark | 96.9% | 96.9% | +0.0 |
| guide-gestures | light | 98.4% | 98.4% | +0.0 |
| guide-gestures | dark | 98.6% | 98.6% | +0.0 |
| guide-canvas | light | 99.7% | 99.7% | +0.0 |
| guide-canvas | dark | 99.8% | 99.8% | +0.0 |
| el-emoji-picker | light | 96.8% | 96.7% | -0.2 |
| guide-lists | light | 99.3% | 98.9% | -0.4 |
| guide-lists | dark | 99.5% | 99.0% | -0.5 |
| el-emoji-picker | dark | 97.9% | 96.6% | -1.3 |
| el-plot-dots | light | 95.6% | 94.1% | -1.5 |
| el-plot-dots | dark | 97.5% | 95.9% | -1.5 |
| el-plot-treemap | light | 94.3% | 91.8% | -2.5 |
| el-plot-treemap | dark | 94.5% | 91.9% | -2.7 |
| el-plot-cells | dark | 91.6% | 87.4% | -4.1 |
| el-plot-cells | light | 90.5% | 86.2% | -4.3 |
