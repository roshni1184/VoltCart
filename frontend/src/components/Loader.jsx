const Loader = ({ full = false }) => {
  return (
    <div className={full ? "min-h-[60vh] flex items-center justify-center" : "flex items-center justify-center py-10"}>
      <div className="h-10 w-10 rounded-full border-4 border-primary-100 border-t-accent animate-spin" />
    </div>
  );
};

export default Loader;
