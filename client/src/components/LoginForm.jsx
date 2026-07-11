import { Field, Form, Formik } from "formik";

const LoginForm = () => {
  return (
    <div className="max-w-100 mx-auto">
      <h1 className="text-5xl mb-10 text-center">Login</h1>
      <Formik
        initialValues={{
          user_name: "",
          email: "",
          password: "",
        }}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        <Form className="flex flex-col gap-5">
          <div className="flex justify-between">
            <label htmlFor="user_name">User Name</label>
            <Field
              type="text"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="user_name"
            />
          </div>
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
    </div>
  );
};

export default LoginForm;
