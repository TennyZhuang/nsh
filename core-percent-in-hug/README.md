# core: Fit a box to its content's percentages

Ten boxes sized by their content (`alignSelf: "flex-start"` in a column 200 wide). In each, an item uses a percentage of the box's width: padding, a margin, a width or a maximum width. The browser column is plain HTML and CSS in Chrome; the other two are NSH on Linux.

Before, the box kept a height measured without the percentages. Its content painted past it, and what came next landed on top.

![before and after](before-after.png)
