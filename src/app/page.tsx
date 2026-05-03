"use client";

import { useRecommendations } from "@/hooks/useRecommendations";
import { SearchBox } from "@/components/SearchBox";
import { RecommendationList } from "@/components/RecommendationList";
import { PopularBooks } from "@/components/PopularBooks";

export default function Home() {
  const { recommendations, loading, error, fetchRecommendations } = useRecommendations();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 flex flex-col gap-16">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-2 bg-blue-500/10 rounded-2xl mb-4">
            <span className="text-blue-400 font-semibold px-4 py-1 rounded-xl bg-blue-500/20">
              AI Powered
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Discover Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Favorite Book</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Our recommendation engine analyzes millions of reading patterns to suggest books you'll actually love.
          </p>
        </div>

        {/* Search Section */}
        <div className="w-full flex flex-col items-center gap-8">
          <SearchBox onSearch={fetchRecommendations} isLoading={loading} />
          
          <div className="w-full">
            <RecommendationList 
              recommendations={recommendations} 
              isLoading={loading} 
              error={error} 
            />
          </div>
        </div>

        {/* Popular Books Section */}
        <PopularBooks />

      </div>
    </main>
  );
}
