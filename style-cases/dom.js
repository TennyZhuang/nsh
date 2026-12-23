const PX = new Set(["flex","flexGrow","flexShrink","opacity","zIndex","fontWeight","aspectRatio","order"]);
const NAMES = { paddingStart: "paddingInlineStart", paddingEnd: "paddingInlineEnd", marginStart: "marginInlineStart", marginEnd: "marginInlineEnd", start: "insetInlineStart", end: "insetInlineEnd", writingDirection: "direction" };
function css(el, st) {
  for (let [k, x] of Object.entries(st)) {
    if (k === "numberOfLines") { el.style.overflow = "hidden"; if (x === 1) { el.style.whiteSpace = "pre"; el.style.textOverflow = "ellipsis"; } else { el.style.display = "-webkit-box"; el.style.webkitBoxOrient = "vertical"; el.style.webkitLineClamp = x; } continue; }
    const u = typeof x === "number" && !PX.has(k) ? x + "px" : String(x);
    const each = { marginHorizontal: ["marginLeft", "marginRight"], paddingHorizontal: ["paddingLeft", "paddingRight"], marginVertical: ["marginTop", "marginBottom"], paddingVertical: ["paddingTop", "paddingBottom"] }[k] ?? [NAMES[k] ?? k];
    if (k === "flex") el.style.flex = `${x} ${x} 0px`; else for (const n of each) { el.style[n] = u; if (!el.style[n]) console.error("rejected", n, u); }
  }
}
function dom(n) {
  if (typeof n === "string") return document.createTextNode(n);
  const el = document.createElement(n.k === "s" ? "span" : "div"); el.className = n.k; css(el, n.style); el.append(...n.c.map(dom)); return el;
}
