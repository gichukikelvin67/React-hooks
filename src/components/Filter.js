function Filter({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter
}) {
  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Search by title"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <input
        type="number"
        placeholder="Minimum Rating"
        min="1"
        max="5"
        value={ratingFilter}
        onChange={(e) => setRatingFilter(e.target.value)}
      />
    </div>
  );
}

export default Filter;