const SearchBar = ({ inputValue, setInputValue, fetchUserData, setUsers }) => {
  const searchUser = async (id) => {
    if (!inputValue) {
      fetchUserData();
      return;
    }
    const response = await fetch(`http://localhost:8001/api/users/${id}`);
    const data = await response.json();
    const userArray = [data];
    setUsers(userArray);
  };

  return (
    <div className="flex gap-5 mb-10">
      <input
        className="flex-1 border border-white px-5 py-2 rounded-xl placeholder:text-white focus:outline-none"
        type="number"
        min="1"
        placeholder="Search User By Id"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      />
      <button
        className="border border-white px-5 py-3 rounded-xl text-lg"
        onClick={() => searchUser(Number(inputValue))}
      >
        Search
      </button>

      <button className="border border-white px-5 py-3 rounded-xl text-lg">
        Add User
      </button>
    </div>
  );
};

export default SearchBar;
