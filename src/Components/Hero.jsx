const Hero = () => {
  return (
    <section style={styles.hero}>
      <h1 style={styles.title}>Welcome to Quincy's styling</h1>
      <p style={styles.subtitle}>
        Discover modern fashion and style
      </p>
      <button style={styles.button}>Get Started</button>
    </section>
  );
};

const styles = {
  hero: {
    background: "linear-gradient(135deg, #61dafb, #4fa3d1)",
    padding: "4rem 1rem",
    textAlign: "center",
    color: "#fff",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1.2rem",
    marginBottom: "20px",
  },
  button: {
    padding: "12px 25px",
    border: "none",
    backgroundColor: "#282c34",
    color: "#fff",
    cursor: "pointer",
    borderRadius: "5px",
    fontSize: "1rem",
  },
};

export default Hero;