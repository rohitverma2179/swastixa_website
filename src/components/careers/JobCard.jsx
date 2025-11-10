export default function JobCard({ title, location }) {
  return (
    <div className="p-6 border rounded-md">
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="text-gray-500">{location}</p>
    </div>
  );
}
