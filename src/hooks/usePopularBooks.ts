import { useState, useEffect } from "react";
import { PopularBook } from "@/types/book";
import { getPopularBooks } from "@/lib/api";

export function usePopularBooks(n: number = 10) {
  const [books, setBooks] = useState<PopularBook[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await getPopularBooks(n);
      setBooks(data);
    } catch (err) {
      setError("Failed to load popular books.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [n]);

  return { books, loading, error, refetch: fetchBooks };
}
