# web: Draw `none` and `scale-down` images at their size in points

The same 40 x 30 point picture as a 1x, an `@2x` and an `@3x` file, in boxes with `objectFit` `none` and `scale-down`. The browser column is plain HTML and CSS in Chrome with the 1x file; the others are NSH on the web in the same Chrome.

Before, the `@2x` and `@3x` files were drawn two and three times too large and cut off by the box. The box itself had the right size. After, all three look the same.

![before and after](before-after.png)
