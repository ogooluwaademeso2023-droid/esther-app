import Navbar from "./Components/Navbar.jsx";
import Hero from "./Components/Hero.jsx"
import Footer from "./Components/Footer.jsx";
import Card from "./Components/Card.jsx";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />

      <div style={{ display: "flex", gap: "20px", padding: "2rem" }}>
        <Card title="Hair Styling" description="Professional hair styling services." />
        <Card title="Makeup" description="Enhance your beauty with our makup services." />
        <Card title="Outfits" description="Trendy and stylish outfits for all occasion." />
      </div>

      <Footer />
    </div>
  );
};

export default App;