import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";

const PLACEHOLDER = "https://placehold.co/500x500/f4f6f9/425981?text=VoltCart";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const image = product.images?.[0]?.url || PLACEHOLDER;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;

  return (
    <div className="group bg-white rounded-2xl border border-primary/10 overflow-hidden shadow-card hover:shadow-cardHover transition-all duration-300">
      <Link to={`/product/${product.slug}`} className="block relative aspect-square overflow-hidden bg-primary-50">
        <img
          src={image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full">
            SALE
          </span>
        )}
      </Link>
      <div className="p-5">
        <p className="text-xs text-accent font-semibold uppercase tracking-wide">
          {product.category?.name || "VoltCart"}
        </p>
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-semibold text-primary mt-1 line-clamp-1 hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-primary/60 mt-1 line-clamp-2">{product.shortDescription}</p>

        <div className="flex items-center justify-between mt-4">
          <div>
            {hasDiscount ? (
              <div className="flex items-center gap-2">
                <span className="font-bold text-primary">₹{product.discountPrice}</span>
                <span className="text-xs text-primary/40 line-through">₹{product.price}</span>
              </div>
            ) : (
              <span className="font-bold text-primary">₹{product.price}</span>
            )}
            <p className="text-[11px] text-primary/50">MOQ: {product.minOrderQty}</p>
          </div>
          {/* <button
            onClick={() => addToCart(product)}
            className="h-10 w-10 rounded-full bg-primary-50 text-primary hover:bg-accent hover:text-white transition-colors flex items-center justify-center"
            title="Add to cart"
          >
            <FiShoppingCart size={16} />
          </button> */}
          <button
  onClick={() => {
    console.log("Product:", product);
    console.log("Token:", localStorage.getItem("VoltCart_token"));
    addToCart(product);
  }}
  className="h-10 w-10 rounded-full bg-primary-50 text-primary hover:bg-accent hover:text-white transition-colors flex items-center justify-center"
>
  <FiShoppingCart size={16} />
</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
