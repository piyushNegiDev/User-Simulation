export const addUser = async ({ values, fetchUserData, setAddingUser }) => {
  try {
    const response = await fetch("http://localhost:8001/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
      credentials: "include",
    });

    if (!response.ok) {
      console.log(await response.json());
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Success:", data);
    await fetchUserData();
  } catch (err) {
    console.log(err.message);
  } finally {
    setAddingUser(false);
  }
};

export const searchUser = async ({
  id,
  inputValue,
  fetchUserData,
  setUserNotFound,
  setUsers,
}) => {
  if (!inputValue) {
    await fetchUserData();
    return;
  }
  try {
    const response = await fetch(`http://localhost:8001/api/users/${id}`, {
      credentials: "include",
    });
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

export const deleteUser = async ({ id, setUserNotFound, fetchUserData }) => {
  try {
    const response = await fetch(`http://localhost:8001/api/users/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    setUserNotFound(false);
    await fetchUserData();
    console.log(data);
  } catch (err) {
    console.log(err.message);
    setUserNotFound(true);
  }
};
