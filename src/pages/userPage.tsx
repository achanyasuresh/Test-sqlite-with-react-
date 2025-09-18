import { useEffect, useState } from "react";
import { getUsers, addUser, deleteUser } from "../services/userService";
import type { User } from "../types";

export default function UserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async () => {
    if (!name || !email) return;
    const newUser = await addUser(name, email);
    setUsers([...users, newUser]);
    setName("");
    setEmail("");
  };

  return (
    <div>
      <h2>Users</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={handleAddUser}>Add User</button>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} ({u.email})
            <button onClick={() => deleteUser(u.id).then(() => fetchUsers())}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
