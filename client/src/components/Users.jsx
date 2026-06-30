import { useContext } from "react";
import User from "./User";
import SearchBar from "./SearchBar";
import { AppDataContext } from "../context/AppDataContext";
import { Field, Form, Formik } from "formik";

const Users = () => {
  const {
    users,
    loading,
    error,
    userNotFound,
    addingUser,
    fetchUserData,
    setAddingUser,
  } = useContext(AppDataContext);

  if (loading) return <p>Loading data from backend...</p>;
  if (error) return <p>Error connecting to server: {error}</p>;

  const addUser = async (values) => {
    try {
      const response = await fetch("http://localhost:8001/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Success:", data);
      fetchUserData();
    } catch (err) {
      console.log(err.message);
    } finally {
      setAddingUser(false);
    }
  };

  return (
    <div className="w-full">
      <SearchBar />

      {users.length > 1 && !addingUser && !userNotFound && (
        <div className="md:grid-cols-2 grid lg:grid-cols-3 gap-5">
          {users.map((user) => {
            return <User user={user} key={user.id} />;
          })}
        </div>
      )}

      {users.length === 1 && !addingUser && !userNotFound && (
        <div>
          {users.map((user) => {
            return <User user={user} key={user.id} className={"max-w-100"} />;
          })}
        </div>
      )}

      {userNotFound && <p className="text-center text-2xl">User not found</p>}

      {addingUser && !userNotFound && (
        <div>
          <Formik
            initialValues={{
              first_name: "",
              last_name: "",
              email: "",
              job_title: "",
              gender: "",
            }}
            onSubmit={(values) => {
              console.log(values);
              addUser(values);
            }}
          >
            <Form>
              <div>
                <label htmlFor="first_name">Enter First Name</label>
                <Field type="text" className="border" name="first_name" />
              </div>
              <div>
                <label htmlFor="last_name">Enter Last Name</label>
                <Field type="text" className="border" name="last_name" />
              </div>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-1">
                  <label htmlFor="male">Male: </label>
                  <Field type="radio" id="male" name="gender" value="Male" />
                </div>
                <div className="flex items-center gap-1">
                  <label htmlFor="female">Female: </label>
                  <Field
                    type="radio"
                    id="female"
                    name="gender"
                    value="Female"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <Field type="email" className="border" name="email" />
              </div>
              <div>
                <label htmlFor="job_title">Job Title</label>
                <Field type="text" className="border" name="job_title" />
              </div>
              <button
                className="px-5 py-3 text-lg border rounded-xl
            "
                type="submit"
              >
                Submit
              </button>
            </Form>
          </Formik>
        </div>
      )}
    </div>
  );
};

export default Users;
