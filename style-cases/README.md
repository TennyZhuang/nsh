# Tricky layout and typesetting cases

84 small cases, each drawn three ways: by the browser from plain HTML and CSS, by NSH on the web and by NSH on Linux (GTK 4). The browser is the reference: NSH's own web target shares NSH's layout, so it cannot show a mistake in it.
The boxes of 69 cases on the web and 67 on Linux are within a point of the browser's. The Linux run is without the line gap fix.

## Look like bugs

| Case | Browser | NSH | Where |
|---|---|---|---|
| `flex: 1` with `aspectRatio: 5` in a row 200 wide with `alignItems: "flex-start"` | 200 × 40 | **200 × 0** | Every target |
| `width: 100, flexGrow: 1, aspectRatio: 5`, grown to 200 | 200 × 40 | 200 × 20 | Every target |
| `height: 40, aspectRatio: 4, maxWidth: 100` | 100 × 40 | 100 × 25 | Every target |
| Glyphs of a line shorter than its font | drawn | cut | Linux |
| Several spaces where a line wraps (`"aaaa bbbb    cccc"`, 80 wide) | 2 lines | 3 lines | Linux |

## Differences that look intended

- A fallback font (Chinese, emoji) does not make a line taller: NSH keeps the main font's line.
- A break at the end of a text shows an empty line.
- The space after the last letter of a letter-spaced text is left out.
- A wrapped text is as wide as its widest line, not as wide as it may be.

"A break before the cut" differs because of how the reference page cuts a single line, not because of NSH.

## Sizes and positions

![Sizes and positions](sizing.png)

## Flex

![Flex](flex.png)

## Grid

![Grid](grid.png)

## Wrapping

![Wrapping](wrapping.png)

## Cut text

![Cut text](clamping.png)

## Lines

![Lines](lines.png)

## Right to left

![Right to left](bidi.png)

The cases are in [cases.js](cases.js).
