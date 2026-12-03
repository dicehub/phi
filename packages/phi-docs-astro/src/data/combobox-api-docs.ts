export const subComponents = [
  { component: "Combobox.Root", description: "Manages value, filtering, open state, and field state." },
  { component: "Combobox.TriggerInput", description: "Searchable input trigger with clear and menu controls. Set as-child to forward input behavior to one custom control." },
  { component: "Combobox.TriggerValue", description: "Button-like value trigger. Set as-child to forward trigger behavior to one custom control." },
  { component: "Combobox.TriggerMultipleWithInput", description: "Multi-select trigger with removable chips and inline search." },
  { component: "Combobox.Content", description: "Positioned dropdown panel. Accepts all Ark positioning options." },
  { component: "Combobox.Input", description: "Search input flush with the dropdown top and side edges, with square bottom corners." },
  { component: "Combobox.List", description: "Listbox container. Can render collection items automatically." },
  { component: "Combobox.Item", description: "Selectable option with selected indicator." },
  { component: "Combobox.Group", description: "Groups related options." },
  { component: "Combobox.GroupLabel", description: "Accessible group heading." },
  { component: "Combobox.Chip", description: "Selected item chip used by the multi-select trigger." },
  { component: "Combobox.Empty", description: "Fallback content when the filtered collection is empty." },
] as const;

const triggerAriaProps = [
  { name: "aria-label", type: "string", defaultValue: "-", description: "Accessible name for the value trigger or multi-select search input." },
  { name: "aria-labelledby", type: "string", defaultValue: "-", description: "Space-separated IDs of elements that name the trigger or input." },
  { name: "aria-describedby", type: "string", defaultValue: "-", description: "Description IDs combined with the root description and error IDs, without duplicates." },
] as const;

