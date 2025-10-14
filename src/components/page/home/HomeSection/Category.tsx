import { type FC } from "react";
import scss from "./Category.module.scss";

const categories = [
  {
    id: 1,
    name: "Рис",
    url: "https://www.usarice.com/images/default-source/usa-rice-daily-images/international-promotion/ip-canadas-new-food-guide-190131.jpg?sfvrsn=42d6db8d_10",
  },
  {
    id: 2,
    name: "Салаты",
    url: "https://foodsafetyhelpline.com/wp-content/uploads/2020/11/quinoa-mushrooms-lettuce-red-cabbage-spinach-cucumbers-tomatoes-bowl-buddha-dark-top-view.jpg",
  },
  {
    id: 3,
    name: "Десерты",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAcHJq2CavSsFResyHHFqrHkWyT0bjTt9e6WAoU-S6msOVeEVunv0YV89yzIOYPz30oxM&usqp=CAU",
  },
  {
    id: 4,
    name: "Супы",
    url: "https://www.usarice.com/images/default-source/usa-rice-daily-images/international-promotion/ip-canadas-new-food-guide-190131.jpg?sfvrsn=42d6db8d_10",
  },
  {
    id: 5,
    name: "Боулы",
    url: "https://foodsafetyhelpline.com/wp-content/uploads/2020/11/quinoa-mushrooms-lettuce-red-cabbage-spinach-cucumbers-tomatoes-bowl-buddha-dark-top-view.jpg",
  },
  {
    id: 6,
    name: "Выпечка",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAcHJq2CavSsFResyHHFqrHkWyT0bjTt9e6WAoU-S6msOVeEVunv0YV89yzIOYPz30oxM&usqp=CAU",
  },
  {
    id: 7,
    name: "Напитки",
    url: "https://www.usarice.com/images/default-source/usa-rice-daily-images/international-promotion/ip-canadas-new-food-guide-190131.jpg?sfvrsn=42d6db8d_10",
  },
  {
    id: 8,
    name: "Закуски",
    url: "https://foodsafetyhelpline.com/wp-content/uploads/2020/11/quinoa-mushrooms-lettuce-red-cabbage-spinach-cucumbers-tomatoes-bowl-buddha-dark-top-view.jpg",
  },
  {
    id: 9,
    name: "Соусы",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAcHJq2CavSsFResyHHFqrHkWyT0bjTt9e6WAoU-S6msOVeEVunv0YV89yzIOYPz30oxM&usqp=CAU",
  },
  {
    id: 10,
    name: "Закуски",
    url: "https://foodsafetyhelpline.com/wp-content/uploads/2020/11/quinoa-mushrooms-lettuce-red-cabbage-spinach-cucumbers-tomatoes-bowl-buddha-dark-top-view.jpg",
  },
  {
    id: 11,
    name: "Соусы",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAcHJq2CavSsFResyHHFqrHkWyT0bjTt9e6WAoU-S6msOVeEVunv0YV89yzIOYPz30oxM&usqp=CAU",
  },
];

const Category: FC = () => {
  return (
    <div className={scss.category}>
      <h3 className={scss.title}>Все категории</h3>
      <div className={scss.categories}>
        <div className={scss.menu}>
          <span className={scss.menu_category}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className={scss.icon}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
            Все категории
          </span>
        </div>
        {categories.map((cat) => (
          <div key={cat.id} className={scss.card}>
            <img src={cat.url} alt={cat.name} />
            <div className={scss.overlay}>
              <span className={scss.name}>{cat.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
