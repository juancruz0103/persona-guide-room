import { useCallback, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

// Supabase se baja solo si hay sesión: quien navega sin cuenta no carga el cliente (~60 KB comprimido).
const db = async () => (await import("./supabase")).supabase;

/** Personas favoritas del usuario (requiere sesión). */
export function useFavorites() {
  const { user } = useAuth();
  const [ids, setIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setIds([]);
      setLoading(false);
      return;
    }
    let alive = true;
    setLoading(true);
    void db().then((supabase) =>
      supabase
        .from("favorite_personas")
        .select("persona_id")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .then(({ data }) => {
          if (!alive) return;
          setIds((data ?? []).map((r) => r.persona_id as string));
          setLoading(false);
        }),
    );
    return () => {
      alive = false;
    };
  }, [user]);

  const toggle = useCallback(
    async (personaId: string) => {
      if (!user) return;
      if (ids.includes(personaId)) {
        setIds((v) => v.filter((x) => x !== personaId));
        await (
          await db()
        )
          .from("favorite_personas")
          .delete()
          .eq("user_id", user.id)
          .eq("persona_id", personaId);
      } else {
        setIds((v) => [personaId, ...v]);
        await (
          await db()
        )
          .from("favorite_personas")
          .insert({ user_id: user.id, persona_id: personaId });
      }
    },
    [user, ids],
  );

  return { ids, loading, toggle, isFavorite: (id: string) => ids.includes(id) };
}
