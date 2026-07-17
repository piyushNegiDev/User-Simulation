import { Field, Form, Formik } from "formik";
import { useContext } from "react";
import { AppDataContext } from "../context/AppDataContext";
import { addUser } from "../utils/userCRUD";

const UserForm = () => {
  const { fetchUserData, setAddingUser } = useContext(AppDataContext);
  return (
    <div className="max-w-100 mx-auto">
      <Formik
        initialValues={{
          first_name: "",
          last_name: "",
          email: "",
          job_title: "",
          gender: "",
        }}
        onSubmit={async (values) => {
          console.log(values);
          await addUser({ values, fetchUserData, setAddingUser });
        }}
      >
        <Form className="flex flex-col gap-2">
          <div className="flex flex-col">
            <label htmlFor="first_name" className="">
              Enter First Name
            </label>
            <Field
              type="text"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="first_name"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="last_name">Enter Last Name</label>
            <Field
              type="text"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="last_name"
            />
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1">
              <label htmlFor="male">Male: </label>
              <Field type="radio" id="male" name="gender" value="Male" />
            </div>
            <div className="flex items-center gap-1">
              <label htmlFor="female">Female: </label>
              <Field type="radio" id="female" name="gender" value="Female" />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="email">Email</label>
            <Field
              type="email"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="email"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="job_title">Job Title</label>
            <Field
              type="text"
              className="border rounded-lg py-1 px-2 focus:outline-none"
              name="job_title"
            />
          </div>
          <button
            className="px-5 py-3 text-lg border rounded-xl mr-auto
                "
            type="submit"
          >
            Submit
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default UserForm;
