<script lang="ts">
import {
  computed,
  defineComponent,
  h,
  mergeProps,
  type Component,
  type PropType,
  type VNodeChild,
} from "vue";
import { hasMeaningfulSlotContent } from "../../utils/slot-content";
import Tooltip from "../tooltip/Tooltip.vue";
import { loadingButtonAttrs } from "./loading";
import {
  BUTTON_DEFAULT_SHAPE,
  BUTTON_DEFAULT_SIZE,
  disabledTitleAttrs,
  resolveButtonShape,
  resolveButtonSize,
  resolveButtonVariant,
  type ButtonShape,
  type ButtonSize,
  type ButtonTone,
  type ButtonVariant,
} from "./button";

export default defineComponent({
  name: "Button",
  inheritAttrs: false,
  props: {
    disabled: { type: Boolean, default: false },
    icon: { type: [Object, Function] as PropType<Component> },
    iconProps: {
      type: Object as PropType<Record<string, unknown>>,
      default: () => ({}),
    },
    loading: { type: Boolean, default: false },
    shape: {
      type: String as PropType<ButtonShape>,
      default: BUTTON_DEFAULT_SHAPE,
    },
    size: {
      type: String as PropType<ButtonSize>,
      default: BUTTON_DEFAULT_SIZE,
    },
    title: [String, Number] as PropType<string | number>,
    tone: String as PropType<ButtonTone>,
    type: {
      type: String as PropType<"button" | "submit" | "reset">,
      default: "button",
    },
    variant: String as PropType<ButtonVariant>,
  },
  setup(props, { attrs, slots }) {
    const resolvedVariant = computed(() => resolveButtonVariant(props.variant, props.tone));
    const resolvedSize = computed(() => resolveButtonSize(props.size));
    const resolvedShape = computed(() => resolveButtonShape(props.shape));
    const isDisabled = computed(() => props.disabled && !props.loading);
    const hasDefaultSlotContent = computed(
      () => slots.default?.().some(hasMeaningfulSlotContent) ?? false,
    );
    const hasLabel = computed(() => hasDefaultSlotContent.value || !props.icon);
    const titleLabel = computed(() => {
      if (typeof props.title === "string") return props.title;
      if (typeof props.title === "number") return String(props.title);
      return undefined;
    });
    const fallbackAccessibleLabel = computed(() => {
      if (
        hasDefaultSlotContent.value ||
        attrs["aria-label"] ||
        attrs["aria-labelledby"]
      ) {
        return undefined;
      }

      return titleLabel.value || undefined;
    });

    const renderButton = () => {
      const children: VNodeChild[] = [];
      const label = hasLabel.value ? slots.default?.() : undefined;
      const accessibleNameProps = fallbackAccessibleLabel.value
        ? { "aria-label": fallbackAccessibleLabel.value }
        : {};
      const titleAttrs = props.disabled || props.loading ? disabledTitleAttrs(titleLabel.value, attrs, label) : {};

      if (props.loading) {
        children.push(h("span", { class: "phi-button__spinner", "aria-hidden": "true" }));
      } else if (props.icon) {
        children.push(
          h(
            props.icon,
            mergeProps(
              { class: "phi-button__icon", "aria-hidden": "true" },
              props.iconProps,
            ),
          ),
        );
      }

      if (hasLabel.value) {
        children.push(
          h("span", { class: "phi-button__label" }, label ?? "Button"),
        );
      }

      return h(
        "button",
        mergeProps(props.loading ? loadingButtonAttrs(attrs) : attrs, accessibleNameProps, titleAttrs, {
          type: props.type,
          disabled: isDisabled.value,
          class: [
            "phi-button",
            `phi-button--${resolvedVariant.value}`,
            `phi-button--${resolvedSize.value}`,
            resolvedShape.value !== "base" ? `phi-button--${resolvedShape.value}` : undefined,
            {
              "phi-button--loading": props.loading,
              "phi-button--text": resolvedShape.value === "base" && hasLabel.value,
              "phi-button--with-icon": resolvedShape.value === "base" && hasLabel.value && (props.icon || props.loading),
            },
          ],
        }),
        children,
      );
    };

    return () => {
      if (!titleLabel.value) return renderButton();

      if (isDisabled.value) {
        return h(
          Tooltip,
          { asChild: true, content: props.title },
          {
            default: () =>
              h(
                "span",
                { class: "phi-button-tooltip-trigger", tabindex: 0 },
                renderButton(),
              ),
          },
        );
      }

      return h(
        Tooltip,
        { asChild: true, content: props.title },
        { default: renderButton },
      );
    };
  },
});
</script>

<style src="./button.css"></style>
