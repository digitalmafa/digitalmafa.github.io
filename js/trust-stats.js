/* DIGITALMAFA STATS
   Reads the published service total from the same Supabase table as admin.
   If the database is temporarily unavailable, the count shows "—".
*/
(async function loadPublishedServiceCount() {
  const countElement = document.getElementById("dmTotalServices");
  if (!countElement || !window.supabaseClient) return;

  try {
    const { count, error } = await window.supabaseClient
      .from("services")
      .select("id", { count: "exact", head: true })
      .eq("published", true);

    if (error) throw error;
    countElement.textContent = Number(count || 0).toLocaleString();
  } catch (error) {
    console.error("Could not load published service count:", error);
    countElement.textContent = "—";
  }
})();
