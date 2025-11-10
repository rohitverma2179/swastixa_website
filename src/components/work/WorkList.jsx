import WorkCard from "./WorkCard";

export default function WorkList() {
  const projects = [
    { id: 1, title: "UI Revamp", description: "Redesigned entire interface." },
    { id: 2, title: "E-commerce Build", description: "Built full eCommerce platform." },
  ];

  return (
    <div className="container py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map(p => <WorkCard key={p.id} {...p} />)}
    </div>
  );
}
