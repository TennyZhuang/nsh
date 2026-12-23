# core: Size an `aspectRatio` box by the size it is flexed to

A box with an `aspectRatio`, sized by flex. Green is the size the browser gives it from plain HTML and CSS, red is a different size. NSH lays out the same on every platform, so this is a drawing of the sizes, not a screenshot of one platform.

![Browser, before and after](flexed.png)

## 432 combinations

Row or column, stretched or not, a set or open cross size, 18 ways to size the box, and no child, a small one or a large one.

| | Before | After |
|---|---|---|
| The same size as in the browser | 217 | **370** |

No combination that was right became wrong. Those that were wrong before or still are:

| Case | Browser | Before | After |
|---|---|---|---|
| row, flex-start: flex 1 | 200 × 100 | 200 × 0 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, child 3 | 200 × 100 | 200 × 3 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: main, grows | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: main, grows, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: main, grows, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: main, shrinks | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, flex-start: main, shrinks, child 3 | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, flex-start: main, shrinks, child 50 | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, flex-start: main 50%, grows | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: main 50%, grows, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: main 50%, grows, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: basis | 100 × 50 | 100 × 0 ✗ | 100 × 50 ✓ |
| row, flex-start: basis, child 3 | 100 × 50 | 100 × 3 ✗ | 100 × 50 ✓ |
| row, flex-start: nothing, child 3 | 3 × 1.5 | 3 × 3 ✗ | 3 × 2 ✓ |
| row, flex-start: nothing, child 50 | 50 × 25 | 50 × 50 ✗ | 50 × 25 ✓ |
| row, flex-start: flex 1, max main | 80 × 40 | 80 × 0 ✗ | 80 × 40 ✓ |
| row, flex-start: flex 1, max main, child 3 | 80 × 40 | 80 × 3 ✗ | 80 × 40 ✓ |
| row, flex-start: flex 1, min cross | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, min cross, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, min cross, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, max cross | 200 × 20 | 200 × 0 ✗ | 200 × 20 ✓ |
| row, flex-start: flex 1, max cross, child 3 | 200 × 20 | 40 × 3 ✗ | 40 × 20 ✗ |
| row, flex-start: flex 1, max cross, child 50 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, flex-start: main, max cross, grows | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, flex-start: main, max cross, grows, child 3 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, flex-start: main, max cross, grows, child 50 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, flex-start: cross, max main | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, flex-start: cross, max main, child 3 | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, flex-start: cross, max main, child 50 | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, flex-start: flex 1, padding | 200 × 100 | 200 × 12 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, padding, child 3 | 200 × 100 | 200 × 15 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, padding, child 50 | 200 × 100 | 200 × 62 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, content-box | 200 × 106 | 200 × 12 ✗ | 200 × 106 ✓ |
| row, flex-start: flex 1, content-box, child 3 | 200 × 106 | 200 × 15 ✗ | 200 × 106 ✓ |
| row, flex-start: flex 1, content-box, child 50 | 200 × 106 | 200 × 62 ✗ | 200 × 106 ✓ |
| row, flex-start: flex 1, min cross auto | 200 × 100 | 200 × 0 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, min cross auto, child 3 | 200 × 100 | 200 × 3 ✗ | 200 × 100 ✓ |
| row, flex-start: flex 1, min cross auto, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1 | 200 × 100 | 200 × 0 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, child 3 | 200 × 100 | 200 × 3 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main, grows | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main, grows, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main, grows, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main, shrinks | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main, shrinks, child 3 | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main, shrinks, child 50 | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main 50%, grows | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main 50%, grows, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: main 50%, grows, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: basis | 100 × 50 | 100 × 0 ✗ | 100 × 50 ✓ |
| row, flex-start, cross 70: basis, child 3 | 100 × 50 | 100 × 3 ✗ | 100 × 50 ✓ |
| row, flex-start, cross 70: nothing, child 3 | 3 × 1.5 | 3 × 3 ✗ | 3 × 1 ✓ |
| row, flex-start, cross 70: nothing, child 50 | 50 × 25 | 50 × 50 ✗ | 50 × 25 ✓ |
| row, flex-start, cross 70: flex 1, max main | 80 × 40 | 80 × 0 ✗ | 80 × 40 ✓ |
| row, flex-start, cross 70: flex 1, max main, child 3 | 80 × 40 | 80 × 3 ✗ | 80 × 40 ✓ |
| row, flex-start, cross 70: flex 1, min cross | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, min cross, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, min cross, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, max cross | 200 × 20 | 200 × 0 ✗ | 200 × 20 ✓ |
| row, flex-start, cross 70: flex 1, max cross, child 3 | 200 × 20 | 40 × 3 ✗ | 40 × 20 ✗ |
| row, flex-start, cross 70: flex 1, max cross, child 50 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, flex-start, cross 70: main, max cross, grows | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, flex-start, cross 70: main, max cross, grows, child 3 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, flex-start, cross 70: main, max cross, grows, child 50 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, flex-start, cross 70: cross, max main | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, flex-start, cross 70: cross, max main, child 3 | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, flex-start, cross 70: cross, max main, child 50 | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, flex-start, cross 70: flex 1, padding | 200 × 100 | 200 × 12 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, padding, child 3 | 200 × 100 | 200 × 15 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, padding, child 50 | 200 × 100 | 200 × 62 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, content-box | 200 × 106 | 200 × 12 ✗ | 200 × 106 ✓ |
| row, flex-start, cross 70: flex 1, content-box, child 3 | 200 × 106 | 200 × 15 ✗ | 200 × 106 ✓ |
| row, flex-start, cross 70: flex 1, content-box, child 50 | 200 × 106 | 200 × 62 ✗ | 200 × 106 ✓ |
| row, flex-start, cross 70: flex 1, min cross auto | 200 × 100 | 200 × 0 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, min cross auto, child 3 | 200 × 100 | 200 × 3 ✗ | 200 × 100 ✓ |
| row, flex-start, cross 70: flex 1, min cross auto, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1 | 200 × 100 | 200 × 0 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, child 3 | 200 × 100 | 200 × 3 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: main, grows | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: main, grows, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: main, grows, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: main, shrinks | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, stretch: main, shrinks, child 3 | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, stretch: main, shrinks, child 50 | 200 × 100 | 200 × 200 ✗ | 200 × 100 ✓ |
| row, stretch: main 50%, grows | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: main 50%, grows, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: main 50%, grows, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: basis | 100 × 50 | 100 × 0 ✗ | 100 × 50 ✓ |
| row, stretch: basis, child 3 | 100 × 50 | 100 × 3 ✗ | 100 × 50 ✓ |
| row, stretch: nothing, child 3 | 3 × 1.5 | 6 × 3 ✗ | 3 × 1 ✓ |
| row, stretch: nothing, child 50 | 50 × 25 | 100 × 50 ✗ | 50 × 25 ✓ |
| row, stretch: flex 1, max main | 80 × 40 | 80 × 0 ✗ | 80 × 40 ✓ |
| row, stretch: flex 1, max main, child 3 | 80 × 40 | 80 × 3 ✗ | 80 × 40 ✓ |
| row, stretch: flex 1, min cross | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, min cross, child 3 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, min cross, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, max cross | 200 × 20 | 200 × 0 ✗ | 200 × 20 ✓ |
| row, stretch: flex 1, max cross, child 3 | 200 × 20 | 40 × 3 ✗ | 40 × 20 ✗ |
| row, stretch: flex 1, max cross, child 50 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch: main, max cross, grows | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch: main, max cross, grows, child 3 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch: main, max cross, grows, child 50 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch: cross, max main | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, stretch: cross, max main, child 3 | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, stretch: cross, max main, child 50 | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, stretch: flex 1, padding | 200 × 100 | 200 × 12 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, padding, child 3 | 200 × 100 | 200 × 15 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, padding, child 50 | 200 × 100 | 200 × 62 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, content-box | 200 × 106 | 200 × 12 ✗ | 200 × 106 ✓ |
| row, stretch: flex 1, content-box, child 3 | 200 × 106 | 200 × 15 ✗ | 200 × 106 ✓ |
| row, stretch: flex 1, content-box, child 50 | 200 × 106 | 200 × 62 ✗ | 200 × 106 ✓ |
| row, stretch: flex 1, min cross auto | 200 × 100 | 200 × 0 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, min cross auto, child 3 | 200 × 100 | 200 × 3 ✗ | 200 × 100 ✓ |
| row, stretch: flex 1, min cross auto, child 50 | 200 × 100 | 200 × 50 ✗ | 200 × 100 ✓ |
| row, stretch, cross 70: flex 1, max cross, child 3 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch, cross 70: flex 1, max cross, child 50 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch, cross 70: main, max cross, grows | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch, cross 70: main, max cross, grows, child 3 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch, cross 70: main, max cross, grows, child 50 | 200 × 20 | 40 × 20 ✗ | 40 × 20 ✗ |
| row, stretch, cross 70: cross, max main | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, stretch, cross 70: cross, max main, child 3 | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| row, stretch, cross 70: cross, max main, child 50 | 90 × 60 | 90 × 45 ✗ | 90 × 45 ✗ |
| column, flex-start: flex 1 | 100 × 200 | 0 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, child 3 | 100 × 200 | 3 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main, grows | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main, grows, child 3 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main, grows, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main, shrinks | 100 × 200 | 200 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main, shrinks, child 3 | 100 × 200 | 200 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main, shrinks, child 50 | 100 × 200 | 200 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main 50%, grows | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main 50%, grows, child 3 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: main 50%, grows, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: basis | 50 × 100 | 0 × 100 ✗ | 50 × 100 ✓ |
| column, flex-start: basis, child 3 | 50 × 100 | 3 × 100 ✗ | 50 × 100 ✓ |
| column, flex-start: nothing, child 3 | 3 × 6 | 3 × 3 ✗ | 3 × 3 ✗ |
| column, flex-start: nothing, child 50 | 50 × 100 | 50 × 50 ✗ | 50 × 50 ✗ |
| column, flex-start: flex 1, max main | 40 × 80 | 0 × 80 ✗ | 40 × 80 ✓ |
| column, flex-start: flex 1, max main, child 3 | 40 × 80 | 3 × 80 ✗ | 40 × 80 ✓ |
| column, flex-start: flex 1, min cross | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, min cross, child 3 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, min cross, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, max cross | 20 × 200 | 0 × 200 ✗ | 20 × 200 ✓ |
| column, flex-start: flex 1, max cross, child 3 | 20 × 200 | 3 × 200 ✗ | 20 × 200 ✓ |
| column, flex-start: main, max cross, grows | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, flex-start: main, max cross, grows, child 3 | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, flex-start: main, max cross, grows, child 50 | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, flex-start: cross, max main | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, flex-start: cross, max main, child 3 | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, flex-start: cross, max main, child 50 | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, flex-start: flex 1, padding | 100 × 200 | 12 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, padding, child 3 | 100 × 200 | 15 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, padding, child 50 | 100 × 200 | 62 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, content-box | 106 × 200 | 12 × 200 ✗ | 106 × 200 ✓ |
| column, flex-start: flex 1, content-box, child 3 | 106 × 200 | 15 × 200 ✗ | 106 × 200 ✓ |
| column, flex-start: flex 1, content-box, child 50 | 106 × 200 | 62 × 200 ✗ | 106 × 200 ✓ |
| column, flex-start: flex 1, min cross auto | 100 × 200 | 0 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, min cross auto, child 3 | 100 × 200 | 3 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start: flex 1, min cross auto, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1 | 100 × 200 | 0 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, child 3 | 100 × 200 | 3 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main, grows | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main, grows, child 3 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main, grows, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main, shrinks | 100 × 200 | 200 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main, shrinks, child 3 | 100 × 200 | 200 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main, shrinks, child 50 | 100 × 200 | 200 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main 50%, grows | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main 50%, grows, child 3 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: main 50%, grows, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: basis | 50 × 100 | 0 × 100 ✗ | 50 × 100 ✓ |
| column, flex-start, cross 70: basis, child 3 | 50 × 100 | 3 × 100 ✗ | 50 × 100 ✓ |
| column, flex-start, cross 70: nothing, child 3 | 3 × 6 | 3 × 3 ✗ | 3 × 3 ✗ |
| column, flex-start, cross 70: nothing, child 50 | 50 × 100 | 50 × 50 ✗ | 50 × 50 ✗ |
| column, flex-start, cross 70: flex 1, max main | 40 × 80 | 0 × 80 ✗ | 40 × 80 ✓ |
| column, flex-start, cross 70: flex 1, max main, child 3 | 40 × 80 | 3 × 80 ✗ | 40 × 80 ✓ |
| column, flex-start, cross 70: flex 1, min cross | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, min cross, child 3 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, min cross, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, max cross | 20 × 200 | 0 × 200 ✗ | 20 × 200 ✓ |
| column, flex-start, cross 70: flex 1, max cross, child 3 | 20 × 200 | 3 × 200 ✗ | 20 × 200 ✓ |
| column, flex-start, cross 70: main, max cross, grows | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, flex-start, cross 70: main, max cross, grows, child 3 | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, flex-start, cross 70: main, max cross, grows, child 50 | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, flex-start, cross 70: cross, max main | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, flex-start, cross 70: cross, max main, child 3 | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, flex-start, cross 70: cross, max main, child 50 | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, flex-start, cross 70: flex 1, padding | 100 × 200 | 12 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, padding, child 3 | 100 × 200 | 15 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, padding, child 50 | 100 × 200 | 62 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, content-box | 106 × 200 | 12 × 200 ✗ | 106 × 200 ✓ |
| column, flex-start, cross 70: flex 1, content-box, child 3 | 106 × 200 | 15 × 200 ✗ | 106 × 200 ✓ |
| column, flex-start, cross 70: flex 1, content-box, child 50 | 106 × 200 | 62 × 200 ✗ | 106 × 200 ✓ |
| column, flex-start, cross 70: flex 1, min cross auto | 100 × 200 | 0 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, min cross auto, child 3 | 100 × 200 | 3 × 200 ✗ | 100 × 200 ✓ |
| column, flex-start, cross 70: flex 1, min cross auto, child 50 | 100 × 200 | 50 × 200 ✗ | 100 × 200 ✓ |
| column, stretch: main, max cross, grows | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, stretch: main, max cross, grows, child 3 | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, stretch: main, max cross, grows, child 50 | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, stretch: cross, max main | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, stretch: cross, max main, child 3 | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, stretch: cross, max main, child 50 | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, stretch, cross 70: flex 1, max main, child 3 | 70 × 80 | 40 × 80 ✗ | 40 × 80 ✗ |
| column, stretch, cross 70: flex 1, max main, child 50 | 70 × 80 | 40 × 80 ✗ | 40 × 80 ✗ |
| column, stretch, cross 70: main, max cross, grows | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, stretch, cross 70: main, max cross, grows, child 3 | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, stretch, cross 70: main, max cross, grows, child 50 | 20 × 200 | 20 × 40 ✗ | 20 × 40 ✗ |
| column, stretch, cross 70: cross, max main | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, stretch, cross 70: cross, max main, child 3 | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
| column, stretch, cross 70: cross, max main, child 50 | 60 × 90 | 45 × 90 ✗ | 45 × 90 ✗ |
