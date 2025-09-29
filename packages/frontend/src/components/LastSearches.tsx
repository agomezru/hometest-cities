import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

type City = { id: number | string; name: string; country: string };

export function LastSearches() {
  const qc = useQueryClient();
  const navigate = useNavigate();

  const items = useMemo(() => {
    const queries = qc.getQueryCache().findAll({ queryKey: ["citySearch"] });

    return queries
      .map((q) => {
        const key = q.queryKey as [string, string];
        const term = key[1];
        const data = (q.state.data as City[] | undefined) ?? [];
        const updatedAt = q.state.dataUpdatedAt ?? 0;
        return { term, data, updatedAt };
      })
      .filter((x) => x.term && x.data.length > 0)
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, 6);
  }, [qc]);

  if (!items.length) return null;

  const openCity = (city: City) => {
    navigate(`/cities/${city.id}/recommendations`);
  };

  return (
    <section className="mt-8 text-left">
      <h3 className="text-gray-900 text-lg font-semibold mb-3">
        Last searches
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((it) => (
          <div key={`card-${it.term}`} className="card bg-white/95 shadow-md">
            <div className="card-body p-4">
              <div className="mt-2 flex flex-wrap gap-2">
                {it.data.slice(0, 3).map((c) => (
                  <button
                    key={`${it.term}-${c.id}`}
                    className="btn btn-sm btn-outline"
                    onClick={() => openCity(c)}
                    title={`${c.name}, ${c.country}`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="badge badge-neutral badge-lg">
                  🌍 {it.data[0]?.country}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
