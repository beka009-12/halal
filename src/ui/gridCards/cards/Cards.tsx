import { type FC } from "react";
import scss from "./Cards.module.scss";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";

interface CardProps {
  title: string;
  imageUrl: string;
  price: string;
  sale: string;
}

const Cards: FC<CardProps> = ({ imageUrl, sale, price, title }) => {
  return (
    <div className={scss.realCard}>
      <div className={scss.card}>
        <CiHeart className={scss.icon} />
        <img className={scss.image} src={imageUrl} alt={title} />
        <div className={scss.text}>
          <div className={scss.title}>
            <p className={scss.price}>{price}</p>
            <p>{title}</p>
          </div>
          <p>{sale}</p>
        </div>
      </div>
      <button className={scss.btn}>
        {" "}
        <IoCartOutline className={scss.icon} /> Добавить в корзину
      </button>
    </div>
  );
};

export default Cards;
