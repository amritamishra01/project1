const categories = ["All", "Electronics", "Books", "Clothing"];

export default function CategoryFilter({ selected, setSelected }) {
  return (
    <div className="flex gap-3 mb-4">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelected(cat)}
          className={`px-4 py-1 rounded-full text-sm font-medium transition
            ${selected === cat 
              ? "bg-blue-600 text-white" 
              : "bg-gray-200 hover:bg-gray-300"
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
