# web: Draw inset shadows inside the border

`boxShadow` with `inset`, on views with a border: a ring inside a border, no border, four widths, one side, offset and blur, inset and outset together, a see-through border, a dashed one, a gradient, a child over it, a clipped child, and text over it.

![Browser, NSH on the web before and after](before-after.png)

The browser column is Chrome drawing the same cases from plain HTML and CSS. More cases, before and after: scroll views (not changed), `borderCurve: "continuous"`, `hitSlop`, and Tailwind's `border-2 inset-ring-4`.

![More cases, before and after](more-before-after.png)
