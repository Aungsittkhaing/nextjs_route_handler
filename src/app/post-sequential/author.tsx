type Author = {
  id: number;
  username: string;
  name: string;
};
export default async function Author({ userId }: { userId: number }) {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const userData = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );
  const users: Author = await userData.json();
  return (
    <div className="text-sm text-gray-600">
      <h1 className="text-gray-600 font-bold text-xl">
        Written by: {users.name}
      </h1>
    </div>
  );
}
