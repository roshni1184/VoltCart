import {
  FiSmartphone,
  FiUsers,
  FiAward,
  FiTrendingUp,
} from "react-icons/fi";
import PageHeader from "../components/PageHeader.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const stats = [
  {
    icon: FiUsers,
    value: "25K+",
    label: "Happy Customers",
  },
  {
    icon: FiAward,
    value: "100+",
    label: "Top Brands",
  },
  {
    icon: FiSmartphone,
    value: "10K+",
    label: "Electronics Products",
  },
  {
    icon: FiTrendingUp,
    value: "99%",
    label: "Customer Satisfaction",
  },
];

const About = () => {
  return (
    <div>
      <PageHeader
        eyebrow="About VoltCart"
        title="Your Trusted Destination for Modern Electronics"
        subtitle="VoltCart brings you the latest smartphones, laptops, gaming accessories, home appliances, and smart gadgets from the world's leading brands—all at competitive prices with reliable service."
      />

      {/* ================= About Company ================= */}

      <section className="section-pad">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>

            <SectionHeading
              eyebrow="Who We Are"
              title="Making Technology Accessible for Everyone"
              center={false}
            />

            <p className="text-primary/60 mt-6 leading-8">
              VoltCart is a modern electronics shopping platform created to
              make buying technology simple, secure, and affordable.
              Whether you're looking for the latest smartphone, powerful laptop,
              premium headphones, gaming accessories, smart watches, or home
              appliances, we offer genuine products from trusted global brands.
            </p>

            <p className="text-primary/60 mt-5 leading-8">
              Our mission is to provide customers with authentic electronics,
              competitive pricing, secure payments, fast delivery, and excellent
              customer support. Every product available on VoltCart is carefully
              selected to ensure the highest quality and complete customer
              satisfaction.
            </p>

          </div>

          {/* Right */}
          <div className="grid grid-cols-2 gap-6">

            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="bg-primary-50 rounded-2xl p-8 text-center hover:shadow-card transition"
              >
                <Icon
                  className="text-accent mx-auto mb-4"
                  size={32}
                />

                <h3 className="text-3xl font-extrabold text-primary">
                  {value}
                </h3>

                <p className="text-primary/60 mt-2">
                  {label}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>
            {/* ================= Mission & Vision ================= */}

      <section className="section-pad bg-primary-50">
        <div className="container-x">

          <SectionHeading
            eyebrow="Our Mission"
            title="Why Millions Trust VoltCart"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">

            {[
              {
                title: "100% Genuine Products",
                desc: "Every product sold on VoltCart is sourced directly from trusted brands and authorized distributors, ensuring authenticity and official warranty."
              },
              {
                title: "Best Value Pricing",
                desc: "We work with leading brands to provide competitive prices, exciting discounts, and exclusive online deals throughout the year."
              },
              {
                title: "Fast & Secure Delivery",
                desc: "With our trusted logistics partners, we deliver your orders safely and quickly across India."
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 border border-primary/10 hover:shadow-card transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-primary mb-4">
                  {item.title}
                </h3>

                <p className="text-primary/60 leading-7">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= Why Choose Us ================= */}

      <section className="section-pad">

        <div className="container-x">

          <SectionHeading
            eyebrow="Why Choose VoltCart"
            title="Experience Shopping Like Never Before"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">

            <div className="bg-white rounded-2xl border border-primary/10 p-8 hover:shadow-card transition">
              <h3 className="text-xl font-bold text-primary mb-4">
                Trusted Global Brands
              </h3>

              <p className="text-primary/60 leading-7">
                Explore products from Apple, Samsung, Dell, HP, Lenovo,
                Sony, LG, ASUS, JBL, Boat and many other globally trusted
                technology brands.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-primary/10 p-8 hover:shadow-card transition">
              <h3 className="text-xl font-bold text-primary mb-4">
                Safe & Secure Shopping
              </h3>

              <p className="text-primary/60 leading-7">
                Shop confidently with secure payment gateways,
                encrypted transactions, easy returns, and reliable customer
                support whenever you need assistance.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-primary/10 p-8 hover:shadow-card transition">
              <h3 className="text-xl font-bold text-primary mb-4">
                Latest Technology
              </h3>

              <p className="text-primary/60 leading-7">
                Stay updated with the newest smartphones, laptops,
                smartwatches, gaming accessories, smart home devices,
                and premium electronics.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-primary/10 p-8 hover:shadow-card transition">
              <h3 className="text-xl font-bold text-primary mb-4">
                Customer First
              </h3>

              <p className="text-primary/60 leading-7">
                Customer satisfaction is at the heart of everything we do.
                Our support team is always ready to help before and after
                your purchase.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="section-pad bg-primary text-white">

        <div className="container-x text-center max-w-4xl">

          <p className="eyebrow text-accent">
            Join Thousands of Happy Customers
          </p>

          <h2 className="text-4xl font-extrabold mt-4">
            Upgrade Your Lifestyle With The Latest Technology
          </h2>

          <p className="text-white/70 mt-6 text-lg leading-8 max-w-3xl mx-auto">
            Whether you're upgrading your smartphone, buying a new laptop,
            building a gaming setup, or looking for smart home devices,
            VoltCart has everything you need—all in one place.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <a
              href="/shop"
              className="btn-primary"
            >
              Shop Now
            </a>

            <a
              href="/contact"
              className="btn-outline"
            >
              Contact Us
            </a>

          </div>

        </div>

      </section>

    </div>
  );
};

export default About;