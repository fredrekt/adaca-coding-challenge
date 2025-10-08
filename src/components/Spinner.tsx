const Spinner = () => {
  return (
    <div
      className="
        animate-spin
        rounded-full
        h-8
        w-8
        border-4
        border-solid
        border-black
        border-t-transparent
      "
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Spinner;
