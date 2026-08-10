import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiTruck, FiShield, FiHeadphones, FiPackage } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading.jsx";
import ProductCard from "../components/ProductCard.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import Loader from "../components/Loader.jsx";
import { productAPI, categoryAPI } from "../api/services.js";

const perks = [
  { icon: FiTruck, title: "Pan-India Delivery", desc: "Fast, reliable shipping to your doorstep" },
  { icon: FiShield, title: "Quality Assured", desc: "Every product is quality-checked before dispatch" },
  { icon: FiPackage, title: "Bulk Discounts", desc: "Better pricing on large corporate orders" },
  { icon: FiHeadphones, title: "Dedicated Support", desc: "A branding expert is always a call away" },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          productAPI.getAll({ featured: true, limit: 8 }),
          categoryAPI.getAll(),
        ]);
        setFeatured(prodRes.data.data);
        setCategories(catRes.data.data.slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white relative overflow-hidden">
        <div className="container-x py-24 lg:py-32 relative z-10">
          <span className="eyebrow text-accent">
            India's Trusted Electronics Store
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-4 max-w-3xl leading-tight">
            Discover the Latest Tech at the Best Prices
          </h1>

          <p className="text-white/70 mt-6 max-w-xl text-lg">
            Shop smartphones, laptops, smart TVs, gaming accessories, headphones,
            smartwatches, home appliances, and more with genuine products, exciting
            offers, and fast delivery across India.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <Link to="/shop" className="btn-primary">
              Shop Products <FiArrowRight />
            </Link>
            <Link to="/bulk-order" className="btn-outline">
              Request Bulk Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="section-pad">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-8">
          {perks.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center">
              <div className="h-14 w-14 rounded-2xl bg-primary-50 text-accent flex items-center justify-center mx-auto mb-4">
                <Icon size={24} />
              </div>
              <h3 className="font-semibold text-primary">{title}</h3>
              <p className="text-sm text-primary/60 mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="section-pad bg-primary-50">
          <div className="container-x">
            <SectionHeading eyebrow="Browse" title="Shop by Category" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {categories.map((cat) => (
                <CategoryCard key={cat._id} category={cat} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading eyebrow="Best Sellers" title="Featured Products" />
          {loading ? (
            <Loader />
          ) : featured.length === 0 ? (
            <p className="text-center text-primary/50 mt-12">No featured products yet.</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link to="/shop" className="btn-dark">
              View All Products <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white section-pad">
        <div className="container-x text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">Need a Custom Bulk Order?</h2>
          <p className="text-white/70 mt-4 max-w-xl mx-auto">
            Tell us your requirements and our team will get back to you with a tailored quote
            within 24 hours.
          </p>
          <Link to="/bulk-order" className="btn-primary mt-8 inline-flex">
            Request a Quote <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
