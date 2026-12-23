# core: Keep an image at its natural size in a box sized by its content

Eight areas, 215 wide, each with a box sized by its content around a 60 × 40 image that has no size of its own. The browser column is plain HTML and CSS in Chrome; the other two are NSH on Linux.

Before, the image grew to the width of the area and took the box with it. Now it keeps its natural size. Below a wider item (fourth row) it stretches to that item's width and no further.

![before and after](before-after.png)
