---
"@dicehub/phi": patch
---

`Button` keeps keyboard focus while loading, even when `disabled` is also set. It reports `aria-disabled` and `aria-busy` and blocks activation and form submission until loading ends.
