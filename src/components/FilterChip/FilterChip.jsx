import "./FilterChip.css";

function FilterChip({ checked, onChange, label }) {
  return (
    <div className="filter-chip">
      <input
        type="checkbox"
        id="filterCheckbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <label htmlFor="filterCheckbox">
        <span className="dot"></span>
        {label}
      </label>
    </div>
  );
}

export default FilterChip;
