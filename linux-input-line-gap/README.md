# linux: Count the font's line gap in a multi-line Input's lines

Multi-line inputs without a `lineHeight`: a wrapped paragraph, hard line breaks with an empty line, Chinese and Latin, emoji, and a placeholder on two lines. The blue box is the size NSH measures for the input. It is the same before and after.

![Chrome, NSH on Linux before and after](before-after.png)

Before, the lines were not as tall as the box expects: text ended above its bottom, and Chinese lines were too tall, so the last line was cut off.

The boxes differ from Chrome's: Chrome makes lines with Chinese taller, and rounds line heights to whole pixels.
