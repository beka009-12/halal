import Category from "./HomeSection/Category";
import Products from "./HomeSection/Products";
import Welcome from "./HomeSection/Welcome";

const HomePage = () => {
  return (
    <div className="container">
      <Welcome />
      <Category />
      <Products />
    </div>
  );
};

export default HomePage;
