declare module "react-animation" {
  import type { CSSProperties, ReactNode } from "react";

  type AnimateName =
    | "fadeIn"
    | "fadeOut"
    | "fadeInUp"
    | "popIn"
    | "popOut"
    | "bounceIn"
    | "bounceOut"
    | "slideIn"
    | "slideOut";

  interface AnimateOnChangeProps {
    children: ReactNode;
    animation?: string;
    animationIn?: AnimateName | string;
    animationOut?: AnimateName | string;
    className?: string;
    durationOut?: number;
    style?: CSSProperties;
  }

  interface HideUntilLoadedProps {
    children: ReactNode;
    imageToLoad: string;
    animationIn?: AnimateName | string;
    Spinner?: React.ComponentType;
    style?: CSSProperties;
  }

  interface AnimateGroupProps {
    children: ReactNode;
    animation?: string;
    animationIn?: AnimateName | string;
    animationOut?: AnimateName | string;
    className?: string;
    durationOut?: number;
  }

  export const AnimateOnChange: (props: AnimateOnChangeProps) => JSX.Element;
  export const HideUntilLoaded: (props: HideUntilLoadedProps) => JSX.Element;
  export const AnimateGroup: (props: AnimateGroupProps) => JSX.Element;
  export const animations: Record<string, string>;
  export const easings: Record<string, string>;
}
