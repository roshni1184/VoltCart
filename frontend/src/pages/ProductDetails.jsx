import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiShoppingCart, FiCheck, FiMinus, FiPlus } from "react-icons/fi";
import Loader from "../components/Loader.jsx";
import { productAPI } from "../api/services.js";
import { useCart } from "../context/CartContext.jsx";

const PLACEHOLDER = "https://placehold.co/600x600/f4f6f9/425981?text=VoltCart";

const ProductDetails = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    productAPI
      .getOne(slug)
      .then((res) => {
        setProduct(res.data.data);
        setQuantity(res.data.data.minOrderQty || 1);
        setActiveImage(0);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Loader full />;
  if (!product) return <p className="text-center py-20 text-primary/50">Product not found.</p>;

  const images = product.images?.length ? product.images : [{ url: PLACEHOLDER }];
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;

  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="text-sm text-primary/50 mb-8">
          <Link to="/shop" className="hover:text-accent">Shop</Link> / {product.category?.name} / {product.name}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-primary-50 mb-4">
              <img src={images[activeImage].url} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-20 rounded-lg overflow-hidden border-2 ${
                      i === activeImage ? "border-accent" : "border-transparent"
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-accent text-sm font-semibold uppercase tracking-wide">{product.category?.name}</p>
            <h1 className="text-3xl font-extrabold text-primary mt-2">{product.name}</h1>
            <p className="text-primary/60 mt-4">{product.description}</p>

            <div className="flex items-center gap-3 mt-6">
              {hasDiscount ? (
                <>
                  <span className="text-3xl font-extrabold text-primary">₹{product.discountPrice}</span>
                  <span className="text-lg text-primary/40 line-through">₹{product.price}</span>
                </>
              ) : (
                <span className="text-3xl font-extrabold text-primary">₹{product.price}</span>
              )}
            </div>
            <p className="text-sm text-primary/50 mt-1">Minimum Order Quantity: {product.minOrderQty}</p>

            {product.features?.length > 0 && (
              <ul className="mt-6 space-y-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-primary/70">
                    <FiCheck className="text-accent" /> {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center border border-primary/15 rounded-full">
                <button
                  onClick={() => setQuantity((q) => Math.max(product.minOrderQty || 1, q - 1))}
                  className="h-11 w-11 flex items-center justify-center text-primary/70 hover:text-accent"
                >
                  <FiMinus size={14} />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-11 w-11 flex items-center justify-center text-primary/70 hover:text-accent"
                >
                  <FiPlus size={14} />
                </button>
              </div>
              <button onClick={() => addToCart(product, quantity)} className="btn-primary flex-1">
                <FiShoppingCart /> Add to Cart
              </button>
            </div>

            {product.stock <= 0 && (
              <p className="text-red-500 text-sm mt-4 font-medium">Currently out of stock</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
