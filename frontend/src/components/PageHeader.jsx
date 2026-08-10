const PageHeader = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="bg-primary text-white section-pad">
      <div className="container-x text-center">
        {eyebrow && <span className="eyebrow text-accent">{eyebrow}</span>}
        <h1 className="text-3xl md:text-5xl font-extrabold mt-3">{title}</h1>
        {subtitle && <p className="text-white/70 mt-4 max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageHeader;
