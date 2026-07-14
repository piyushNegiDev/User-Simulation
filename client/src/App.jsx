import { Route, Routes } from "react-router-dom";
import Users from "./components/Users";
import { useEffect, useState } from "react";
import { AppDataContext } from "./context/AppDataContext";
import LoginForm from "./components/LoginForm";
import SignUpForm from "./components/SignUpForm";
import ProtectedRoute from "./routes/ProtectedRoute";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [userNotFound, setUserNotFound] = useState(false);
  const [addingUser, setAddingUser] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  const fetchUserData = async () => {
    console.log("Fetching users...");
    try {
      setError(null);
      const response = await fetch("http://localhost:8001/api/users", {
        credentials: "include",
      });

      console.log("Status:", response.status);

      if (!response.ok) {
        console.log(response);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Users:", data);
      setUsers(data);
      setError(null);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
      setUserNotFound(false);
    }
  };

  const checkAuth = async () => {
    try {
      setAuthLoading(true);
      const response = await fetch("http://localhost:8001/api/auth/me", {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Auth Error");
      }
      const data = await response.json();
      if (data.success) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.log(error.message);
      setAuthLoading(false);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    const initialFetch = async () => {
      await checkAuth();
      if (isAuthenticated) {
        await fetchUserData();
      }
    };
    initialFetch();
  }, [isAuthenticated]);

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
        isAuthenticated,
        setIsAuthenticated,
        authLoading,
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
      <Route
        index
        element={
          <ProtectedRoute>
            <Users />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/signup" element={<SignUpForm />} />
    </Routes>
  );
};

export default App;
