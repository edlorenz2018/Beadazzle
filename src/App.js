import "./App.css";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Product from "./components/products";
function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Product />
    </div>
  );
}

export default App;