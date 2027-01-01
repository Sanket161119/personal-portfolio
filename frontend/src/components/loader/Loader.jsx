/* eslint-disable react/prop-types */
import "./Loader.css";

const Loader = ({ isLoading, label = "Loading" }) => {
  if (!isLoading) return null;

  return (
    <div className="flex min-h-40 w-full flex-1 items-center justify-center" role="status">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="portfolio-loader">
        {Array.from({ length: 5 }, (_, index) => (
          <span className="portfolio-loader__circle" key={index} />
        ))}
      </div>
    </div>
  );
};

export default Loader;
