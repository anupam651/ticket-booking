import { BrowserRouter, Routes, Route } from "react-router-dom";

import Events from "./pages/Event";
import EventDetails from "./pages/EventDetails";
import Confirmation from "./pages/Confirmation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Events />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;