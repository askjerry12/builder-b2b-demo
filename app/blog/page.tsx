import { builder } from "@builder.io/sdk";
builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

export default async function BlogIndex() {
  const posts = await builder.getAll("blog-article", {
    fields: "data.slug,data.title,data.excerpt,data.author,data.date,data.image",
    limit: 20,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>
      {posts.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">No blog posts yet.</p>
          <p className="text-sm mt-2">Create a &quot;blog-article&quot; Section model in Builder with a &quot;slug&quot; custom field to get started.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: any) => (
            <a key={post.id} href={`/blog/${post.data?.slug}`} className="group block border rounded-xl overflow-hidden hover:shadow-lg transition">
              {post.data?.image && <img src={post.data.image} alt="" className="w-full h-48 object-cover" />}
              <div className="p-6">
                <h2 className="text-xl font-semibold group-hover:text-indigo-600 transition">{post.data?.title || "Untitled"}</h2>
                {post.data?.excerpt && <p className="mt-2 text-gray-600 text-sm line-clamp-2">{post.data.excerpt}</p>}
                <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                  {post.data?.author && <span>{post.data.author}</span>}
                  {post.data?.date && <span>· {new Date(post.data.date).toLocaleDateString()}</span>}
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
