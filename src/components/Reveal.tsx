import { createElement, type ReactNode } from "react";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

type RevealTag =
  | "div"
  | "section"
  | "article"
  | "header"
  | "footer"
  | "main"
  | "ul"
  | "ol"
  | "li"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "span"
  | "figure"
  | "figcaption"
  | "blockquote";

const DEFAULT_DURATION = 0.8;
const DEFAULT_DISTANCE = 40;
const DEFAULT_STAGGER = 0.1;

type RestProps = Record<string, unknown>;

type BaseProps = {
  as?: RevealTag;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  children?: ReactNode;
};

type RevealProps = BaseProps & {
  /** "view" déclenche à l'entrée dans le viewport, "load" au chargement. */
  trigger?: "view" | "load";
} & RestProps;

type RevealStaggerProps = {
  as?: RevealTag;
  stagger?: number;
  delayChildren?: number;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
  className?: string;
  children?: ReactNode;
} & RestProps;

type RevealStaggerItemProps = BaseProps & {
  /** Facteur de départ (0.96 = très léger rétrécissement). */
  scale?: number;
} & RestProps;

type RevealZoomProps = {
  className?: string;
  children?: ReactNode;
  scale?: number;
};

function directionAnimation(direction: RevealDirection): string {
  if (direction === "left") return "fade-left";
  if (direction === "right") return "fade-right";
  if (direction === "down") return "fade-down";
  if (direction === "none") return "fade-in";
  return "fade-up";
}

export function Reveal({
  as = "div",
  direction = "up",
  delay = 0,
  duration = DEFAULT_DURATION,
  distance = DEFAULT_DISTANCE,
  trigger = "view",
  className,
  children,
  ...rest
}: RevealProps) {
  /* "up" sans précision → délègue l'alternance automatique à AnimationProvider */
  const anim = direction === "up" ? "fade-auto"
    : direction === "none" ? "fade-in"
    : `fade-${direction}`;

  return createElement(
    as,
    {
      "data-anim": anim,
      "data-delay": delay > 0 ? delay : undefined,
      "data-duration": duration,
      "data-distance": distance,
      "data-trigger": trigger === "load" ? "load" : undefined,
      className,
      ...rest,
    },
    children,
  );
}

export function RevealStagger({
  as = "div",
  stagger = DEFAULT_STAGGER,
  delayChildren = 0,
  direction = "up",
  distance = DEFAULT_DISTANCE,
  duration = DEFAULT_DURATION,
  className,
  children,
  ...rest
}: RevealStaggerProps) {
  return createElement(
    as,
    {
      "data-anim": "stagger",
      "data-stagger": stagger,
      "data-delay": delayChildren > 0 ? delayChildren : undefined,
      "data-direction": direction,
      "data-distance": distance,
      "data-duration": duration,
      className,
      ...rest,
    },
    children,
  );
}

export function RevealStaggerItem({
  as = "div",
  direction = "up",
  delay = 0,
  duration,
  distance = DEFAULT_DISTANCE,
  scale = 1,
  className,
  children,
  ...rest
}: RevealStaggerItemProps) {
  return createElement(
    as,
    {
      "data-item-direction": direction,
      "data-item-delay": delay > 0 ? delay : undefined,
      "data-item-duration": duration,
      "data-item-distance": distance,
      "data-item-scale": scale,
      className,
      ...rest,
    },
    children,
  );
}

export function RevealZoom({
  className,
  children,
  scale = 1.08,
}: RevealZoomProps) {
  return (
    <div data-reveal-zoom={scale} className={className}>
      {children}
    </div>
  );
}
