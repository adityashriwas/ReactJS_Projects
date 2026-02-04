import '../index.css'
const User = ({ name, email, role, address }) => {
  return (
    <div className="min-h-24 w-64 bg-gray-600 text-black p-2">
      <h1>{name}</h1>
      <h2>{email}</h2>
      <h3>{role}</h3>
      <p>City: <span>{address.city}</span></p>
      <p>Country: <span>{address.country}</span></p>
    </div>
  );
};

export default User;
