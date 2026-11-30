HANDOFFS.push({
  f: "AWS iGenomes",
  t: "createpanelrefs",
  checked: "2026-11-25",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base",
  note: "Gives the FASTA, fai and dict. The per-tool files (CNVkit targets, gCNV ploidy priors and intervals, Gens interval list, Mutect2 target BED) only ship for the chr21 test genome: pass your own for real runs.",
});
HANDOFFS.push({
  f: "longraredisease",
  t: "createpanelrefs",
  checked: "2026-11-25",
  st: "conversion",
  via: "<sample>/mapped_bam/*.bam into sample, bam, then --tools gens --gens_analysis_type lrs",
  note: "Long-read Gens panel from mosdepth coverage. No nf-core pipeline reads that panel yet: longraredisease takes no Gens input.",
});
HANDOFFS.push({
  f: "raredisease",
  t: "createpanelrefs",
  checked: "2026-11-25",
  st: "conversion",
  nosheet: true,
  via: "alignment/*_sorted_md.bam into sample, bam, bai",
  note: "Published as BAM by default, CRAM with --save_all_mapped_as_cram. Use one run per sex for the Gens panels (see the Gens handoff).",
});
HANDOFFS.push({
  f: "references",
  t: "createpanelrefs",
  checked: "2026-11-25",
  res: true,
  st: "conversion",
  via: "--fasta, --fai, --dict",
  note: "createpanelrefs 1.1.0 reads no references datasheet. Point the three params at the files references builds.",
});
HANDOFFS.push({
  f: "sarek",
  t: "createpanelrefs",
  checked: "2026-11-25",
  st: "conversion",
  via: "preprocessing/csv/recalibrated.csv rows with status 0 into sample, cram, crai",
  note: "Keep the normal samples (status 0) and the sample, cram, crai columns. Build the panel from normals sequenced with the same kit and sequencer as the samples it will serve.",
});
