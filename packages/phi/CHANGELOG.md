# @dicehub/phi

## 1.10.0

### Minor Changes

- f70884c: Add unstyled Ark UI primitives for selectable lists and password fields. Import `PrimitiveListbox` and `PrimitivePasswordInput` from `@dicehub/phi/primitives` or their individual `listbox` and `password-input` entry points.

  `TimeseriesChart` keeps drag selection available after theme changes and loading. A drag now reports the selected range once to Vue event listeners.

### Patch Changes

- eb9054f: `Button` keeps keyboard focus while loading, even when `disabled` is also set. It reports `aria-disabled` and `aria-busy` and blocks activation and form submission until loading ends.

## 1.9.0

### Minor Changes

- 7991d5e: `phi add` now accepts block names in any letter case, uses `src/components/phi` when `phi.json` is absent, and prints a Vue import for the installed block.

  Segmented Tabs match Button heights and keep the indicator aligned as the list resizes. Tab selection respects reduced motion and scrolls within narrow lists in both directions. ButtonGroup draws a single seam beside disabled buttons.

## 1.8.0

### Minor Changes

- 58deccd: Support native form submission, validation and reset for Switch and Switch.Item. Add form options to Radio.Group, an unchecked value to Checkbox, and support for read-only choices. Place Switch.Legend above the items.

  Add focus targets to Combobox.Content and CommandPalette, a CommandPalette completion event, and positioning options to Autocomplete.Content. Keep the command palette open during text composition and make the active result clearer. Improve Dialog title wrapping.

  Support disabled tabs and accessible tab list names. Align the segmented indicator with its track. Match Toast text and actions to the status and allow an action size override. Keep each Meter's accessible name independent across Vue apps. Expose disabled and loading button titles to screen readers.

- c296d3c: Add description highlights to CommandPalette.ResultItem and resolve the dialog's portal target each time it opens. Keep control-first Field labels sized to their text and place helper and error messages below the control. Improve multiselect Combobox focus feedback and top-input layout when chips wrap.

## 1.7.2

### Patch Changes

- Version-only release. Component behavior and dependencies are unchanged from 1.7.1.

## 1.7.1

### Patch Changes

- ba2531f: Mirror segmented Tabs overflow controls, labels, and fades in right-to-left layouts, and reveal the selected tab in either direction. Scroll only the Sidebar viewport when a collapsible section opens with autoScrollOnOpen.
- 2fb0e8b: Place Toast at the bottom inline end in right-to-left layouts. Mirror the close button and its reserved space with the viewport direction.

## 1.7.0

### Minor Changes

- b304efd: Add Breadcrumbs translations through LocaleProvider for the navigation label, copy action, tooltip, and copied feedback. Explicit aria-label values override the provider. Mirror separator icons in right-to-left layouts while preserving existing spacing.

## 1.6.3

### Patch Changes

- 0f9aa2a: Keep ghost Button and LinkButton backgrounds transparent on colored and patterned surfaces.

  Respect explicit Select accessible names on standard and custom triggers. Preserve rich and hidden labels when no explicit name is set, including when names change at runtime. Use the placeholder as a fallback name when no label or ARIA name is supplied.

## 1.6.2

### Patch Changes

- b3bad99: Let flex-column Dialog bodies shrink and scroll so headers and footers stay visible.

  Keep LayerCard Primary and Secondary sections at their natural height by default. Allow consumer CSS and Tailwind flex utilities to override this sizing for scrollable sections.

## 1.6.1

### Patch Changes

- bf62bc0: Center Button and LinkButton labels vertically by removing the old text lift. Keep the existing line heights and leading icon spacing.

  Keep DatePicker weekday header backgrounds transparent when host pages set global table header backgrounds.

## 1.6.0

### Minor Changes

- 718297f: Support `href` and `external` on Banner.Action while retaining banner accents and sizing. Disabled and loading link actions render disabled buttons to prevent navigation.
- 40b0c28: Add a SkeletonLine sketch variant with a rounded fill, sliding shimmer, 1px outline, and construction strokes that extend 4px past each corner. Support width and height overrides, block height, and reduced motion.

### Patch Changes

- 718297f: Forward accessible names and descriptions to the input in Combobox.TriggerMultipleWithInput. Keep caller descriptions on Combobox.TriggerValue, including custom child triggers, together with the field description and error messages.
- 718297f: Use consistent line spacing and pretty wrapping for Radio and Checkbox card descriptions, and for Radio, Checkbox, and Switch group descriptions. Keep existing font sizes, semantic colors, and error styles.

  Keep Checkbox and Switch group description and error typography intact when page prose styles target paragraphs.

