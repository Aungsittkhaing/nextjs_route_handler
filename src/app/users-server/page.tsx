type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
};
export default async function UserServer() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 4000));
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users: User[] = await response.json();
    return (
      <div>
        <h1>User Server</h1>
        <ul className="space-y-4 p-4">
          {users.map((user) => {
            return (
              <div className="p-4 bg-white text-gray-500 shadow" key={user.id}>
                <li>
                  <h2>User Name = {user.name}</h2>
                  <p> Email = {user.email}</p>
                  <p>Phone = {user.phone}</p>
                </li>
              </div>
            );
          })}
        </ul>
      </div>
    );
  } catch (err) {
    throw new Error("Something went wrong" + err);
  }
}
