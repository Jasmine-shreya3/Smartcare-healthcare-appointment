import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Appointment from "./pages/Appointment";
import Doctors from "./pages/Doctors";
import Patient from "./pages/Patient";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/appointment" element={<Appointment />} />

        <Route path="/doctors" element={<Doctors />} />

        <Route path="/patients" element={<Patient />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;