import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FiFilter,
  FiX,
  FiSearch,
} from "react-icons/fi";

import PageHeader from "../components/PageHeader.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import {
  productAPI,
  categoryAPI,
} from "../api/services.js";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
  });

  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "";
  const page = Number(searchParams.get("page") || 1);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);

    if (value) next.set(key, value);
    else next.delete(key);

    next.set("page", "1");

    setSearchParams(next);
  };

  const loadProducts = useCallback(async () => {
    setLoading(true);

    try {
      const res = await productAPI.getAll({
        keyword,
        category,
        page,
        limit: 12,
      });

      setProducts(res.data.data);

      setPagination({
        page: res.data.page,
        pages: res.data.pages,
        total: res.data.total,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [keyword, category, page]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    categoryAPI
      .getAll()
      .then((res) => setCategories(res.data.data))
      .catch(() => {});
  }, []);

  return (
    <div>

      <PageHeader
        eyebrow="VoltCart Store"
        title="Discover The Latest Electronics"
        subtitle="Explore smartphones, laptops, gaming accessories, smart TVs, smartwatches, headphones, home appliances, and much more from the world's leading brands."
      />

      <section className="section-pad">

        <div className="container-x">

          {/* Search */}

          <div className="flex flex-col lg:flex-row items-center justify-between gap-5 mb-10">

            <div className="relative w-full lg:w-[420px]">

              <FiSearch
                className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/40"
                size={18}
              />

              <input
                type="text"
                defaultValue={keyword}
                placeholder="Search smartphones, laptops, headphones..."
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  updateParam("keyword", e.target.value)
                }
                className="input pl-12"
              />

            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-ghost sm:hidden"
            >
              <FiFilter />
              Filters
            </button>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Sidebar */}

            <aside
              className={`${
                showFilters ? "block" : "hidden"
              } lg:block`}
            >
              <div className="card sticky top-24 p-6">

                <div className="flex items-center justify-between mb-5">

                  <h3 className="text-lg font-bold text-primary">
                    Categories
                  </h3>

                  {category && (
                    <button
                      onClick={() =>
                        updateParam("category", "")
                      }
                      className="text-accent text-sm flex items-center gap-1"
                    >
                      <FiX size={14} />
                      Clear
                    </button>
                  )}

                </div>

                <ul className="space-y-3">

                  <li>

                    <button
                      onClick={() =>
                        updateParam("category", "")
                      }
                      className={`w-full text-left transition ${
                        !category
                          ? "text-accent font-semibold"
                          : "text-primary/70 hover:text-accent"
                      }`}
                    >
                      All Electronics
                    </button>

                  </li>

                  {categories.map((cat) => (
                    <li key={cat._id}>

                      <button
                        onClick={() =>
                          updateParam("category", cat._id)
                        }
                        className={`w-full text-left transition ${
                          category === cat._id
                            ? "text-accent font-semibold"
                            : "text-primary/70 hover:text-accent"
                        }`}
                      >
                        {cat.name}
                      </button>

                    </li>
                  ))}

                </ul>

              </div>

            </aside>
                        {/* ================= Products ================= */}

            <div className="lg:col-span-3">

              {loading ? (
                <Loader />
              ) : products.length === 0 ? (

                <div className="flex flex-col items-center justify-center py-24 text-center">

                  <h2 className="text-3xl font-bold text-primary">
                    No Products Found
                  </h2>

                  <p className="mt-3 text-primary/60 max-w-md">
                    We couldn't find any electronics matching your search.
                    Try searching with different keywords or browse all
                    available categories.
                  </p>

                  <button
                    onClick={() => {
                      setSearchParams({});
                    }}
                    className="btn-primary mt-8"
                  >
                    Browse All Products
                  </button>

                </div>

              ) : (

                <>
                  {/* Results */}

                  <div className="flex items-center justify-between mb-6">

                    <p className="text-primary/70">
                      Showing
                      <span className="font-semibold text-primary mx-1">
                        {products.length}
                      </span>
                      of
                      <span className="font-semibold text-primary mx-1">
                        {pagination.total}
                      </span>
                      Products
                    </p>

                  </div>

                  {/* Product Grid */}

                  <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6">

                    {products.map((product) => (
                      <ProductCard
                        key={product._id}
                        product={product}
                      />
                    ))}

                  </div>

                  {/* Pagination */}

                  {pagination.pages > 1 && (

                    <div className="flex justify-center flex-wrap gap-3 mt-14">

                      {Array.from(
                        { length: pagination.pages },
                        (_, i) => i + 1
                      ).map((p) => (

                        <button
                          key={p}
                          onClick={() => {
                            const next =
                              new URLSearchParams(searchParams);

                            next.set("page", p);

                            setSearchParams(next);

                            window.scrollTo({
                              top: 0,
                              behavior: "smooth",
                            });
                          }}
                          className={`h-11 w-11 rounded-full transition-all duration-300 font-semibold ${
                            p === pagination.page
                              ? "bg-accent text-primary shadow-lg"
                              : "bg-white border border-primary/10 text-primary hover:border-accent hover:text-accent"
                          }`}
                        >
                          {p}
                        </button>

                      ))}

                    </div>

                  )}

                </>

              )}

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Shop;