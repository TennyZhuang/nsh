# linux: Keep the line height on lines without text

An empty `<Text>` next to the same text with one letter in it, and texts that end in a line break. `14/20` is a font size of 14 with a line height of 20. A plain HTML box without text has no line at all, so the empty boxes of the browser's column hold a zero-width character.

![Browser, NSH on Linux before and after](before-after.png)

The browser column is Chrome drawing the same cases from plain HTML and CSS.
