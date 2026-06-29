import { Route, Routes } from "react-router-dom";
import Users from "./components/Users";

const App = () => {
  return (
    <div className="px-10 py-5 min-h-screen bg-linear-to-r from-gray-600 to-gray-800">
      <Paths />
    </div>
  );
};

const Paths = () => {
  return (
    <Routes>
      <Route index element={<Users />} />
    </Routes>
  );
};

export default App;
