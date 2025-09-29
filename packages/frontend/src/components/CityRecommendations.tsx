import { useNavigate, useParams } from "react-router-dom";
import { useCityRecommendations } from "../hooks/useCityRecommendations";

const countryEmoji: Record<string, string> = {
  Spain: "🇪🇸",
  France: "🇫🇷",
  Italy: "🇮🇹",
  Germany: "🇩🇪",
  Portugal: "🇵🇹",
  USA: "🇺🇸",
  "United States": "🇺🇸",
  UK: "🇬🇧",
  "United Kingdom": "🇬🇧",
  Mexico: "🇲🇽",
  Brazil: "🇧🇷",
};

function Stars({ value }: { value: number }) {
  const rounded = Math.round(value);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={i < rounded ? "text-yellow-400" : "text-gray-300"}
        >
          ★
        </span>
      ))}
      <span className="text-sm text-gray-500 ml-1">{value.toFixed(1)}</span>
    </div>
  );
}

function SectionHeader({
  id,
  icon,
  title,
}: {
  id: string;
  icon: string;
  title: string;
}) {
  return (
    <div
      id={id}
      className="sticky top-[60px] z-10 -mx-4 px-4 py-3 bg-base-100/70 backdrop-blur supports-[backdrop-filter]:bg-base-100/60"
    >
      <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        {title}
      </h2>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="card bg-base-100 shadow-sm hover:shadow-md transition-all">
      <div className="card-body">
        <div className="skeleton h-5 w-2/3 mb-2" />
        <div className="skeleton h-4 w-24 mb-2" />
        <div className="skeleton h-4 w-32" />
      </div>
    </div>
  );
}

export function CityRecommendations() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, isLoading, error } = useCityRecommendations(id);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="alert alert-error max-w-xl">
          <span>{error.message}</span>
          <button
            className="btn btn-sm"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const hero = (() => {
    const name = data?.city.name ?? "Your next trip";
    const cityBg = `https://images.unsplash.com/photo-1505764706515-aa95265c5abc?q=80&w=1600&auto=format&fit=crop`;
    const flag = data ? countryEmoji[data.city.country] ?? "🌍" : "🌍";
    const restaurantsCount = data?.recommendations.restaurants.length ?? 0;
    const barsCount = data?.recommendations.bars.length ?? 0;
    const sightsCount = data?.recommendations.sightseeing.length ?? 0;

    return (
      <section className="relative h-[38vh] min-h-[260px] flex items-end">
        <img
          src={cityBg}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-base-100" />
        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto px-4 pb-6 md:pb-8">
            <button
              onClick={() => navigate("/")}
              className="btn btn-ghost btn-xs text-white/90 mb-3"
            >
              ← Back to Search
            </button>
            <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-sm flex items-center gap-3">
              <span className="text-2xl md:text-4xl">{flag}</span>
              {name}
              {data && (
                <span className="text-white/70 text-xl">
                  , {data.city.country}
                </span>
              )}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="badge badge-neutral badge-lg">
                🍽️ {restaurantsCount} restaurants
              </span>
              <span className="badge badge-neutral badge-lg">
                🍻 {barsCount} bars
              </span>
              <span className="badge badge-neutral badge-lg">
                🏛️ {sightsCount} attractions
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a href="#restaurants" className="btn btn-sm">
                Restaurants
              </a>
              <a href="#bars" className="btn btn-sm">
                Bars
              </a>
              <a href="#sightseeing" className="btn btn-sm">
                Must-See Attractions
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  })();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-base-100">
        {hero}
        <main className="max-w-7xl mx-auto px-4 pt-6 pb-10">
          <SectionHeader id="restaurants" icon="🍽️" title="Top Restaurants" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>

          <SectionHeader id="bars" icon="🍻" title="Best Bars" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <SkeletonCard key={`b-${i}`} />
            ))}
          </div>

          <SectionHeader
            id="sightseeing"
            icon="🏛️"
            title="Must-See Attractions"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <SkeletonCard key={`s-${i}`} />
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (!data) return null;

  const { city, recommendations, modelUsed } = data;
  const { restaurants, bars, sightseeing } = recommendations;

  const Card = ({
    title,
    subtitle,
    right,
    children,
  }: {
    title: string;
    subtitle?: string | React.ReactNode;
    right?: React.ReactNode;
    children?: React.ReactNode;
  }) => (
    <div className="card bg-base-100 shadow-sm hover:shadow-md transition-all border border-base-200/60">
      <div className="card-body p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="card-title text-base md:text-lg">{title}</h3>
            {subtitle && (
              <div className="text-sm text-gray-500 mt-1">{subtitle}</div>
            )}
          </div>
          {right}
        </div>
        {children && <div className="mt-3">{children}</div>}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-base-100">
      {hero}

      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16 space-y-10">
        <SectionHeader id="restaurants" icon="🍽️" title="Top Restaurants" />
        {restaurants.length === 0 ? (
          <div className="alert mt-4">No restaurants found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {restaurants.map((r, i) => (
              <Card
                key={`${r.name}-${i}`}
                title={r.name}
                subtitle={
                  <span className="badge badge-outline">{r.cuisine}</span>
                }
                right={<Stars value={r.rating} />}
              />
            ))}
          </div>
        )}

        <SectionHeader id="bars" icon="🍻" title="Best Bars" />
        {bars.length === 0 ? (
          <div className="alert mt-4">No bars found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {bars.map((b, i) => (
              <Card
                key={`${b.name}-${i}`}
                title={b.name}
                subtitle={<span className="badge badge-outline">{b.type}</span>}
                right={<Stars value={b.rating} />}
              />
            ))}
          </div>
        )}

        <SectionHeader
          id="sightseeing"
          icon="🏛️"
          title="Must-See Attractions"
        />
        {sightseeing.length === 0 ? (
          <div className="alert mt-4">No attractions found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {sightseeing.map((s, i) => (
              <Card key={`${s.name}-${i}`} title={s.name}>
                <p className="text-sm text-gray-600">{s.description}</p>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default CityRecommendations;
