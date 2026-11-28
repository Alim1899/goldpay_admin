import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout/Layout";
import Placeholder from "./Pages/Placeholder";
import Drivers from "./Pages/Drivers/Drivers";
import Transactions from "./Pages/Transactions/Transactions";
import Balance from "./Pages/Balance/Balance";
import Terms from "./Pages/Terms/Terms";
const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Navigate to="/drivers" replace />} />
      <Route path="dashboard" element={<Placeholder title="დეშბორდი" />} />
      <Route path="drivers" element={<Drivers />} />
      <Route path="rent" element={<Placeholder title="გაქირავება" />} />
      <Route path="bonuses" element={<Placeholder title="გაცემული ბონუსები" />} />
      <Route path="loyalty" element={<Placeholder title="ლოიალობა" />} />
      <Route path="*" element={<Placeholder title="გვერდი ვერ მოიძებნა" />} />
      <Route path="transactions" element={<Transactions />} />
      <Route path="balance" element={<Balance />} />
      <Route path="terms" element={<Terms />} />
    </Route>
  </Routes>
);

export default App;