/**
 * Supabase configuration for Yogitha's Private Admin Panel.
 * Connected to project: yogitha-portfolio (ap-south-1 Mumbai)
 */
window.SUPABASE_CONFIG = {
  url: "https://befqflopryfybknfzpvf.supabase.co",
  anonKey: "sb_publishable_PnlOO1bRLnHfVBuckhCRDA_GpA0W_Qq",
  table: "portfolio_state",
  rowId: "main"
};

window.isSupabaseConfigured = function () {
  const cfg = window.SUPABASE_CONFIG;
  return Boolean(
    cfg &&
      cfg.url &&
      cfg.anonKey &&
      !cfg.url.includes("YOUR_PROJECT_ID") &&
      !cfg.anonKey.includes("YOUR_SUPABASE_ANON_KEY")
  );
};
