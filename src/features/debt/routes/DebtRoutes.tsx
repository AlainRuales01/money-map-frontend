import { Route, Routes } from "react-router";
import DebtsPage from "../pages/DebtsPage";

const DebtRoutes = () => (
  <Routes>
    <Route index element={<DebtsPage />} />
  </Routes>
);

export default DebtRoutes;
