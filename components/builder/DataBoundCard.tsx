"use client";

interface DataBoundCardProps {
  title: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  linkText: string;
  category: string;
}

export default function DataBoundCard({ title, description, imageUrl, linkUrl, linkText, category }: DataBoundCardProps) {
  return (
    <div className="border rounded-xl overflow-hidden hover:shadow-lg transition">
      {imageUrl && <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />}
      <div className="p-6">
        {category && <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">{category}</span>}
        <h3 className="mt-2 text-lg font-semibold">{title}</h3>
        {description && <p className="mt-2 text-sm text-gray-600">{description}</p>}
        {linkUrl && (
          <a href={linkUrl} className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800">
            {linkText || "Learn more"} →
          </a>
        )}
      </div>
    </div>
  );
}
