import "./App.css";
import New from "./New.jsx";
import Quiz from "./Quiz.jsx";
import NavBar from "./components/Navbar";
import Body from "./components/body.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/new" element={<New />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
