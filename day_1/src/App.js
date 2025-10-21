import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";
import "./App.css";

function App() {
  function handleClick() {
    alert("Button clicked!");
  }

  return (
    <div className="route">
      <Header />
      <main className="main">
        <h2>Welcome to Samar Website</h2>
        <Button label="Click Me" onClick={handleClick} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
