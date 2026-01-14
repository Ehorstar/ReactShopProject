import Cart from "./components/Cart";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProductList from "./components/ProductsList";
import "./index.css";

function App() {
  return (
    <div className="app">
      <Header />
      <main className="content">
        <ProductList />
        <Cart />
      </main>
      <Footer />
    </div>
  );
}

export default App;
