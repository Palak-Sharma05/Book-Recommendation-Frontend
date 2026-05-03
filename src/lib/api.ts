import { PopularBook, RecommendedBook } from "@/types/book";

const BASE_URL = "http://127.0.0.1:8000";

export async function getPopularBooks(n: number = 10): Promise<PopularBook[]> {
  try {
    const res = await fetch(`${BASE_URL}/popular?n=${n}`);
    if (!res.ok) throw new Error("Failed to fetch popular books");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getRecommendations(book: string, n: number = 5): Promise<RecommendedBook[]> {
  try {
    const res = await fetch(`${BASE_URL}/recommend?book=${encodeURIComponent(book)}&n=${n}`);
    if (!res.ok) throw new Error("Failed to fetch recommendations");
    const data = await res.json();
    
    // The backend returns an array if successful, or an object with a "message" if not found.
    if (data && !Array.isArray(data) && data.message) {
      throw new Error(data.message);
    }
    
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
