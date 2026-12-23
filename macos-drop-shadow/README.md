# macos: Keep a `drop-shadow()` when the appearance changes

Three images with a `filter: drop-shadow()`, in Chrome (plain HTML and CSS) and in NSH on macOS, after the window's appearance was set. Before, AppKit had cleared the shadows.

![before and after](before-after.png)
