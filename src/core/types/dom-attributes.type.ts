import type { CSSProperties } from "react";

export interface CustomCSSProperties extends CSSProperties {
  [key: `--${string}`]: string | number | undefined;
}