export const apiGroups = [
  {
    title: "Combobox.Root",
    id: "combobox-root-api",
    props: [
      { name: "collection", type: "ListCollection", defaultValue: "-", description: "Ark collection used for labels, values, disabled items, and filtering." },
      { name: "items", type: "unknown[]", defaultValue: "[]", description: "Convenience input for creating a collection inside Phi." },
      { name: "modelValue", type: "string[]", defaultValue: "-", description: "Controlled selected values. Use v-model in Vue." },
      { name: "defaultValue", type: "string[]", defaultValue: "[]", description: "Initial selected values for uncontrolled usage." },
      { name: "multiple", type: "boolean", defaultValue: "false", description: "Allows more than one selected value." },
      { name: "size", type: '"xs" | "sm" | "base" | "lg"', defaultValue: '"base"', description: "Sets trigger height, padding, and font size." },
      { name: "label", type: "string", defaultValue: "-", description: "Optional field label." },
      { name: "description", type: "string", defaultValue: "-", description: "Optional helper text." },
      { name: "error", type: "string", defaultValue: "-", description: "Shows error text and marks the field invalid." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables input and trigger interactions." },
      { name: "closeOnSelect", type: "boolean", defaultValue: "true", description: "Closes the dropdown after selecting a single item." },
      { name: "positioning", type: "ComboboxPositioningOptions", defaultValue: '{ placement: "bottom-start", gutter: 4 }', description: "Base Ark positioning options. Direct Content props override matching values." },
    ],
  },
  {
    title: "Combobox.Item",
    id: "combobox-item-api",
    props: [
      { name: "item", type: "unknown", defaultValue: "-", description: "Collection item rendered as an option." },
      { name: "value", type: "unknown", defaultValue: "-", description: "Fallback item prop for simple values." },
    ],
  },
  {
    title: "Combobox.TriggerInput",
    id: "combobox-trigger-input-api",
    props: [
      { name: "asChild", type: "boolean", defaultValue: "false", description: "Merges Ark UI input behavior into the single default-slot child." },
      { name: "default slot", type: "component", defaultValue: "-", description: "Custom input control used when `asChild` is true." },
    ],
  },
  {
    title: "Combobox.TriggerValue",
    id: "combobox-trigger-value-api",
    props: [
      { name: "asChild", type: "boolean", defaultValue: "false", description: "Merges Ark UI trigger behavior into the single default-slot child." },
      { name: "default slot", type: "{ items; label; value }", defaultValue: "-", description: "Value state for the default trigger or one custom trigger child." },
      ...triggerAriaProps,
    ],
  },
  {
    title: "Combobox.TriggerMultipleWithInput",
    id: "combobox-trigger-multiple-api",
    props: [
      { name: "inputSide", type: '"right" | "top"', defaultValue: '"right"', description: "Places the search input beside or above the wrapping chips. The full control anchors the menu and shows the focus ring." },
      ...triggerAriaProps,
    ],
  },
  {
    title: "Combobox.Content",
    id: "combobox-content-api",
    props: [
      { name: "class", type: "string", defaultValue: "-", description: "Additional classes for dropdown width, height, and appearance." },
      { name: "arrowPadding", type: "number", defaultValue: "Root value", description: "Minimum space between an arrow and a content corner." },
      { name: "boundary", type: 'Boundary | (() => Boundary) | "clipping-ancestors"', defaultValue: "Root value", description: "Boundary used to detect popup overflow." },
      { name: "fitViewport", type: "boolean", defaultValue: "Root value", description: "Limits the popup to the available viewport size." },
      { name: "flip", type: "boolean | Placement[]", defaultValue: "Root value", description: "Changes placement when the preferred side has no space." },
      { name: "getAnchorElement", type: "() => HTMLElement | VirtualElement | null", defaultValue: "Root value", description: "Returns a custom anchor element for the popup." },
      { name: "getAnchorRect", type: "(element) => AnchorRect | null", defaultValue: "Root value", description: "Deprecated anchor rectangle callback. Use getAnchorElement." },
      { name: "gutter", type: "number", defaultValue: "4", description: "Gap between the anchor and popup on the main axis." },
      { name: "hideWhenDetached", type: "boolean", defaultValue: "Root value", description: "Hides the popup when its anchor is detached." },
      { name: "listeners", type: "boolean | AutoUpdateOptions", defaultValue: "Root value", description: "Controls automatic position update listeners." },
      { name: "offset", type: "{ mainAxis?: number; crossAxis?: number }", defaultValue: "Root value", description: "Adds main-axis and cross-axis offsets." },
      { name: "onComplete", type: "(data: ComputePositionReturn) => void", defaultValue: "Root value", description: "Runs after Floating UI computes a position." },
      { name: "onPositioned", type: "(data: { placed: boolean }) => void", defaultValue: "Root value", description: "Runs when the popup placement state changes." },
      { name: "overflowPadding", type: "number", defaultValue: "Root value", description: "Keeps this space between the popup and overflow boundary." },
      { name: "overlap", type: "boolean", defaultValue: "Root value", description: "Allows the popup to overlap its anchor." },
      { name: "placement", type: "Placement", defaultValue: '"bottom-start"', description: "Sets the preferred side and alignment." },
      { name: "restoreStyles", type: "boolean", defaultValue: "Root value", description: "Restores positioning styles during cleanup." },
      { name: "sameWidth", type: "boolean", defaultValue: "Root value", description: "Matches the popup width to the anchor width." },
      { name: "shift", type: "number", defaultValue: "Root value", description: "Moves the popup along the alignment axis when it overflows." },
      { name: "sizeMiddleware", type: "boolean", defaultValue: "Root value", description: "Controls Floating UI size calculations." },
      { name: "slide", type: "boolean", defaultValue: "Root value", description: "Slides the popup to keep it inside the boundary." },
      { name: "strategy", type: '"absolute" | "fixed"', defaultValue: "Root value", description: "Sets the CSS positioning strategy." },
      { name: "updatePosition", type: "({ updatePosition, floatingElement }) => void", defaultValue: "Root value", description: "Receives a callback for manual position updates." },
    ],
  },
] as const;