- 40b0c28: Keep tall Dialog and alert dialog content scrollable within the viewport, preserve the height of direct child sections, and keep final actions reachable. Show Dialog close focus outlines in forced colors mode.
- 40b0c28: Keep keyboard focus visible in forced-colors mode with system-color outlines, including shared input containers, Ark slider thumbs, and tabs in scrolling lists.

## 1.5.0

### Minor Changes

- f969458: Refresh DatePicker with 32px day and navigation buttons, 36px columns, and 8px between weeks. Use theme contrast and inverse colors for selected dates, inactive colors for disabled and outside dates, and continuous range bands with logical corners for week boundaries and right-to-left layouts. Preserve endpoint colors on hover, improve keyboard focus, style month/year controls, and respect reduced-motion preferences for popups.

  Render week numbers when enabled.

### Patch Changes

- f969458: Replay duplicate-toast and explicit update bump animations without interrupting entrance motion or losing focus. Clear bump intent on ordinary updates and promise results, let closing toasts finish, and respect reduced motion throughout the toast stack.

## 1.4.0

### Minor Changes

- b3dc178: Add masked ClipboardText values with accessible reveal/hide controls and label overrides. Copy keeps using the original or alternate value.

  Add TimeseriesChart xAxisHideLabelOverlap, enabled by default, to control overlapping tick labels.

  Reset CodeHighlighted pre corner radii so fallback and highlighted code remain consistent under global pre styles.

### Patch Changes

- 04f563e: Keep tooltip-only and optional-only labels in Field, Input, InputArea, and TagInput. Omit labels for empty or conditional comment-only label slots so controls retain their accessible names. Reevaluate label slots on render when their content changes.

  Preserve explicit accessible names when labels contain only help or optional indicators. Keep Toolbar.Input free of field labels when native required=false is forwarded by a primitive.

- 04f563e: Keep Tooltip's internal trigger out of the tab order while the tooltip is disabled. Custom as-child triggers retain their native or explicit focus behavior.

## 1.3.0

### Minor Changes

- e4fe6db: Use tint highlights for Dropdown rows and open submenu triggers. Align submenu rows with their triggers using overridable Ark positioning offsets. Add custom icon slots to submenu triggers, links, and radio items, with consistent icon sizing. Automatically inset rows and labels without icons within each popup, including grouped and dynamic content, while keeping nested popup alignment independent.

  Portal menu content to body to prevent submenu clipping. Content and SubContent accept a container element or selector for local themes and custom portal targets.

  Keep inline submenu offsets stable across highlight updates and place portaled menus above dialogs. Export PrimitiveLocaleProvider from the primitives entrypoint so locale and text direction share the library's Ark context.

### Patch Changes

- 112b644: Optically align Button and LinkButton text across sizes. Reduce leading icon padding in text buttons, including RTL layouts, while keeping icons centered. Skip text spacing for empty conditional labels and square or circle shapes.
- 30f1b51: Ignore TagInput key handling during IME composition, including Safari's key-code 229 confirmation events, so Enter, comma, and Tab do not create tags early and Backspace does not remove existing tags.
- 5f25e32: Use the tint color for highlighted Autocomplete suggestions to match Select and Kumo's updated highlight style.
- 9dcecc1: Use the tint color for highlighted Combobox options to match Select, Autocomplete, and Kumo. Disabled options continue to suppress the highlight background.
- 1bf104f: Align Flow connectors with custom anchors on nodes with top margins.
- 47e0a61: Match raw table-of-contents hashes when URL decoding fails, so section IDs with literal percent signs remain selectable. Continue decoding escaped IDs and ignoring unknown hashes.
- 66d83be: Set Loader dimensions with SVG attributes so CSS can override the size.
- c8f370a: Reject invalid Pagination page input and keep empty result sets on page 1.
- f0c8e09: Render the decorative Sidebar submenu guide as an aria-hidden list item. Reset item context at nested submenu boundaries so their buttons receive list-item wrappers. Keep list children valid and prevent the guide from intercepting pointer input.
- 96c5b06: Prevent tag changes in read-only TagInput controls and merge pasted tags with the draft at the current selection.
- fb97f9a: Keep TimeseriesChart drag selection active after in-place data updates when optionUpdateBehavior uses notMerge and no markers exist.
- cb04893: Prevent TimeseriesChart argument-limit crashes on large datasets. Skip marker timestamp scans when no markers exist and iterate timestamps without copying the dataset.

