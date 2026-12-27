import { useState } from "react";

const empty = { search: "", city: "", category: "", maxPrice: "" };

function Filters({ onSearch }) {
  const [values, setValues] = useState(empty);

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  return (
    <form
      className="filters"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(values);
      }}
    >
      <input
        name="search"
        placeholder="Search..."
        value={values.search}
        onChange={handleChange}
      />
      <input
        name="city"
        placeholder="City"
        value={values.city}
        onChange={handleChange}
      />
      <select name="category" value={values.category} onChange={handleChange}>
        <option value="">All categories</option>
        {["sofa", "bed", "table", "chair", "wardrobe", "storage", "other"].map(
          (c) => (
            <option key={c}>{c}</option>
          ),
        )}
      </select>
      <input
        name="maxPrice"
        type="number"
        min="0"
        placeholder="Max price"
        value={values.maxPrice}
        onChange={handleChange}
      />
      <button type="submit">Search</button>
      <button
        type="button"
        onClick={() => {
          setValues(empty);
          onSearch({});
        }}
      >
        Clear
      </button>
    </form>
  );
}

export default Filters;
