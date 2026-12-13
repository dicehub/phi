// These expectations are independent of the navigation data used to render the pages.
export const componentContents = [
  {
    slug: "breadcrumbs",
    labels: [
      "Installation", "Usage", "Examples", "Basic", "Loading", "Root", "Clipboard", "Localization",
      "API Reference", "Breadcrumbs", "Breadcrumbs.Link", "Breadcrumbs.Current", "Breadcrumbs.Separator",
      "Breadcrumbs.Clipboard",
    ],
    excluded: ["preview"],
    children: { examples: 4, "api-reference": 5 },
  },
  {
    slug: "button",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Variants", "Sizes", "With Icon",
      "Icon Only", "Loading State", "Disabled State", "Title", "Link as Button", "API Reference",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 8 },
  },
  {
    slug: "checkbox",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Default", "Checked", "Indeterminate",
      "Label First Layout", "Disabled", "Error", "Checkbox Group", "Checkbox Group with Error",
      "Visually Hidden Legend", "Custom Legend Styling", "Checkbox Card", "Checkbox Card (Horizontal)",
      "Checkbox Card (Control First)", "Standalone Checkbox Card", "API Reference", "Checkbox",
      "Checkbox.Group", "Checkbox.Legend", "Checkbox.Item", "Accessibility", "Label Requirement",
      "Keyboard Navigation", "Screen Readers",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 14, "api-reference": 4, accessibility: 3 },
  },
  {
    slug: "clipboard-text",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Short Text", "API Key",
      "Copy Alternate Text", "Long Text", "With Tooltip", "Masked Values", "API Reference",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 6 },
  },
  {
    slug: "code-highlighted",
    labels: [
      "Overview", "Installation", "Basic Usage", "Examples", "Languages", "Highlight Lines",
      "Custom Highlight Color", "Line Numbers", "Copy Button", "Full Featured", "Plain", "Shared Provider",
      "Themes", "Server-Side Usage", "One-off Highlighting", "Reusable Highlighter", "Custom Composable",
      "Internationalization", "Framework Integration", "Vue Router", "Astro Static", "Plain Code",
      "API Reference", "ShikiProvider", "CodeHighlighted", "useShikiHighlighter",
    ],
    excluded: ["preview", "bundle-size", "migration"],
    children: { examples: 8, "server-side-usage": 2, "framework-integration": 2, "api-reference": 3 },
  },
  {
    slug: "collapsible",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "With Default Styling", "Custom Trigger", "Examples",
      "Basic", "Multiple Items", "Custom Trigger", "Keep Mounted", "Accordion Pattern", "Sub-components",
      "API Reference", "Collapsible.Root", "Collapsible.Trigger", "Collapsible.Panel",
      "Collapsible.DefaultTrigger", "Collapsible.DefaultPanel",
    ],
    excluded: ["preview"],
    children: { installation: 2, usage: 2, examples: 5, "api-reference": 5 },
  },
  {
    slug: "combobox",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Sizes", "Searchable Item Inside",
      "Searchable Select with Placeholder", "Custom Trigger", "Grouped", "Multiple", "With Field",
      "Disabled", "Disabled Items", "Error State", "Positioning and Dropdown Size",
      "Accessible Names and Descriptions", "Sub-components", "API Reference", "Combobox.Root",
      "Combobox.Item", "Combobox.TriggerInput", "Combobox.TriggerValue",
      "Combobox.TriggerMultipleWithInput", "Combobox.Content",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 10, "api-reference": 6 },
  },
  {
    slug: "command-palette",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Keyboard Navigation", "Examples",
      "With Grouped Items", "Simple Flat List", "Loading State", "Disabling Browser Autocomplete",
      "ResultItem with Breadcrumbs", "Component Parts", "CommandPalette.Root", "CommandPalette.Dialog",
      "CommandPalette.Panel", "CommandPalette.Input", "CommandPalette.List", "CommandPalette.Results",
      "CommandPalette.Group", "CommandPalette.GroupLabel", "CommandPalette.Items", "CommandPalette.Item",
      "CommandPalette.ResultItem", "CommandPalette.HighlightedText", "CommandPalette.Empty",
      "CommandPalette.Loading", "CommandPalette.Footer", "API Reference", "CommandPalette.Root Props",
      "CommandPalette.ResultItem Props",
    ],
    excluded: ["preview"],
  },
  {
    slug: "date-picker",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Single Date", "Multiple Dates",
      "Date Range", "Outside-Month Days", "Range Constraints", "Popup", "Popup Range", "Range Presets",
      "Disabled Dates with Usage Limits", "Usage Limits", "Full Popup Example", "Sub-components",
      "API Reference", "DatePicker.Root", "DatePicker.Calendar", "DatePicker.Content",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 11, "api-reference": 3 },
  },
  {
    slug: "dialog",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Dialog vs Alert Dialog", "Examples", "Basic Dialog",
      "Alert Dialog (role=\"alertdialog\")", "Confirmation Dialog", "With Actions", "Max Width Override",
      "With Select", "With Combobox", "With Dropdown", "Long Content", "Scrollable Body", "Sub-components",
      "API Reference", "Dialog", "Dialog.Root", "Dialog Parts",
    ],
  },
  {
    slug: "dicehub-logo",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Glyph Only", "Color Variants",
      "Glyph Color Variants", "Sizing", "Brand Assets Menu", "PoweredByDicehub", "Basic Usage",
      "Color Variants", "Footer Example", "SVG Generation", "API Reference", "DicehubLogo",
      "PoweredByDicehub",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 5, "powered-by-dicehub": 3, "api-reference": 2 },
  },
  {
    slug: "dropdown",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Icon Alignment", "Basic Dropdown",
      "Inset Items", "Handling Item Clicks", "Checkbox Items", "Nested Menu with Radio Selection",
      "Custom Trigger with Avatar", "Navigation Links", "API Reference", "DropdownMenu",
      "DropdownMenu.Trigger", "DropdownMenu.Content", "DropdownMenu.Item", "DropdownMenu.LinkItem",
      "DropdownMenu.CheckboxItem", "DropdownMenu.Group", "DropdownMenu.Label", "DropdownMenu.Sub",
      "DropdownMenu.SubTrigger", "DropdownMenu.SubContent", "DropdownMenu.Separator",
      "DropdownMenu.Shortcut", "DropdownMenu.RadioGroup", "DropdownMenu.RadioItem",
      "DropdownMenu.RadioItemIndicator",
    ],
    excluded: ["preview"],
  },
  {
    slug: "empty",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Basic", "Sizes", "With Command Line",
      "With Actions", "Minimal", "API Reference",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 5 },
  },
  {
    slug: "flow",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Sequential Flow", "Parallel Branches",
      "Vertical Orientation", "Custom Node Styling", "Centered Alignment", "Complex Flow",
      "Custom Anchor Points", "Panning Large Diagrams", "Disabled Nodes", "Parallel Node Alignment",
      "Other Examples", "Nested Node Lists in Parallel", "Components", "Flow", "Flow.Node", "Flow.Anchor",
      "Flow.Parallel", "Flow.List",
    ],
    excluded: ["preview"],
  },
  {
    slug: "grid",
    labels: [
      "Installation", "Barrel", "Granular", "Grid Variants", "Asymmetric Layouts", "Gap Sizes",
      "Mobile Dividers", "All Variants", "API Reference", "Grid", "GridItem",
    ],
    excluded: ["preview"],
  },
  {
    slug: "input",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "With Built-in Field (Recommended)",
      "Bare Input (Custom Layouts)", "Examples", "With Label and Description", "With Error (String)",
      "With Error (Validation Object)", "Input Sizes", "Disabled", "Optional Field", "With Label Tooltip",
      "Rich Label", "Controlled with v-model", "Controlled with valueChange", "Bare Input (No Label)",
      "Error Without Label", "Input Types", "Password Manager Overlays", "API Reference", "Props", "Slots",
      "Events", "Validation Error Types", "Accessibility", "Label Requirement", "Error Association",
    ],
    excluded: ["preview"],
  },
  {
    slug: "input-area",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "With Built-in Field (Recommended)",
      "Bare InputArea (Custom Layouts)", "Examples", "With Label", "Custom Row Count", "Auto Resize",
      "Controlled Auto Resize", "Error State (String)", "Error State (Object)", "Sizes", "Disabled",
      "Bare InputArea", "Optional Field", "Label with Tooltip", "Rich Label", "API Reference", "Props",
      "Slots", "Events", "Validation Error Types", "Accessibility", "Label Requirement",
      "Error Association",
    ],
    excluded: ["preview"],
  },
  {
    slug: "input-group",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "With Built-in Field (Recommended)",
      "Bare InputGroup (Custom Layouts)", "Examples", "Icon", "Text", "Button", "Button with Tooltip",
      "Kbd", "Loading", "Inline Suffix", "Sizes", "States", "API Reference", "InputGroup",
      "InputGroup.Input", "InputGroup.Addon", "InputGroup.Button", "InputGroup.Suffix", "Events",
      "Validation Error Types", "Accessibility", "Label Requirement", "Group Role",
    ],
    excluded: ["preview"],
  },
  {
    slug: "label",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "With Form Components (Recommended)",
      "Standalone Label", "Examples", "Optional Field", "With Tooltip", "Rich Label Content",
      "Form with Mixed Fields", "Standalone Label", "Translations", "API Reference", "Label Props",
      "Form Component Label Props", "Design Guidelines", "When to Use Optional Indicators",
      "When to Use Tooltips", "Accessibility",
    ],
    excluded: ["preview"],
  },
  {
    slug: "layer-card",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Basic Card", "Surface-style Card",
      "Multiple Cards", "Filter Toolbar with Small Tabs", "Test IDs", "API Reference",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 5 },
  },
  {
    slug: "link",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Basic Link", "External Links",
      "Framework Integration", "Composition with RouterLink", "Examples", "Inline in Paragraph",
      "External Link with Icon", "Current Variant (Color Inheritance)", "Plain Links",
      "Composition with RouterLink", "Test IDs", "API Reference", "Link Props", "Variants",
      "Link.ExternalIcon", "Design Guidelines", "When to Use Each Variant", "External Link Indicators",
      "Framework Integration", "Accessibility",
    ],
  },
  {
    slug: "loader",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Default Size", "Custom Size",
      "API Reference",
    ],
    excluded: ["preview"],
    children: { installation: 2, examples: 2 },
  },
  {
    slug: "menu-bar",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Text Formatting", "Without Active State",
      "API Reference", "Events",
    ],
  },
  {
    slug: "meter",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Basic Meter", "Custom Value Display",
      "Hidden Value", "Full Meter", "Low Value", "API Reference",
    ],
  },
  {
    slug: "pagination",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Empty Results",
      "Full Controls (Default)", "Simple Controls", "Unknown Totals", "Mid-Page State", "Large Dataset",
      "Custom Text", "Compound Components", "Page Size Selector", "Custom Page Size Options",
      "Custom Info Text", "Custom Layout", "Dropdown Page Selector", "Internationalization",
      "API Reference", "Compound API",
    ],
  },
  {
    slug: "popover",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Popover vs Tooltip", "Examples", "Basic Popover",
      "With Close Button", "Positioning", "Custom Content", "Open on Hover", "Virtual Anchor",
      "API Reference", "Popover", "Popover.Trigger", "Popover.Content", "Popover.Title",
      "Popover.Description", "Popover.Close",
    ],
  },
  {
    slug: "radio",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Default (Vertical)", "Horizontal",
      "Segmented", "Segmented States", "Segmented Legends", "Segmented Form Values", "With Description",
      "Control Position", "Radio Card", "Radio Card (Control on the Left)", "Rich Label Content",
      "Radio Card (Horizontal)", "With Error", "Disabled", "Visually Hidden Legend",
      "Custom Legend Styling", "Typed Values", "API Reference", "Radio.Group", "Radio.Legend",
      "Radio.Item", "Accessibility",
    ],
  },
  {
    slug: "skeleton-line",
    labels: [
      "Installation", "Barrel", "Granular", "Examples", "Custom Widths", "Custom Height", "Block Height",
      "Sketch Variant", "Sketch Card", "Card Loading State", "API Reference",
    ],
  },
  {
    slug: "switch",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Off State", "On State", "Disabled",
      "Variants", "Neutral Variant", "Neutral States", "Sizes", "Custom ID", "Switch Group", "Form Values",
      "Visually Hidden Legend", "Custom Legend Styling", "API Reference", "Switch", "Switch.Group",
      "Switch.Legend", "Switch.Item", "Accessibility",
    ],
  },
  {
    slug: "table",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "With Checkboxes", "Compact Header",
      "Selected Row", "Fixed Layout with Column Sizes", "Sticky Column",
      "Compact Header with Sticky Column", "Full Example", "API Reference", "Table", "Table.Header",
      "Table.Body", "Table.Row", "Table.Head", "Table.Cell", "Table.CheckHead", "Table.CheckCell",
      "Table.ResizeHandle", "TanStack Table Integration", "Accessibility",
    ],
  },
  {
    slug: "table-of-contents",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Hash tracking", "Interactive",
      "No active item", "Scroll tracking", "Groups", "Without title", "Custom element", "Vue Router",
      "Nuxt", "Button (no navigation)", "API Reference", "TableOfContents", "TableOfContents.Title",
      "TableOfContents.List", "TableOfContents.Item", "TableOfContents.Group",
      "useTableOfContentsActiveId",
    ],
  },
  {
    slug: "tabs",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Variants", "Segmented (Default)",
      "Underline", "Small Size", "Controlled", "Horizontal Overflow", "API Reference", "Tabs", "TabsItem",
      "TabsLabels",
    ],
  },
  {
    slug: "tag-input",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Examples", "Unrestricted Values", "Maximum Values",
      "Validation", "Localization", "Fallback Accessible Name", "Read-only", "Disabled",
      "Bare TagInput (Custom Layouts)", "Sizes", "Behavior", "API Reference", "Props", "Slots", "Events",
      "Labels", "Accessibility", "Label Requirement", "Tag Removal", "Validation Feedback",
    ],
    excluded: ["preview"],
  },
  {
    slug: "text",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Truncate", "API Reference",
    ],
  },
  {
    slug: "toast",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Setup", "Examples", "Title and Description",
      "Title Only", "Description Only", "Success Variant", "Multiple Toasts", "Error Variant",
      "Warning Variant", "Info Variant", "Custom Content", "Action Buttons", "Promise", "Update a Toast",
      "Duplicate Toasts", "API Reference", "Toasty", "usePhiToastManager()", "Manager Methods",
      "Toast Options",
    ],
  },
  {
    slug: "toolbar",
    labels: [
      "Installation", "Barrel", "Granular", "Usage", "Behavior", "Examples", "Select", "Combobox",
      "Input Shorthand", "Input Group", "Sizes", "Button Actions", "Links", "Accessible Labels",
      "API Reference", "Select composition", "Combobox composition",
    ],
  },
];
