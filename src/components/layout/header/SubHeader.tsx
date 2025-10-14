import { type FC } from "react";
import scss from "./SubHeader.module.scss";

const SubHeader: FC = () => {
  return (
    <section className={scss.SubHeader}>
      <div className="container">
        <div className={scss.content}></div>
      </div>
    </section>
  );
};

export default SubHeader;
