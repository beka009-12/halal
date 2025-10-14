"use client";
import { type FC, useState } from "react";
import scss from "./Grid.module.scss";
import Cards from "./cards/Cards";

interface Product {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  price: string;
  sale: string;
}

const products: Product[] = [
  {
    id: 1,
    title: "Product 1",
    category: "accessories",
    imageUrl:
      "https://lezzat.co.uk/wp-content/uploads/2021/03/Amazon-Product-Photography-Agency-UK-1.jpg",
    price: "$10.00",
    sale: "1sale",
  },
  {
    id: 2,
    title: "Product 2",
    category: "smartphones",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000",
    price: "$15.00",
    sale: "1.5sale",
  },
  {
    id: 3,
    title: "Product 3",
    category: "accessories",
    imageUrl:
      "https://lezzat.co.uk/wp-content/uploads/2021/03/Amazon-Product-Photography-Agency-UK-1.jpg",
    price: "$10.00",
    sale: "1sale",
  },
  {
    id: 4,
    title: "Product 4",
    category: "smartphones",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000",
    price: "$15.00",
    sale: "1.5sale",
  },
  {
    id: 5,
    title: "Product 5",
    category: "accessories",
    imageUrl:
      "https://lezzat.co.uk/wp-content/uploads/2021/03/Amazon-Product-Photography-Agency-UK-1.jpg",
    price: "$10.00",
    sale: "1sale",
  },
  {
    id: 6,
    title: "Product 6",
    category: "smartphones",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000",
    price: "$15.00",
    sale: "1.5sale",
  },
  {
    id: 7,
    title: "Product 7",
    category: "laptops",
    imageUrl:
      "https://lezzat.co.uk/wp-content/uploads/2021/03/Amazon-Product-Photography-Agency-UK-1.jpg",
    price: "$999.00",
    sale: "2sale",
  },
  {
    id: 8,
    title: "Product 8",
    category: "laptops",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000",
    price: "$1200.00",
    sale: "3sale",
  },
];

// Названия категорий на русском
const categoryNames: { [key: string]: string } = {
  accessories: "Аксессуары",
  smartphones: "Смартфоны",
  laptops: "Ноутбуки",
};

const Grid: FC = () => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {} as { [key: string]: Product[] });

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category)
        : [...prev, category]
    );
  };

  const goToCategoryPage = (category: string) => {
    console.log(`Переход к категории: ${category}`);
    window.location.href = `/category/${category}`;
  };

  return (
    <div className={scss.GridContainer}>
      {Object.entries(groupedProducts).map(([category, categoryProducts]) => {
        const isExpanded = expandedCategories.includes(category);
        const displayedProducts = isExpanded
          ? categoryProducts
          : categoryProducts.slice(0, 8);

        return (
          <div key={category} className={scss.CategorySection}>
            <div className={scss.CategoryHeader}>
              <h2 className={scss.CategoryTitle}>
                {categoryNames[category] || category}
              </h2>
              <span onClick={() => goToCategoryPage(category)}>
                Смотреть все
              </span>
            </div>

            <div className={scss.Grid}>
              {displayedProducts.map((product) => (
                <Cards
                  key={product.id}
                  imageUrl={product.imageUrl}
                  sale={product.sale}
                  price={product.price}
                  title={product.title}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Grid;
