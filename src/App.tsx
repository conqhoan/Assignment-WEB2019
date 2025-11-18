import { Routes, Route, Navigate } from "react-router-dom";
import LayoutAdmin from "./layouts/LayoutAdmin";
import FoodList from "./pages/FoodList";
import FoodAdd from "./pages/FoodAdd";
import FoodDetail from "./pages/FoodDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LayoutAdmin />}>
        <Route index element={<Navigate to="/foods" />} />
        <Route path="foods" element={<FoodList />} />
        <Route path="foods/add" element={<FoodAdd />} />
        <Route path="foods/:id" element={<FoodDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
