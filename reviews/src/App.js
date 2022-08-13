import "./App.css";
import Reviews from "./Components/reviews";

const App = () => {
  return (
    <section className="container">
      <div id="header">
        <h1 id="our-review">Our Reviews</h1>
        <p id="line"></p>
      </div>
      <Reviews />
    </section>
  );
};

export default App;
