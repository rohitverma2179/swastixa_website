import BlogCard from "./BlogCard";

export default function BlogList() {
  const posts = [
    { id: 1, title: "UI Trends 2025", excerpt: "Latest trends in UI design..." },
    { id: 2, title: "Scaling React Apps", excerpt: "Best practices for scaling..." },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-10">
      {posts.map(post => <BlogCard key={post.id} {...post} />)}
    </div>
  );
}
