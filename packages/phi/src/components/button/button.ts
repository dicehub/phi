import type { VNode } from "vue";

export const BUTTON_VARIANTS = [
  "primary",
  "secondary",
  "ghost",
  "destructive",
  "secondary-destructive",
  "outline",
] as const;

export const BUTTON_SIZES = ["xs", "sm", "base", "lg"] as const;
export const BUTTON_SHAPES = ["base", "default", "square", "circle"] as const;
export const BUTTON_TONES = ["accent", "neutral", "ghost"] as const;

export const BUTTON_DEFAULT_VARIANT = "secondary";
export const BUTTON_DEFAULT_SIZE = "base";
export const BUTTON_DEFAULT_SHAPE = "base";

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];
export type ButtonSize = (typeof BUTTON_SIZES)[number];
export type ButtonShape = (typeof BUTTON_SHAPES)[number];
export type ButtonTone = (typeof BUTTON_TONES)[number];
export type ResolvedButtonShape = Exclude<ButtonShape, "default">;

// A disabled button cannot open its own tooltip. Keep the reason available
// even when the focusable tooltip wrapper is inactive.
export function disabledTitleAttrs(title: string | undefined, attrs: Record<string, unknown>, label?: VNode[]) {
  if (!title) return {};
  const text = label?.length === 1 ? label[0].children : undefined;
  if (!label?.length && !attrs["aria-label"] && !attrs["aria-labelledby"]) return { "aria-label": title };
  if (
    attrs["aria-description"] ||
    attrs["aria-describedby"] ||
    attrs["aria-label"] === title ||
    (typeof text === "string" && text.trim() === title)
  ) return {};
  return { "aria-description": title };
}

const toneVariantMap: Record<ButtonTone, ButtonVariant> = {
  accent: "primary",
  neutral: "secondary",
  ghost: "ghost",
};

export function isButtonVariant(value: unknown): value is ButtonVariant {
  return typeof value === "string" && BUTTON_VARIANTS.includes(value as ButtonVariant);
}

export function isButtonSize(value: unknown): value is ButtonSize {
  return typeof value === "string" && BUTTON_SIZES.includes(value as ButtonSize);
}

export function isButtonShape(value: unknown): value is ButtonShape {
  return typeof value === "string" && BUTTON_SHAPES.includes(value as ButtonShape);
}

export function isButtonTone(value: unknown): value is ButtonTone {
  return typeof value === "string" && BUTTON_TONES.includes(value as ButtonTone);
}

export function resolveButtonVariant(variant?: ButtonVariant, tone?: ButtonTone): ButtonVariant {
  if (isButtonVariant(variant)) return variant;
  if (isButtonTone(tone)) return toneVariantMap[tone];

  return BUTTON_DEFAULT_VARIANT;
}

export function resolveButtonSize(size?: ButtonSize): ButtonSize {
  return isButtonSize(size) ? size : BUTTON_DEFAULT_SIZE;
}

export function resolveButtonShape(shape?: ButtonShape): ResolvedButtonShape {
  if (shape === "default") return "base";

  return isButtonShape(shape) ? shape : BUTTON_DEFAULT_SHAPE;
}
