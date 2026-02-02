import styles from "./Navbar.module.css";
import { FaBagShopping } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );
  const handleNavClick = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <div
          className={styles.logo}
          onClick={() => handleNavClick("home")}>
          <span>SHARMI</span> STORE
        </div>
        <ul className={styles.menu}>
          <li onClick={() => handleNavClick("home")}>Home</li>
          <li onClick={() => handleNavClick("products")}>Products</li>
          <li onClick={() => handleNavClick("about")}>About</li>
          <li onClick={() => handleNavClick("contact")}>Contact</li>
          <li onClick={() => handleNavClick("account")}>Account</li>
          <li
            className={styles.icon}
            onClick={() => navigate("/cart")}>
            <FaBagShopping />
            {cartItems.length > 0 && (
              <span>{cartItems.length}</span>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
