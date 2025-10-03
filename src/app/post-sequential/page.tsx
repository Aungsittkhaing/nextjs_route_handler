import { Suspense } from "react";
import Author from "./author";

type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};
export default async function PostSequential() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await response.json();
  const filterPosts = posts.filter((post) => post.id % 10 === 0);
  return (
    <div className="">
      <h1 className="text-2xl text-blue-500 mb-8 font-extrabold">Blog Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filterPosts.map((post) => {
          return (
            <div className="p-4 bg-white text-gray-500 shadow" key={post.id}>
              <h2 className="text-xl text-gray-600 leading-tight font-bold mb-3">
                Post Title = {post.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Post Body = {post.body}
              </p>
              <Suspense
                fallback={
                  <h3 className="text-sm text-gray-500">
                    Author is Loading...
                  </h3>
                }
              >
                <Author userId={post.userId} />
              </Suspense>
            </div>
          );
        })}
      </div>
    </div>
  );
}