## 1.2.0

### Minor Changes

- 7ba3733: Add group-only segmented Radio buttons for short, mutually exclusive options. Hide outside-month dates by default in multi-month DatePicker calendars and support explicit showOutsideDays overrides on the root and calendar.

  Keep DatePicker keyboard navigation aligned with the focused date when starting a new range.

### Patch Changes

- 947dfea: Sync Kumo's Slider contrast colors: use contrasting value badges, neutral disabled badges, and a lighter filled track in dark mode. Define the inverse text alias used by Slider and segmented Radio so selected text remains readable in both themes.

## 1.1.0

### Minor Changes

- 32db652: Add a Slider for single values and ranges, with keyboard controls, value badges, number formatting, and corrected track ends. Add LocaleProvider translations for optional markers and label tooltip names, with Label-level overrides. Remove unused Tabs indicator entrance styles.

## 1.0.0

### Major Changes

- b3281af: Fix generated compound-component declarations and validate the packed package
  with `skipLibCheck: false`, both with and without optional ECharts. Pin Ark UI to
  5.37.2 and align the date dependency so consumers receive the tested declarations.

  Chart components, palettes, legends, and chart types now use
  `@dicehub/phi/components/chart` exclusively. Move existing chart imports from
  `@dicehub/phi` to that module. This keeps optional ECharts types out of root imports
  for other components.

### Minor Changes

- 1c04e01: Add the `ButtonGroup` component for joining tightly coupled controls into one control, most commonly a split button. The group is a layout-only `role="group"` wrapper: it flattens the joining corners, overlaps neighbouring controls by one pixel so they share a single seam, and lifts the keyboard-focused control above that seam. Children keep their own variant, size, and shape, and the group works with `Button`, `LinkButton`, disabled-button tooltip wrappers, and composed dropdown triggers.
- 1c04e01: Add the `InlineCopyText` component: a compact, borderless copy control for short values shown inline or in dense table cells. It copies `text` unless `textToCopy` overrides the value, hides the copy icon until hover or keyboard focus (always visible on devices without hover), swaps it for a check mark for 1.5 seconds after a successful write, announces the copied label in a polite live region, and emits `copy` with the written value only after the clipboard write succeeds. Text variants are limited to non-heading styles, and the value truncates by default.
- 1c04e01: Add the `TagInput` component for creating and removing free-form values with `v-model`, optional validation and value limits, and localized labels.
- 1c04e01: Add `Toolbar.Link` with toolbar styling, sizing, and keyboard navigation.
- 1c04e01: Add icon support and linked hover feedback to Badge.
- 1c04e01: Describe installable block templates in the component registry. The generated registry now includes an optional `blockTemplates` record, plus the `RegistryBlockTemplate` types, `registryBlockTemplateNames`, and `getRegistryBlockTemplate` lookup. The registry describes the PageHeader and ResourceListPage templates and their installation options.
- 1c04e01: Add an optional `tooltipFooter` prop to `TimeseriesChart`. The footer renders below the values in both standard-series and marker tooltips, is escaped before it reaches the tooltip HTML, and an empty string adds no space.
- 1c04e01: Add an optional `tooltipTimestampFormat` prop to `TimeseriesChart`. It formats timestamps in both standard-series and marker tooltips and receives the raw timestamp in milliseconds. Without a formatter, tooltip timestamps use the browser locale and time zone and now include the day and seconds, for example `Sep 18, 12:34:56`.
- 1c04e01: Add an optional `yAxisMinInterval` prop to `TimeseriesChart`. Set it to `1` for discrete count data so ECharts stops drawing fractional tick marks. The option is only sent to ECharts when defined.
- 1c04e01: Replace Kumo-branded metadata and toast manager APIs with Phi names, correct the project license owner, and ship
  complete notices for Kumo, Ark UI, and every dependency bundled into the published package.
- 1c04e01: Add a `variant` prop to `CodeHighlighted` with the new `CodeHighlightedVariant` type. `variant="plain"` removes the frame, background, radius, and code padding, drops the line-number padding, keeps highlighted lines inside the content width, and places the multiline copy control at the top right. Default rendering is unchanged. Copy failures no longer raise an unhandled rejection and no longer show the copied label, and the copy control's opacity transition is disabled under reduced motion.
- 1c04e01: Add Vue-native Select and Combobox trigger composition for Toolbar controls.
- 5c2ca13: Join Radio card groups inside one outline with dividers and distinct hover and selected states.
  Add card appearance and orientation to Checkbox.Group, plus appearance and descriptions to Checkbox.Item.
  Horizontal card groups use two columns on desktop and one column on mobile.
  Keep custom legends outside the option grid and preserve focus space for default-appearance items inside card groups.
