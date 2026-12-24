# linux: Count the font's line gap in a multi-line Input's lines

Multi-line inputs without a `lineHeight`: a wrapped paragraph, hard line breaks with an empty line, Chinese and Latin, emoji, and a placeholder on two lines. The blue box is the size NSH measures for the input. It is the same before and after.

![Chrome, NSH on Linux before and after](before-after.png)

Before, the lines were not as tall as the box expects: text ended above its bottom, and Chinese lines were too tall, so the last line was cut off.

The boxes differ from Chrome's: Chrome makes lines with Chinese taller, and rounds line heights to whole pixels.

## One Chinese character or emoji in a Latin paragraph

`<Text>`, then the multi-line input on `main`, in this change as first reviewed, and in a later version, which looks the same here. As reviewed, one Chinese character squeezed the whole paragraph; now only its own characters are fitted to the line.

![one character](one-character.png)

## Which lines keep their spacing

`main`, this change as reviewed before, and now, where the line heights no longer depend on the width. Beside a long Latin phrase, wrapped lines of Chinese alone are set tighter.

![Four mixed paragraphs](looks.png)

## Chinese beside Liberation Mono

Paragraphs of Chinese with a URL, in Liberation Mono at 13 and 18 px and in Liberation Sans at 16 px: `main`, this change as reviewed at 3ca4a34c7, and now. Lines of Chinese alone ran into each other in Liberation Mono. Liberation Sans looks as before.

![Three paragraphs](mono.png)
