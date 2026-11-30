HANDOFFS.push({
  f: "scrnaseq",
  t: "scdownstream",
  checked: "2026-11-30",
  st: "conversion",
  nosheet: true,
  via: "<aligner>/mtx_conversions/<sample>/<sample>_filtered_matrix.h5ad into filtered, <sample>_raw_matrix.h5ad into unfiltered",
  note: "scdownstream is not yet released. With simpleaf, the default aligner, give QCatch's simpleaf/<sample>/qcatch/<sample>_filtered_quants.h5ad as filtered. The h5ad index holds Ensembl gene IDs: set symbol_col. After CellBender, turn off scdownstream's ambient correction.",
});