- 1c04e01: Add the `phi` CLI for installing source blocks: `phi help`, `phi init`, `phi blocks`, and `phi add <BlockName>`. The CLI is dependency-free and non-interactive, validates `phi.json` and all paths strictly, refuses symlinks and traversal, and writes atomically. The CLI includes PageHeader and ResourceListPage templates.
- 1c04e01: Ship readable, unminified JavaScript without source maps in the published package. Consumer bundlers continue to own
  final minification and tree-shaking.
- 1c04e01: Add `itemId` to Sidebar.MenuItem and Sidebar.MenuButton, plus `useSidebar().scrollToItem` and `scrollItemIntoView`. Scroll only the owning viewport, support scaled containers, and honor reduced motion. `scrollItemIntoView` leaves fully visible items in place even with explicit alignment.
- 1c04e01: Add `openChangeComplete` to `Sidebar.Provider` and `Sidebar.Collapsible` (`@open-change-complete`). The event reports the settled open state once the open/close animation actually ends: the provider waits for its desktop `width` or mobile `transform` transition, and the collapsible waits for its content row transition. Rapid toggles report only the latest state, nested sidebars and unrelated transitions are ignored, the event never fires during initial mount, and zero duration or reduced motion completes immediately.
- 1c04e01: Support unknown pagination totals through `hasNextPage`.
- 1c04e01: Let `PhiToastManager.update` accept a callback that receives the current toast and returns the next partial options, so updates can derive from live toast state. Updating with a plain partial object keeps working unchanged.

### Patch Changes

- 1c04e01: Use borderless alternating backgrounds for Table body rows and keep sticky cells aligned with their row.
- 1c04e01: Open Select popups below their triggers instead of over selected options.
- 1c04e01: Mark the Badge root with `data-phi-component="Badge"` and match the Link corner radius to a Badge it directly wraps. A linked badge now draws its focus ring around the badge silhouette instead of the default small link radius.
- 1c04e01: Use the elevated surface color for even rows in the default Table variant.
- 1c04e01: Expose all Ark positioning options directly on `Combobox.Content`.
- 24a17bb: Keep the Popover arrow fixed when scrollable content moves during its opening transition.
- eca64ad: Restart SensitiveInput's two-second copy feedback timer after each successful copy.
- eca64ad: Report Sidebar.Collapsible completion after the content DOM updates when sidebar or mobile drawer changes show or hide it. Keep static sidebar sections visible on mobile. Cancel pending auto-scroll when content hides.
- eca64ad: Remove the runtime warning for deprecated numbered Text heading variants. Keep their existing rendering, types, and deprecation guidance.
- 1c04e01: Allow non-heading Text variants to inherit line height from their surrounding context.
- 1c04e01: Position dialogs near the top of the viewport instead of vertically centering them.
- 1c04e01: Keep peekable Sidebars expanded while pointer or focus remains inside during sliding view changes.
- 3bd6d83: Publish the documentation at phi-ui.com and www.phi-ui.com. Replace the home
  gallery with compact, responsive lists of every component, chart, and block.
  Remove the unused Figma Resources placeholder from navigation and search.
- 1c04e01: Limit Tabs overflow controls to the segmented variant, flatten their caret styling, and preserve explicit
  `aria-current` values on Sidebar menu links.
- 1c04e01: Refine the Empty state typography and command surface. The title renders at 20px semibold when a description exists and as 14px subtle text without one, both still as `h2`; the title and description are grouped 0.625rem apart; the description balances its wrapping; and the command line becomes a neutral surface with a line ring and no hover elevation or brand coloring. Clipboard behavior, labels, and the live region are unchanged.
- 1c04e01: Allow users to select and copy LinkButton text while Button text remains non-selectable.
- 1c04e01: Align Combobox search inputs with popup edges, use the base surface for Select popups and the control surface for open triggers, tighten the large InputGroup trailing button inset, and let Tooltip triggers inherit line height for nested text.
- 1c04e01: Refine the default Collapsible trigger and add smooth Ark UI height animation through an inner panel content wrapper.

  Layout or spacing classes applied to `Collapsible.DefaultPanel` now target the animated outer element. Move those styles
  to child content, or use `Collapsible.Panel` when fully custom panel layout is required.

