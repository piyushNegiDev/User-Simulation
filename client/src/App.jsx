import { Route, Routes } from "react-router-dom";
import Users from "./components/Users";
import { useEffect, useState } from "react";
import { AppDataContext } from "./context/AppDataContext";
import LoginForm from "./components/LoginForm";
import SignUpForm from "./components/SignUpForm";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [userNotFound, setUserNotFound] = useState(false);
  const [addingUser, setAddingUser] = useState(false);

  const fetchUserData = async () => {
    try {
      const response = await fetch("http://localhost:8001/api/users", {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
      setUserNotFound(false);
    }
  };

  useEffect(() => {
    const initialFetch = async () => {
      await fetchUserData();
    };
    initialFetch();
  }, []);

  return (
    <AppDataContext.Provider
      value={{
        users,
        setUsers,
        loading,
        setLoading,
        error,
        setError,
        inputValue,
        setInputValue,
        userNotFound,
        setUserNotFound,
        fetchUserData,
        addingUser,
        setAddingUser,
      }}
    >
      <div className="px-10 py-5 min-h-screen bg-linear-to-r from-gray-600 to-gray-800 text-white">
        <Paths />
      </div>
    </AppDataContext.Provider>
  );
};

const Paths = () => {
  return (
    <Routes>
      <Route index element={<Users />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/signup" element={<SignUpForm />} />
    </Routes>
  );
};

export default App;
