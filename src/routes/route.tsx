import { Routes, Route } from "react-router-dom";
import Home from "../pages/home";
import Shorts from "../pages/shorts";
import Cadastro from "../pages/cadastro";
import Login from "../pages/login";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shorts" element={<Shorts />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default AppRoutes;
