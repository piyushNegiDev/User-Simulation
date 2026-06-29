import { useEffect } from "react";
import { useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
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
    fetchUserData();
  }, []);

  const searchUser = async (id) => {
    const response = await fetch(`http://localhost:8001/api/users/${id}`);
    const data = await response.json();
    const userArray = [data];
    setUsers(userArray);
  };

  if (loading) return <p>Loading data from backend...</p>;
  if (error) return <p>Error connecting to server: {error}</p>;

  return (
    <div>
      <div>
        <input
          type="number"
          min="1"
          placeholder="Search User By Id"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
        />
        <button onClick={() => searchUser(inputValue)}>Search</button>
      </div>

      {users.length > 1 &&
        users.map((user) => {
          return <p key={user.id}>{user.first_name}</p>;
        })}

      {users.length === 1 && (
        <div>
          {users.map((user) => {
            return <p key={user.id}>{user.first_name}</p>;
          })}
        </div>
      )}
    </div>
  );
};

export default Users;
