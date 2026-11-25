const Shimmer = ({ count = 8 }) => (
  <>
    {Array.from({ length: count }, (_, index) => (
      <div className="res-card shimmer-card" key={index} aria-hidden="true">
        <div className="shimmer-block shimmer-image" />
        <div className="shimmer-block shimmer-title" />
        <div className="shimmer-block shimmer-line" />
        <div className="shimmer-block shimmer-line shimmer-line-short" />
        <div className="shimmer-block shimmer-line" />
      </div>
    ))}
  </>
);

export default Shimmer;
