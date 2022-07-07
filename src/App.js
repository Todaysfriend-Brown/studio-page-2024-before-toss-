import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import Footer from "./components/Footer";
import Studio from "./routes/Studio";
import StudioRoom from "./routes/StudioRoom";
import Equip from "./routes/Equip";
import Reservation from "./routes/Reservation";
import Address from "./routes/Address";

function App() {
  return (
    <BrowserRouter>
      <Routes>            
        <Route path="/" element={<Home />} ></Route>      
        <Route path="/studio" element={<Studio />} ></Route>      
        <Route path="/studio/total" element={<Studio />} ></Route>      
        <Route path="/studio/studioroom" element={<StudioRoom />} ></Route>      
        <Route path="/equipment" element={<Equip />} ></Route>      
        <Route path="/reservation" element={<Reservation />} ></Route>   
        <Route path="/address" element={<Address />} ></Route>      
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
