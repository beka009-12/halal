import { type FC } from "react";
import scss from "./Header.module.scss";

const Header: FC = () => {
  return (
    <header className={scss.Header}>
      <div className="container">
        <div className={scss.content}>
          <h1>HALAL industry</h1>
          <div className={scss.auth}>
            <span>Стать продавцом</span>
            <button className={scss.loginBtn}>Войти</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
