HANDOFFS.push({
  f: "detaxizer",
  t: "mag",
  checked: "2026-11-26",
  st: "native",
  via: "--generate_downstream_samplesheets: downstream_samplesheets/mag-pe.csv into --input",
  note: "detaxizer 1.4.0 writes the group and short_reads_platform columns that 1.3.0 left out (nf-core/detaxizer#100). Not yet run with a 1.4.0 sheet.",
  src: "sig",
});
HANDOFFS.push({
  f: "fetchngs",
  t: "mag",
  checked: "2026-12-16",
  st: "native",
  untried: true,
  via: "--nf_core_pipeline mag: ngs/samplesheet/samplesheet.csv into --input",
  note: "fetchngs 2.0.0 writes the columns mag 5.x reads, with the study accession as group, so a co-assembly pools the whole study: edit group to split it. Nanopore and PacBio runs go into long_reads; for PacBio, fill long_reads_platform with PACBIO_HIFI or PACBIO_CLR, which ENA doesn't record.",
});
