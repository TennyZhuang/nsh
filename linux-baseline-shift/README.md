# linux: Shift the baseline of spans with verticalAlign

`verticalAlign` on a nested `<Text>`: `super` and `sub`, 12 and -9 points, 50% and -50%, with a background, with decorations, in a `lineHeight` of 26 (a superscript, and 16 points up), wrapped, in Chinese, nested and right aligned, and alone.

![Browser, NSH on Linux before and after](shift.png)

The browser column is Chrome drawing the same texts from plain HTML and CSS. With a fixed `lineHeight` the browser grows the line by the whole shift. NSH grows it only where the small text reaches past the line, on Linux now as on iOS, macOS, Windows and Android.
