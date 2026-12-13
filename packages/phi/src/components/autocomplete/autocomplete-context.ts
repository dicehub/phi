import { inject, provide, type ComputedRef, type ShallowRef } from "vue";
import type { ListCollection } from "@ark-ui/vue/combobox";
import type { ComboboxPositioningOptions } from "../combobox/combobox";

export type AutocompleteContext = {
  collection: ComputedRef<ListCollection<unknown>>;
  contentPositioning: ShallowRef<ComboboxPositioningOptions | undefined>;
};

const autocompleteContextKey = Symbol("phi-autocomplete-context");

export const provideAutocompleteContext = (context: AutocompleteContext) => {
  provide(autocompleteContextKey, context);
};

export const useAutocompleteContext = () => inject<AutocompleteContext | null>(autocompleteContextKey, null);
