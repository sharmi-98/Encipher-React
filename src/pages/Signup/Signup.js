import styles from "./Signup.module.css";

const Signup = () => {
  return (
    <section className={styles.signup}>
      <div className={styles.card}>
        <h2>Create Your <span>Account</span></h2>
        <p className={styles.desc}>
          Join Sharmi Store and unlock exclusive styles, faster checkout,
          and special member-only offers.
        </p>
        <form className={styles.form}>
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />
          <button type="submit" className={styles.signupBtn}>
            Create Account
          </button>
        </form>
        <p className={styles.loginText}>
          Already have an account? <span>Login here</span>
        </p>
      </div>
    </section>
  );
};

export default Signup;
