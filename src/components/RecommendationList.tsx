import { RecommendedBook } from "@/types/book";

interface RecommendationListProps {
  recommendations: RecommendedBook[];
  isLoading: boolean;
  error: string | null;
}

export function RecommendationList({ recommendations, isLoading, error }: RecommendationListProps) {
  if (isLoading) {
    return (
      <div className="w-full flex justify-center py-12">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-6 bg-red-500/10 border border-red-500/50 rounded-xl text-center text-red-400">
        <p>{error}</p>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="w-full space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">Because you liked that book...</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((book, idx) => (
          <div 
            key={`${book.title}-${idx}`} 
            className="p-5 bg-slate-800 border border-slate-700 rounded-xl hover:border-slate-500 transition-colors group"
          >
            <h3 className="text-lg font-semibold text-slate-200 group-hover:text-blue-400 transition-colors line-clamp-2">
              {book.title}
            </h3>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-slate-400">Similarity Score</span>
              <span className="text-sm font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                {(book.score * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
