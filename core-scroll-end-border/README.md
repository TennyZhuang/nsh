# core: Scroll to the end of the content inside the trailing border

Six scroll views with a border, scrolled to their end: vertical, horizontal, borders of different widths, an absolutely placed child, right to left, and one with a maximum height. Colors and dark marks tell the items apart.

![Browser, NSH on the web and on Linux, before and after](before-after.png)

The browser column is Chrome drawing the same cases from plain HTML and CSS. Both web columns include the open fix that keeps a scroll view's border on its edges (#7544), as the border would otherwise be scrolled away.
