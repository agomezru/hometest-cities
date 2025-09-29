import { CitySearch } from "./CitySearch";
import { LastSearches } from "./LastSearches";

export function Hero() {
  const bg =
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=60";
  return (
    <section className="relative h-[72vh] min-h-[520px] flex items-center justify-center">
      <img
        src={bg}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="relative z-10 w-full px-4">
        <div className="mx-auto max-w-5xl text-center text-white space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold opacity-95">
            Are you ready...
          </h2>
          <h1 className="font-hero text-5xl md:text-7xl leading-none">
            to discover the world?
          </h1>
          <div className="mx-auto max-w-2xl mt-4">
            <CitySearch />
          </div>
        </div>
      </div>
    </section>
  );
}
