"use client";
import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
};
export default function UserClient() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let fetchData = async () => {
      try {
        let response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        let result = await response.json();
        setUsers(result);
        setLoading(false);
      } catch (err) {
        throw new Error("Something went wrong" + err);
      }
    };
    fetchData();
  }, []);
  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>{error}</h1>;
  return (
    <div>
      <h1>User Client</h1>
      <ul className="space-y-4 p-4">
        {users.map((user) => {
          return (
            <div className="p-4 bg-white text-gray-500 shadow" key={user.id}>
              <li>
                <h2 className="text-2xl font-bold">UserName = {user.name}</h2>
                <p className="text-lg">Email = {user.email}</p>
                <p className="text-lg">Phone = {user.phone}</p>
              </li>
            </div>
          );
        })}
      </ul>
    </div>
  );
}
