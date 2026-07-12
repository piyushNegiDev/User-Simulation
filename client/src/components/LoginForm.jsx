import { Field, Form, Formik } from "formik";
import { useState } from "react";

const LoginForm = () => {
  const [error, setError] = useState("");

  const handleUserLogin = async (values) => {
    try {
      const response = await fetch("http://localhost:8001/api/auth/login", {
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
      console.log(data);
    } catch (error) {
      console.log(error.message);
      setError(error.message);
    }
  };

  return (
    <div className="max-w-100 mx-auto">
      <h1 className="text-5xl mb-10 text-center">Login</h1>
      <Formik
        initialValues={{
          email: "",
          password: "",
        }}
        onSubmit={(values) => {
          console.log(values);
          handleUserLogin(values);
        }}
      >
        <Form className="flex flex-col gap-5">
          <div className="flex justify-between">
            <label htmlFor="email">Enter Email</label>
            <Field
              type="email"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="email"
            />
          </div>
          <div className="flex justify-between">
            <label htmlFor="name">Enter Password</label>
            <Field
              type="password"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="password"
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="border px-5 py-1 rounded-lg">
              Login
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

export default LoginForm;
