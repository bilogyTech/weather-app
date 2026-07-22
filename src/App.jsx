import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import MapPage from "./pages/MapPage";
import Planner from "./pages/Planner";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/map"
          element={<MapPage />}
        />

        <Route
          path="/planner"
          element={<Planner />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;