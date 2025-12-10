
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Peaple from "./Peaple";
import NavBar from "./NavBar";
import Lawyers from "./Lawyers";
import Hello from "./Hello";
import Products from "./Products";
import Home from "./Home";
import Students from "./Students";
function App() {
  const studentList = ["james", "Phocas", "john", "cedrick", "shema"];
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/peaple" element={<Peaple />} />
        <Route path="/lawyers" element={<Lawyers />} />
        <Route path="/hello" element={<Hello />} />
        <Route path="/products" element={<Products />} />
        <Route path="/students" element={<Students/>}/>
      </Routes>

    </BrowserRouter>
  );
}
export default App
