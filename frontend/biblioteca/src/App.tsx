import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import "./App.css";
import Testes from "./pages/Testes";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/testes" element={<Testes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
