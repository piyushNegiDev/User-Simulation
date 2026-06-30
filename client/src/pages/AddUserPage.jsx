import SearchBar from "../components/SearchBar";

const AddUserPage = () => {
  return (
    <div>
      <SearchBar />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log("working");
        }}
      >
        <button type="submit">test</button>
      </form>
    </div>
  );
};

export default AddUserPage;
