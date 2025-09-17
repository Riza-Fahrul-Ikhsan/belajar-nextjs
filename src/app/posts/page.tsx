import Image from "next/image";
import Link from "next/link";
import { getAllPost } from "../../lib/api";
import  PostList from "../../components/PostsList"

export default async function Page() {
  const posts = await getAllPost();
  return (

    <>
    <div className="main-heading">
      <h1>Daftar Tulisan</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita cumque
        at praesentium nostrum dolores laboriosam aspernatur dicta vero?
      </p>
    </div>
      <PostList posts={posts  }/>
    </>
    
  );
}
