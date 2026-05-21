import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import MyPics from "./MyPics.js";
import Capture from "./Capture.js"
function App() {
  return (
    <BrowserRouter>
      <nav style={{ display:"flex",gap:"300px",padding:"20px"}}>
        <Link to="/">MyPics </Link>
        <Link to="/Capture"> Capture</Link>
      </nav>

      <Routes>
        <Route path="/" element={<MyPics />} />
        <Route path="/Capture" element={<Capture />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);






