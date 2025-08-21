import React, { useEffect, useState } from "react";
import axios from "axios";
 
export default function UserApp() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "" });
 
  // GET request - Fetch users
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);
 
  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 
  // POST request - Add new user
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("https://jsonplaceholder.typicode.com/users", formData)
      .then((res) => {
        console.log("User created:", res.data);
        setUsers([...users, res.data]); // update list with new user
        setFormData({ name: "", email: "" }); // reset form
      })
      .catch((err) => console.error("Error creating user:", err));
  };
 
  if (loading) return <p>Loading users...</p>;
 
  return (
    <div className="p-6 max-w-md mx-auto space-y-6">
      <h2 className="text-xl font-bold">Users (Axios Example)</h2>
     
      {/* Users List */}
      <ul className="list-disc ml-5">
        {users.map((u) => (
          <li key={u.id}>{u.name} - {u.email}</li>
        ))}
      </ul>
 
      {/* Form to Add User */}
      <form onSubmit={handleSubmit} className="space-y-3 border p-4 rounded">
        <h3 className="font-semibold">Add New User</h3>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <br />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add User
        </button>
      </form>
    </div>
  );
}