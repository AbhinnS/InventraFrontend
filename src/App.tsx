import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import Layout from "./components/Layout";
import Products from "./components/Products";
import Billing from "./components/Billing";
import Orders from "./components/Orders";
function App() {
  return (
    <Routes>
      {/* Login without Navbar */}
      <Route path="/" element={<Login />} />

      {/* All routes below have Navbar */}
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/orders" element={<Orders />} />
      </Route>
    </Routes>
  );
}

export default App;