import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Product from "./Product";
import Profile from "./Profile";
function App() {
  return (
    <BrowserRouter>
      <nav style={{ display:"flex",gap:"300px",padding:"20px"}}>
        <Link to="/">Product </Link>
        <Link to="/Profile"> Profile</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);

