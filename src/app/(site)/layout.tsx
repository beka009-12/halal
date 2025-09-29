import { type FC, ReactNode } from "react";
import scss from "./layout.module.scss";
import LayoutSite from "@/components/layout/LayoutSite";

interface ILay {
  children: ReactNode;
}

const layout: FC<ILay> = ({ children }) => {
  return <LayoutSite>{children}</LayoutSite>;
};

export default layout;
