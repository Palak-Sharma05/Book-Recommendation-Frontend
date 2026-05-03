import { useState } from "react";
import { RecommendedBook } from "@/types/book";
import { getRecommendations } from "@/lib/api";

export function useRecommendations() {
  const [recommendations, setRecommendations] = useState<RecommendedBook[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = async (bookTitle: string, n: number = 5) => {
    if (!bookTitle.trim()) return;

    try {
      setLoading(true);
      setError(null);
      const data = await getRecommendations(bookTitle, n);
      setRecommendations(data);
    } catch (err: any) {
      setRecommendations([]);
      setError(err.message || "Failed to load recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return { recommendations, loading, error, fetchRecommendations };
}
