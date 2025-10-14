import { type FC } from "react";
import scss from "./Products.module.scss";
import Grid from "@/ui/gridCards/Grid";

const Products: FC = () => {
  return (
    <section className={scss.Products}>
      <div className={scss.content}>
        <Grid />
      </div>
    </section>
  );
};

export default Products;
