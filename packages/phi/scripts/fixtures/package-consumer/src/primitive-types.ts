import { PrimitiveListboxRoot, PrimitivePasswordInputVisibilityTrigger } from "@dicehub/phi";
import { PrimitiveListbox, PrimitivePasswordInput } from "@dicehub/phi/primitives";
import {
  createPrimitiveListboxCollection,
  type PrimitiveListboxRootProps,
} from "@dicehub/phi/primitives/listbox";
import type { PrimitivePasswordInputRootProps } from "@dicehub/phi/primitives/password-input";

const root: typeof PrimitiveListbox.Root = PrimitiveListboxRoot;
const trigger: typeof PrimitivePasswordInput.VisibilityTrigger = PrimitivePasswordInputVisibilityTrigger;
const listbox: PrimitiveListboxRootProps<string> = {
  collection: createPrimitiveListboxCollection({ items: ["Apple", "Banana"] }),
  selectionMode: "multiple",
  modelValue: ["Apple"],
};
const password: PrimitivePasswordInputRootProps = { visible: false, required: true };

// @ts-expect-error Listbox values must be arrays.
const badValue: PrimitiveListboxRootProps<string>["modelValue"] = "Apple";
// @ts-expect-error Visibility is a boolean.
const badVisibility: PrimitivePasswordInputRootProps["visible"] = "false";

void [root, trigger, listbox, password, badValue, badVisibility];
