import { builder } from "@builder.io/sdk";
builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

export default async function ResourcesPage() {
  const resources = await builder.getAll("resource", {
    fields: "data.title,data.description,data.category,data.url,data.icon",
    limit: 50,
  }).catch(() => []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Resources</h1>
      <p className="text-gray-600 mb-12">Explore our documentation, guides, and tools.</p>

      {resources.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">No resources yet.</p>
          <p className="text-sm mt-2">Create a &quot;resource&quot; Data model in Builder with fields: title, description, category, url, icon.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((r: any) => (
            <a key={r.id} href={r.data?.url || "#"} className="block p-6 border rounded-xl hover:shadow-lg transition">
              {r.data?.icon && <span className="text-3xl mb-3 block">{r.data.icon}</span>}
              <h3 className="font-semibold text-lg">{r.data?.title}</h3>
              {r.data?.description && <p className="mt-2 text-sm text-gray-600">{r.data.description}</p>}
              {r.data?.category && <span className="mt-3 inline-block text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">{r.data.category}</span>}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
