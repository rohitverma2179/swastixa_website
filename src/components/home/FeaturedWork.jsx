import HomeCard from "./HomeCard";

export default function FeaturedWork() {
  const works = [
    { id: 1, title: "Project Alpha", summary: "High-quality design." },
    { id: 2, title: "Project Beta", summary: "Creative branding." },
  ];

  return (
    <section className="container py-12">
      <h3 className="text-2xl font-semibold mb-6">Featured Work</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {works.map(item => <HomeCard key={item.id} {...item} />)}
      </div>
    </section>
  );
}
