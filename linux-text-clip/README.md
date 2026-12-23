# linux: Draw glyphs past the text's frame

The same text drawn by the browser (plain HTML and CSS) and by NSH on Linux (GTK 4), before and after the change.

## A `lineHeight` shorter than the font

24 pt text with `lineHeight: 16`: Linux cut the rings and accents off `ÅÉ` and the ends off `gjpqy`.

![tight line height](tight-line-height.png)

## Lines of every kind

![lines](lines.png)
