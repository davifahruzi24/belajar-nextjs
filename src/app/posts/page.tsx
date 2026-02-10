import Image from "next/image";
import Link from "next/link";
import { getAllPost } from "@/lib/api";
import Postlist from "@/components/Postlist";

export default async function Page() {
  const posts = await getAllPost();
  return (
    <>
      <div className="main-heading">
        <h2>Daftar Tulisan</h2>
        <p className="subtitle">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora amet
          omnis excepturi! A quas aut incidunt non autem officiis maxime!
        </p>
      </div>

      <Postlist posts={posts}></Postlist>
    </>
  );
}
