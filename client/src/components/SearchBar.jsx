import { useContext } from "react";
import { AppDataContext } from "../context/AppDataContext";

const SearchBar = () => {
  const {
    inputValue,
    setInputValue,
    fetchUserData,
    setUserNotFound,
    setUsers,
    setAddingUser,
  } = useContext(AppDataContext);

  const searchUser = async (id) => {
    if (!inputValue) {
      fetchUserData();
      return;
    }
    try {
      const response = await fetch(`http://localhost:8001/api/users/${id}`);
      console.log(response);

      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();
      const userArray = [data];
      setUsers(userArray);
      setUserNotFound(false);
    } catch (err) {
      console.log(err.message);
      setUserNotFound(true);
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(`http://localhost:8001/api/users/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setUserNotFound(false);
      fetchUserData();
      console.log(data);
    } catch (err) {
      console.log(err.message);
      setUserNotFound(true);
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
          searchUser(Number(inputValue));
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
          deleteUser(Number(inputValue));
        }}
        className="border px-5 py-3 rounded-xl text-lg"
      >
        Delete User
      </button>
    </div>
  );
};

export default SearchBar;
