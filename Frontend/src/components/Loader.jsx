function Loader() {
  return (
    <div className="text-center my-4">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2">Generating PPT...</p>
    </div>
  );
}

export default Loader;
