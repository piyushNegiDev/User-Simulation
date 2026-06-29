import { useEffect } from "react";
import { useState } from "react";
import User from "./User";
import SearchBar from "./SearchBar";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [inputValue, setInputValue] = useState("");

  const fetchUserData = async () => {
    try {
      const response = await fetch("http://localhost:8001/api/users");

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialFetch = async () => {
      await fetchUserData();
    };
    initialFetch();
  }, []);

  if (loading)
    return <p className="text-white">Loading data from backend...</p>;
  if (error)
    return <p className="text-white">Error connecting to server: {error}</p>;

  return (
    <div className="text-white w-full">
      <SearchBar
        inputValue={inputValue}
        setInputValue={setInputValue}
        fetchUserData={fetchUserData}
        setUsers={setUsers}
      />

      {users.length > 1 && (
        <div className="md:grid-cols-2 grid lg:grid-cols-3 gap-5">
          {users.map((user) => {
            return <User user={user} key={user.id} />;
          })}
        </div>
      )}

      {users.length === 1 && (
        <div>
          {users.map((user) => {
            return <User user={user} className={"max-w-100"} />;
          })}
        </div>
      )}
    </div>
  );
};

export default Users;
