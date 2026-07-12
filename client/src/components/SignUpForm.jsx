import { Field, Form, Formik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUpForm = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleUserSignup = async (values) => {
    try {
      const response = await fetch("http://localhost:8001/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Invalid Email or Password!");
      }

      const data = await response.json();

      if (data.success) {
        navigate("/login");
      }
    } catch (error) {
      console.log(error.message);
      setError(error.message);
    }
  };

  return (
    <div className="max-w-100 mx-auto">
      <h1 className="text-5xl mb-10 text-center">Signup</h1>
      <Formik
        initialValues={{
          user_name: "",
          email: "",
          password: "",
        }}
        onSubmit={(values) => {
          console.log(values);
          handleUserSignup(values);
        }}
      >
        <Form className="flex flex-col gap-5">
          <div className="flex justify-between">
            <label htmlFor="user_name">User Name</label>
            <Field
              type="text"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="user_name"
              required
            />
          </div>
          <div className="flex justify-between">
            <label htmlFor="email">Enter Email</label>
            <Field
              type="email"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="email"
              required
            />
          </div>
          <div className="flex justify-between">
            <label htmlFor="name">Enter Password</label>
            <Field
              type="password"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="password"
              required
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="border px-5 py-1 rounded-lg">
              Sign Up
            </button>
          </div>
        </Form>
      </Formik>

      {error ? (
        <div className="flex justify-end mt-10">
          <p className="text-red-500">{error}</p>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default SignUpForm;
