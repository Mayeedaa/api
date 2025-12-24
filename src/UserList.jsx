import { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setListOfUser(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="grid gap-4">
      {listOfUser.map((user) => (
        <div
          key={user.id}
          className="bg-white p-4 rounded shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-bold">{user.name}</h2>
          <p className="text-pink-600">{user.email}</p>
          <p className="text-sm text-pink-500">{user.address.city}</p>
        </div>
      ))}
    </div>
  );
};

export default UserList;
