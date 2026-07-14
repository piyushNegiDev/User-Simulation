import { useContext } from "react";
import { AppDataContext } from "../context/AppDataContext";
import { searchUser, deleteUser } from "../utils/userCRUD";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const {
    inputValue,
    setInputValue,
    fetchUserData,
    setUserNotFound,
    setUsers,
    setAddingUser,
    setIsAuthenticated,
  } = useContext(AppDataContext);

  const navigate = useNavigate();

  const handleUserLogout = async () => {
    try {
      const response = await fetch("http://localhost:8001/api/auth/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Something went wrong!");
      }
      const data = await response.json();

      if (data.success) {
        setUsers([]);
        setIsAuthenticated(false);
        navigate("/login");
      }
      //   console.log(data.success);
      //   console.log(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="flex gap-5 mb-10">
      <input
        className="flex-1 border px-5 py-2 rounded-xl placeholder:text-white focus:outline-none"
        type="number"
        min="1"
        placeholder="Search User By Id"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      />
      <button
        className="border px-5 py-3 rounded-xl text-lg"
        onClick={() => {
          setAddingUser(false);
          const id = Number(inputValue);
          searchUser({
            id,
            inputValue,
            fetchUserData,
            setUserNotFound,
            setUsers,
          });
        }}
      >
        Search
      </button>

      <button
        onClick={() => {
          setAddingUser(true);
          setUserNotFound(false);
        }}
        className="border px-5 py-3 rounded-xl text-lg"
      >
        Add User
      </button>

      <button
        onClick={() => {
          const id = Number(inputValue);
          deleteUser({ id, setUserNotFound, fetchUserData });
        }}
        className="border px-5 py-3 rounded-xl text-lg"
      >
        Delete User
      </button>

      <button
        onClick={() => {
          handleUserLogout();
        }}
        className="border px-5 py-3 rounded-xl text-lg"
      >
        Logout
      </button>
    </div>
  );
};

export default SearchBar;
