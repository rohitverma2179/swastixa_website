export default function WorkCard({ title, description }) {
  return (
    <div className="p-6 border rounded-md shadow-sm hover:shadow-lg transition">
      <h3 className="font-semibold text-xl">{title}</h3>
      <p className="text-gray-500 mt-2">{description}</p>
    </div>
  );
}
