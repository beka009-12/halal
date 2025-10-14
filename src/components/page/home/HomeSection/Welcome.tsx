import { type FC } from "react";
import scss from "./Welcome.module.scss";
import milk from "../../../../../public/milk.svg";
import Image from "next/image";
import GlobalBtn from "@/ui/btn/GlobalBtn";

const Welcome: FC = () => {
  return (
    <section className={scss.Welcome}>
      <div className={scss.content}>
        <div className={scss.info}>
          <h1 className={scss.sale}>
            Акция <br /> до 80%
          </h1>
          <p className={scss.description}>Успей купить по выгодной цене!</p>
          <GlobalBtn title="Купить" />
        </div>
        <div className={scss.banner}>
          <Image
            className={scss.img}
            src={milk}
            alt="banner"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ width: "100%", height: "auto" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Welcome;
