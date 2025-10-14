import { type FC } from "react";
import scss from "./GlobalBtn.module.scss";
import Image from "next/image";

interface IGlobalBtn {
  icon?: string;
  title: string;
}

const GlobalBtn: FC<IGlobalBtn> = ({ icon, title }) => {
  return (
    <button className={scss.btn}>
      {icon && (
        <Image
          src={icon}
          alt="icon"
          width={22}
          height={22}
          className={scss.icon}
        />
      )}
      <span>{title}</span>
    </button>
  );
};

export default GlobalBtn;
