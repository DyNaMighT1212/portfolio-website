import { Outlet, Link } from "react-router-dom";

export function Main() {
  return (
    <div>
      <h2>Main Layout</h2>

      <nav style={{ marginBottom: "20px",gap:"20px" }}>
        <Link to="/home" >
          Home
        </Link>

        <Link to="/about" >
          About
        </Link>

        <Link to="/products">Products</Link>
        <Link to="/allproducts">AllProduts</Link>
        <Link to="/cart">Cart</Link>
      </nav>

      <Outlet />
    </div>
  );
}