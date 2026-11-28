import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout/Layout";
import Placeholder from "./Pages/Placeholder";
import Drivers from "./Pages/Drivers/Drivers";
import Transactions from "./Pages/Transactions/Transactions";
const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Navigate to="/drivers" replace />} />
      <Route path="dashboard" element={<Placeholder title="დეშბორდი" />} />
      <Route path="drivers" element={<Drivers />} />
      <Route path="balance" element={<Placeholder title="ბალანსის მოძრაობა" />} />
      <Route path="rent" element={<Placeholder title="გაქირავება" />} />
      <Route path="bonuses" element={<Placeholder title="გაცემული ბონუსები" />} />
      <Route path="loyalty" element={<Placeholder title="ლოიალობა" />} />
      <Route path="terms" element={<Placeholder title="სამუშაო პირობები" />} />
      <Route path="*" element={<Placeholder title="გვერდი ვერ მოიძებნა" />} />
      <Route path="transactions" element={<Transactions />} />
    </Route>
  </Routes>
);

export default App;