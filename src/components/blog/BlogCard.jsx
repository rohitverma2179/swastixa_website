export default function BlogCard({ title, excerpt }) {
  return (
    <article className="p-6 border rounded-lg hover:shadow-md transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-600 mt-2">{excerpt}</p>
    </article>
  );
}
