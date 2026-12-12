import { Autocomplete, Checkbox, Combobox, CommandPalette, Radio, Switch, Tabs } from "@dicehub/phi";
import type { AutocompleteContentProps } from "@dicehub/phi/components/autocomplete";
import type { TabsItem } from "@dicehub/phi/components/tabs";
import type { ToastAction } from "@dicehub/phi/components/toast";

type Props<T extends abstract new (...args: never[]) => { $props: unknown }> = InstanceType<T>["$props"];

const form = { form: "settings", name: "alerts", readOnly: true, required: true };
const choice = { ...form, defaultChecked: true, value: "yes", uncheckedValue: "no" };
const checkbox: Props<typeof Checkbox> = { ...choice, ariaDescribedby: "help" };
const radio: Props<typeof Radio.Group> = form;
const toggle: Props<typeof Switch> = choice;
const item: Props<typeof Switch.Item> = { ...choice, label: "Alerts" };

const tabs: TabsItem[] = [{ label: "Billing", value: "billing", disabled: true }];
const sections: Props<typeof Tabs> = { tabs, ariaLabel: "Sections", ariaLabelledby: "section-label" };
const action: ToastAction = { label: "Retry", size: "xs" };
const position: AutocompleteContentProps = { strategy: "fixed", flip: false, gutter: 8 };
const popup: Props<typeof Autocomplete.Content> = position;
const target = () => document.querySelector<HTMLElement>("#search");
const content: Props<typeof Combobox.Content> = { ...position, initialFocusEl: target, finalFocusEl: target };
const palette: Props<typeof CommandPalette.Root> = { finalFocusEl: target, onOpenChangeComplete: (open: boolean) => void open };
const dialog: Props<typeof CommandPalette.Dialog> = { finalFocusEl: target };

// @ts-expect-error Switch fields submit strings.
const badChoice: Props<typeof Switch.Item>["uncheckedValue"] = false;
// @ts-expect-error Disabled is a Boolean.
const badTab: TabsItem["disabled"] = "false";
// @ts-expect-error Action sizes use the Button size union.
const badSize: ToastAction["size"] = "large";
// @ts-expect-error Focus callbacks return elements.
const badFocus: Props<typeof Combobox.Content>["initialFocusEl"] = () => "#search";

void [checkbox, radio, toggle, item, sections, action, popup, content, palette, dialog];
void [badChoice, badTab, badSize, badFocus];
