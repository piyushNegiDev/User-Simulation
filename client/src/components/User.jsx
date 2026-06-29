const User = ({ user, className }) => {
  return (
    <div className={`border border-white rounded-xl p-2 ${className}`}>
      <p>
        Name : {user.first_name} {user.last_name}
      </p>
      <p>Email : {user.email}</p>
      <p>Gender : {user.gender}</p>
      <p>Title : {user.job_title}</p>
    </div>
  );
};

export default User;
