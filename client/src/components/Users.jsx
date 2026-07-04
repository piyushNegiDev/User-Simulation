import { useContext } from "react";
import { AppDataContext } from "../context/AppDataContext";
import User from "./User";
import SearchBar from "./SearchBar";
import UserForm from "./UserForm";

const Users = () => {
  const { users, loading, error, userNotFound, addingUser } =
    useContext(AppDataContext);

  if (loading) return <p>Loading data from backend...</p>;
  if (error) return <p>Error connecting to server: {error}</p>;

  return (
    <div className="w-full">
      <SearchBar />

      {users.length > 1 && !addingUser && !userNotFound && (
        <div className="md:grid-cols-2 grid lg:grid-cols-3 gap-5">
          {users.map((user) => {
            return <User user={user} key={user.userId} />;
          })}
        </div>
      )}

      {users.length === 1 && !addingUser && !userNotFound && (
        <div>
          {users.map((user) => {
            return (
              <User
                user={user}
                key={user.user.userId}
                className={"max-w-100"}
              />
            );
          })}
        </div>
      )}

      {userNotFound && <p className="text-center text-2xl">User not found</p>}

      {addingUser && !userNotFound && <UserForm />}
    </div>
  );
};

export default Users;
