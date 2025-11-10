export default function HomeCard({ title, summary }) {
  return (
    <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
      <h4 className="text-xl font-medium">{title}</h4>
      <p className="mt-2 text-gray-500">{summary}</p>
    </div>
  );
}