- 1c04e01: Stabilize ShikiProvider initialization so equivalent language arrays reuse the current highlighter and superseded or
  late-resolving highlighters are disposed safely.
- 1c04e01: Draw the Select up/down double chevron in every standard Combobox trigger, so closed Combobox and Select controls read the same. Custom `trigger` and default slots keep rendering whatever they provide.

## 1.0.0-beta.2

### Patch Changes

- Publish the documentation at phi-ui.com and www.phi-ui.com. Replace the home
  gallery with compact, responsive lists of every component, chart, and block.
  Remove the unused Figma Resources placeholder from navigation and search.

## 1.0.0-beta.1

### Major Changes

- b3281af: Fix generated compound-component declarations and validate the packed package
  with `skipLibCheck: false`, both with and without optional ECharts. Pin Ark UI to
  5.37.2 and align the date dependency so consumers receive the tested declarations.

  Chart components, palettes, legends, and chart types now use
  `@dicehub/phi/components/chart` exclusively. Move existing chart imports from
  `@dicehub/phi` to that module. This keeps optional ECharts types out of root imports
  for other components.

## 0.5.0-beta.0

### Minor Changes

- 1c04e01: Add the `ButtonGroup` component for joining tightly coupled controls into one control, most commonly a split button. The group is a layout-only `role="group"` wrapper: it flattens the joining corners, overlaps neighbouring controls by one pixel so they share a single seam, and lifts the keyboard-focused control above that seam. Children keep their own variant, size, and shape, and the group works with `Button`, `LinkButton`, disabled-button tooltip wrappers, and composed dropdown triggers.
- 1c04e01: Add the `InlineCopyText` component: a compact, borderless copy control for short values shown inline or in dense table cells. It copies `text` unless `textToCopy` overrides the value, hides the copy icon until hover or keyboard focus (always visible on devices without hover), swaps it for a check mark for 1.5 seconds after a successful write, announces the copied label in a polite live region, and emits `copy` with the written value only after the clipboard write succeeds. Text variants are limited to non-heading styles, and the value truncates by default.
- 1c04e01: Add the `TagInput` component for creating and removing free-form values with `v-model`, optional validation and value limits, and localized labels.
- 1c04e01: Add `Toolbar.Link` with toolbar styling, sizing, and keyboard navigation.
- 1c04e01: Add icon support and linked hover feedback to Badge.
- 1c04e01: Describe installable block templates in the component registry. The generated registry now includes an optional `blockTemplates` record, plus the `RegistryBlockTemplate` types, `registryBlockTemplateNames`, and `getRegistryBlockTemplate` lookup. The registry describes the PageHeader and ResourceListPage templates and their installation options.
- 1c04e01: Add an optional `tooltipFooter` prop to `TimeseriesChart`. The footer renders below the values in both standard-series and marker tooltips, is escaped before it reaches the tooltip HTML, and an empty string adds no space.
- 1c04e01: Add an optional `tooltipTimestampFormat` prop to `TimeseriesChart`. It formats timestamps in both standard-series and marker tooltips and receives the raw timestamp in milliseconds. Without a formatter, tooltip timestamps use the browser locale and time zone and now include the day and seconds, for example `Sep 18, 12:34:56`.
- 1c04e01: Add an optional `yAxisMinInterval` prop to `TimeseriesChart`. Set it to `1` for discrete count data so ECharts stops drawing fractional tick marks. The option is only sent to ECharts when defined.
- 1c04e01: Replace Kumo-branded metadata and toast manager APIs with Phi names, correct the project license owner, and ship
  complete notices for Kumo, Ark UI, and every dependency bundled into the published package.
- 1c04e01: Add a `variant` prop to `CodeHighlighted` with the new `CodeHighlightedVariant` type. `variant="plain"` removes the frame, background, radius, and code padding, drops the line-number padding, keeps highlighted lines inside the content width, and places the multiline copy control at the top right. Default rendering is unchanged. Copy failures no longer raise an unhandled rejection and no longer show the copied label, and the copy control's opacity transition is disabled under reduced motion.
- 1c04e01: Add Vue-native Select and Combobox trigger composition for Toolbar controls.
- 5c2ca13: Join Radio card groups inside one outline with dividers and distinct hover and selected states.
  Add card appearance and orientation to Checkbox.Group, plus appearance and descriptions to Checkbox.Item.
  Horizontal card groups use two columns on desktop and one column on mobile.
  Keep custom legends outside the option grid and preserve focus space for default-appearance items inside card groups.
