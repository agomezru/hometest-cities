import { useNavigate } from "react-router-dom";
import { useCitySearch } from "../hooks/useCitySearch";

export const CitySearch = () => {
  const navigate = useNavigate();
  const {
    query,
    cities,
    loading,
    error,
    selectedIndex,
    setSelectedIndex,
    handleInputChange,
    handleKeyDown,
    minChars,
  } = useCitySearch();

  const handleCitySelect = (city: { id: string | number; name: string }) => {
    navigate(`/cities/${city.id}/recommendations`);
  };

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={`Search for a city... (${minChars}+ chars)`}
          className="input input-bordered w-full pr-12 text-lg text-gray-900"
          aria-autocomplete="list"
          aria-controls="city-suggestions"
          aria-expanded={cities.length > 0}
        />
        {loading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <span className="loading loading-spinner loading-sm"></span>
          </div>
        )}
      </div>

      {error && <div className="mt-2 text-error">{error}</div>}

      {cities.length > 0 && (
        <ul
          id="city-suggestions"
          className="menu bg-base-200 rounded-box mt-2 shadow-lg w-full"
          role="listbox"
        >
          {cities.map((city, index) => (
            <li
              key={city.id}
              role="option"
              aria-selected={index === selectedIndex}
              className={`${index === selectedIndex ? "bg-base-300" : ""}`}
            >
              <button
                type="button"
                onMouseEnter={() => setSelectedIndex(index)}
                onFocus={() => setSelectedIndex(index)}
                onClick={() => handleCitySelect(city)}
                className="flex justify-between items-center w-full text-left text-gray-900"
              >
                <div>
                  <div className="font-semibold">{city.name}</div>
                  <div className="text-sm opacity-70">{city.country}</div>
                </div>
                {index === selectedIndex && (
                  <span className="text-xs opacity-70">
                    Press Enter to select
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
