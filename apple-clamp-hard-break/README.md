# text: Keep the next paragraph off a cut line on macOS and iOS

Text cut by `numberOfLines` where a line break follows: with an ellipsis and with `textOverflow: "clip"`, in one line and in two, right to left, with a space before the break, on an empty line, and with a break at the very end.

![Browser, NSH on macOS and in the iOS Simulator, before and after](before-after.png)

The browser column is Chrome drawing the same cases with `-webkit-line-clamp`. Two rows differ from it on purpose: NSH never puts an ellipsis after a space, and it fills a line that is cut in the middle of a paragraph with the characters that fit.