- 1c04e01: Add the `phi` CLI for installing source blocks: `phi help`, `phi init`, `phi blocks`, and `phi add <BlockName>`. The CLI is dependency-free and non-interactive, validates `phi.json` and all paths strictly, refuses symlinks and traversal, and writes atomically. The CLI includes PageHeader and ResourceListPage templates.
- 1c04e01: Ship readable, unminified JavaScript without source maps in the published package. Consumer bundlers continue to own
  final minification and tree-shaking.
- 1c04e01: Add `itemId` to Sidebar.MenuItem and Sidebar.MenuButton, plus `useSidebar().scrollToItem` and `scrollItemIntoView`. Scroll only the owning viewport, support scaled containers, and honor reduced motion. `scrollItemIntoView` leaves fully visible items in place even with explicit alignment.
- 1c04e01: Add `openChangeComplete` to `Sidebar.Provider` and `Sidebar.Collapsible` (`@open-change-complete`). The event reports the settled open state once the open/close animation actually ends: the provider waits for its desktop `width` or mobile `transform` transition, and the collapsible waits for its content row transition. Rapid toggles report only the latest state, nested sidebars and unrelated transitions are ignored, the event never fires during initial mount, and zero duration or reduced motion completes immediately.
- 1c04e01: Support unknown pagination totals through `hasNextPage`.
- 1c04e01: Let `PhiToastManager.update` accept a callback that receives the current toast and returns the next partial options, so updates can derive from live toast state. Updating with a plain partial object keeps working unchanged.

### Patch Changes

- 1c04e01: Use borderless alternating backgrounds for Table body rows and keep sticky cells aligned with their row.
- 1c04e01: Open Select popups below their triggers instead of over selected options.
- 1c04e01: Mark the Badge root with `data-phi-component="Badge"` and match the Link corner radius to a Badge it directly wraps. A linked badge now draws its focus ring around the badge silhouette instead of the default small link radius.
- 1c04e01: Use the elevated surface color for even rows in the default Table variant.
- 1c04e01: Expose all Ark positioning options directly on `Combobox.Content`.
- 24a17bb: Keep the Popover arrow fixed when scrollable content moves during its opening transition.
- eca64ad: Restart SensitiveInput's two-second copy feedback timer after each successful copy.
- eca64ad: Report Sidebar.Collapsible completion after the content DOM updates when sidebar or mobile drawer changes show or hide it. Keep static sidebar sections visible on mobile. Cancel pending auto-scroll when content hides.
- eca64ad: Remove the runtime warning for deprecated numbered Text heading variants. Keep their existing rendering, types, and deprecation guidance.
- 1c04e01: Allow non-heading Text variants to inherit line height from their surrounding context.
- 1c04e01: Position dialogs near the top of the viewport instead of vertically centering them.
- 1c04e01: Keep peekable Sidebars expanded while pointer or focus remains inside during sliding view changes.
- 1c04e01: Limit Tabs overflow controls to the segmented variant, flatten their caret styling, and preserve explicit
  `aria-current` values on Sidebar menu links.
- 1c04e01: Refine the Empty state typography and command surface. The title renders at 20px semibold when a description exists and as 14px subtle text without one, both still as `h2`; the title and description are grouped 0.625rem apart; the description balances its wrapping; and the command line becomes a neutral surface with a line ring and no hover elevation or brand coloring. Clipboard behavior, labels, and the live region are unchanged.
- 1c04e01: Allow users to select and copy LinkButton text while Button text remains non-selectable.
- 1c04e01: Align Combobox search inputs with popup edges, use the base surface for Select popups and the control surface for open triggers, tighten the large InputGroup trailing button inset, and let Tooltip triggers inherit line height for nested text.
- 1c04e01: Refine the default Collapsible trigger and add smooth Ark UI height animation through an inner panel content wrapper.

  Layout or spacing classes applied to `Collapsible.DefaultPanel` now target the animated outer element. Move those styles
  to child content, or use `Collapsible.Panel` when fully custom panel layout is required.

- 1c04e01: Stabilize ShikiProvider initialization so equivalent language arrays reuse the current highlighter and superseded or
  late-resolving highlighters are disposed safely.
- 1c04e01: Draw the Select up/down double chevron in every standard Combobox trigger, so closed Combobox and Select controls read the same. Custom `trigger` and default slots keep rendering whatever they provide.
