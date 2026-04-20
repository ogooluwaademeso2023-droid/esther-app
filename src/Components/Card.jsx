const Card = ({ title, description }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.text}>{description}</p>
    </div>
  );
};

const styles = {
  card: {
    width: "250px",
    padding: "1.5rem",
    borderRadius: "10px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },
  title: {
    marginBottom: "10px",
  },
  text: {
    color: "#555",
  },
};

export default Card;