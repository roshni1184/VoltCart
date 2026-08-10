const SectionHeading = ({ eyebrow, title, subtitle, center = true }) => {
  return (
    <div className={center ? "text-center max-w-2xl mx-auto" : ""}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-3xl md:text-4xl font-extrabold text-primary mt-3">{title}</h2>
      {subtitle && <p className="text-primary/60 mt-4">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
