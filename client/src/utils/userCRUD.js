export const addUser = async ({ values, fetchUserData, setAddingUser }) => {
  try {
    const response = await fetch("http://localhost:8001/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      console.log(await response.json());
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
