import Image from "next/image";
import Link from "next/link";
import { getLastPost } from "@/lib/api";
import Postlist from "@/components/Postlist";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default async function Home() {
  const posts = await getLastPost();
  return (
    <>
      <div className="main-heading">
        <h1>Selamat Datang di NextJS News</h1>
        <p className="subtitle">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora amet
          omnis excepturi! A quas aut incidunt non autem officiis maxime!
        </p>
      </div>
      <Postlist posts={posts}></Postlist>
    </>
  );
}
