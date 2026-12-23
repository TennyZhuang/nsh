# web: Justify text

`textAlign: "justify"` on ten texts: a plain paragraph, a hard break, right to left, `letterSpacing`, spans of several sizes with a background and a link, inline views, `numberOfLines` with an ellipsis and with `textOverflow: "clip"`, a tab, and Chinese.

![Browser, NSH on the web before and after](before-after.png)

The browser column is Chrome drawing the same cases from plain HTML and CSS.

Still different from the browser: the line that ends in an ellipsis, the line with a tab, and Chinese without spaces stay at the start.
