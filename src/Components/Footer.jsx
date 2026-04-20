const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>
        © Quincy's styling .
      </p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#282c34",
    padding: "1rem",
    textAlign: "center",
    marginTop: "auto",
  },
  text: {
    color: "#aaa",
    margin: 0,
  },
};

export default Footer;