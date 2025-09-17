import { Post } from "../types/post";

// ambil 5 post terakhir
export async function getLastPost(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const posts: Post[] = await res.json();
  console.log(posts);
  return posts;
}

// ambil semua post
export async function getAllPost(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();
  console.log(posts);
  return posts;
}

// ambil 1 post berdasarkan id
export async function getDetailPost(id: number): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post: Post = await res.json();
  console.log(post);
  return post;
}
