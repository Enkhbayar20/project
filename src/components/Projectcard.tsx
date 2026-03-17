export default function ProjectCard({title,desc}) {
  return (
    <div className="border p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-gray-500">{desc}</p>
    </div>
  );
}