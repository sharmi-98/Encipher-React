import { useLocation, useNavigate } from "react-router-dom";
import styles from "./Payment.module.css";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  if (!state) {
    return (
      <h2 style={{ textAlign: "center" }}>
        No payment data
      </h2>
    );
  }
  const { name, price, quantity, image } = state;
  const priceNum = Number(price);
  const qtyNum = Number(quantity);
  const total = priceNum * qtyNum;
  return (
    <section className={styles.payment}>
      <div className={styles.card}>
        <h2>Payment Details</h2>
        <img src={image} alt={name} />
        <p>
          <strong>Product:</strong> {name}
        </p>
        <p>
          <strong>Price:</strong> ₹{priceNum}
        </p>
        <p>
          <strong>Quantity:</strong> {qtyNum}
        </p>
        <p className={styles.total}>
          <strong>Total:</strong> ₹{total}
        </p>
        <button className={styles.payBtn} onClick={()=>{alert("🎉Payment success")}}>
          Pay ₹{total}
        </button>
        <button
          className={styles.back}
          onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    </section>
  );
};

export default Payment;
