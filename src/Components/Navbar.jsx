const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Quincy's Styling</h2>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: "#282c34",
    padding: "1rem",
  },
  logo: {
    color: "#fff",
    margin: 0,
  },
};

export default Navbar;