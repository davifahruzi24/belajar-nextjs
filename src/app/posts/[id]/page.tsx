import { getDetailsPost } from "@/lib/api";

interface PageProps {
  params: {
    id: number;
  };
}

async function page({ params }: PageProps) {
  const { id } = await params;
  const post = await getDetailsPost(id);
  console.log(post);
  return (
    <div className="post-detail">
      <h2>{post.title}</h2>
      <div className="content">{post.body}</div>
    </div>
  );
}

export default page;
