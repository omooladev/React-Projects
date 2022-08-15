//?import statements
import questions from "./data";
import Questions from "./Components/questions";
//? styles
import "./App.css";

const App = () => {
  return (
    <section className="container">
      <h2 className="header">Questions And Answers About Login</h2>
      <Questions questions={questions} />
    </section>
  );
};

export default App;
