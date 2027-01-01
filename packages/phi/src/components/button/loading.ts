// Vue merges listeners, including .once and .capture variants. Remove activation
// handlers before merging while keeping focus, hover and tooltip events intact.
const activationListener = /^on(?:Click|Dblclick|Pointerdown|Pointerup|Mousedown|Mouseup|Keydown|Keyup|Keypress)(?:Once|Capture|Passive)*$/i;

export function loadingButtonAttrs(attrs: Record<string, unknown>) {
  return {
    ...Object.fromEntries(Object.entries(attrs).filter(([key]) => !activationListener.test(key))),
    "aria-disabled": "true",
    "aria-busy": "true",
    onClickCapture(event: MouseEvent) {
      // Enter in a form field also clicks the default submit button.
      event.preventDefault();
      event.stopPropagation();
    },
    onKeydown(event: KeyboardEvent) {
      if (event.key === "Enter" || event.key === " ") event.preventDefault();
    },
  };
}
