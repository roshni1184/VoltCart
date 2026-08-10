import { Link } from "react-router-dom";

const PLACEHOLDER = "https://placehold.co/400x300/0F172A/ffffff?text=VoltCart";

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/shop?category=${category._id}`}
      className="group relative rounded-2xl overflow-hidden aspect-[4/3] block"
    >
      <img
        src={category.image?.url || PLACEHOLDER}
        alt={category.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 p-5">
        <h3 className="text-white font-bold text-lg">{category.name}</h3>
        <span className="text-accent text-sm font-medium">Shop Now →</span>
      </div>
    </Link>
  );
};

export default CategoryCard;
