HANDOFFS.push({
  f: "scnanoseq",
  t: "scdownstream",
  checked: "2026-11-27",
  st: "conversion",
  untried: true,
  via: "<sample>/genome/isoquant/*.gene_counts.tsv (or transcriptome/oarfish/ mtx) converted to h5ad, into filtered",
  note: "scnanoseq's matrices only hold the barcodes BLAZE called as cells, so they go in as filtered, and SoupX's ambient correction has no unfiltered matrix to work from: set --ambient_correction decontx or turn it off per sample. scdownstream (not yet released) reads no TSV or mtx, so convert them first.",
});
HANDOFFS.push({
  f: "scrnaseq",
  t: "scdownstream",
  checked: "2026-11-30",
  st: "conversion",
  nosheet: true,
  via: "<aligner>/mtx_conversions/<sample>/<sample>_filtered_matrix.h5ad into filtered, <sample>_raw_matrix.h5ad into unfiltered",
  note: "scdownstream is not yet released. With simpleaf, the default aligner, give QCatch's simpleaf/&lt;sample&gt;/qcatch/&lt;sample&gt;_filtered_quants.h5ad as filtered. The h5ad index holds Ensembl gene IDs: set symbol_col. After CellBender, turn off scdownstream's ambient correction.",
});
