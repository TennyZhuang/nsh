# android: Show the outline of a view that clips its content

Views with `overflow: "hidden"` and an outline on Android 15: square, rounded, with a shadow, and with an outline that shows while the input inside has the focus.

![Outlines on clipped views, before and after](before-after.png)

## Canvas and shader effects under an outline

Before is the first version of the pull request, after is the current one.

![A rounded canvas and a rounded shader effect with an outline, before and after](canvas-shader.png)
