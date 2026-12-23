# linux: Draw glyphs past the text's frame

The same text drawn by the browser (plain HTML and CSS) and by NSH on Linux (GTK 4), before and after the change.

## A `lineHeight` shorter than the font

24 pt text with `lineHeight: 16`: Linux cut the rings and accents off `ÅÉ` and the ends off `gjpqy`.

![tight line height](tight-line-height.png)

## Lines of every kind

![lines](lines.png)

## The same text at different places on the page

`fontSize` / `lineHeight` 24/16, 28/20, 36/24 and 48/32, each at five offsets a fifth of a point apart. Counting a line only by its baseline still cut it where rounding left the frame a little shorter; counting its box as well draws it the same everywhere.

![offsets](tight-offsets.png)
