import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CitySearch } from "./CitySearch";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { CityRecommendations } from "./CityRecommendations";
import { LastSearches } from "./LastSearches";

function AppContent() {
  return (
    <div className="min-h-screen bg-base-200 font-ui">
      <Header />
      <Hero />
      <main className="mx-auto max-w-7xl px-4 py-12">
        <LastSearches />
      </main>
    </div>
  );
}

export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route
          path="/cities/:id/recommendations"
          element={<CityRecommendations />}
        />
      </Routes>
    </Router>
  );
}
