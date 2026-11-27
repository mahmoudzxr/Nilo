import { type ComponentType, type SVGProps } from "react";

export type Service = {
  title: string;
  description: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  features: string[];
};
