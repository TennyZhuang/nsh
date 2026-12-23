# core: Keep a list's cells inside its borders

Lists with a border: at their start, at their end, horizontal with borders of different widths, with sticky rows (dark) and padding, and in three columns. Colors and dark marks tell the rows apart.

![Browser, NSH on the web and on Linux, before and after](before-after.png)

The browser column is Chrome drawing the same cases from plain HTML and CSS. Both web columns include the open fix that keeps a list's border on its edges (#7544). One grid column is still a pixel wider than in the browser, as in grids without a border.
