import { use } from "react";
import UserCard from "./components/UserCard";

const fetchUsers = async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  return res.json();
};

const usersPromise = fetchUsers();

function UserGallery() {
  const users = use(usersPromise);

  return (
    <div className="gallery">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserGallery;