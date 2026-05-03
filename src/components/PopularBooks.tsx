"use client";

import { usePopularBooks } from "@/hooks/usePopularBooks";
import { Button } from "./ui/Button";

export function PopularBooks() {
  const { books, loading, error, refetch } = usePopularBooks(10);

  return (
    <div className="w-full pt-10 border-t border-slate-800">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-100">Trending Now</h2>
        <Button variant="secondary" onClick={refetch} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh List"}
        </Button>
      </div>

      {error ? (
        <div className="p-4 text-red-400 bg-red-500/10 rounded-xl">{error}</div>
      ) : loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-40 bg-slate-800 animate-pulse rounded-xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {books.slice(0, 10).map((book, idx) => (
            <div 
              key={`${book.title}-${idx}`} 
              className="p-5 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-800/80 transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="font-semibold text-slate-200 line-clamp-2 mb-1" title={book.title}>
                  {book.title}
                </h3>
                <p className="text-sm text-slate-400 line-clamp-1">{book.author}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center">
                <span className="text-amber-400 text-sm font-medium flex items-center gap-1">
                  ★ {book.rating.toFixed(1)}
                </span>
                <span className="text-xs text-slate-500">{book.count} ratings</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
