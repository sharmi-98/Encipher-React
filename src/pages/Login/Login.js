import styles from "./Login.module.css";

const Login = () => {
  return (
    <section className={styles.login}>
      <div className={styles.card}>
        <h2>Welcome Back</h2>
        <p>
          Sign in to access your account, track orders, and enjoy a personalized
          shopping experience.
        </p>
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />
        <div className={styles.row}>
          <label>
            <input type="checkbox" /> Remember
          </label>
          <span className={styles.forgot}>Forgot password?</span>
        </div>
        <button className={styles.loginBtn}>Login</button>
        <p className={styles.bottom}>
          Don’t have an account? <span>Create one</span>
        </p>
      </div>
    </section>
  );
};

export default Login;
