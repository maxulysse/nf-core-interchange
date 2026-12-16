HANDOFFS.push({
  f: "AWS iGenomes",
  t: "atacseq",
  checked: "2026-11-30",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base, with --read_length",
  note: "Gives the FASTA, GTF, mitochondrial contig name, BWA, Bowtie2 and STAR indices, and the MACS2 genome size for --read_length. For the main human and mouse builds atacseq adds its bundled ENCODE blacklist. It builds the gene BED from the GTF.",
});
HANDOFFS.push({
  f: "demultiplex",
  t: "atacseq",
  checked: "2026-11-26",
  st: "native",
  via: "samplesheet/atacseq_samplesheet.csv into --input",
  note: "Sets replicate to 1 on every row: number the real replicates, and add controls, by hand.",
});
HANDOFFS.push({
  f: "fetchngs",
  t: "atacseq",
  checked: "2026-12-16",
  st: "native",
  via: "--nf_core_pipeline atacseq: ngs/samplesheet/samplesheet.csv into --input",
  note: "Sets replicate to 1 on every row: number the real replicates, and add controls, by hand.",
});
HANDOFFS.push({
  f: "references",
  t: "atacseq",
  checked: "2026-11-30",
  res: true,
  st: "conversion",
  via: "--fasta, --gtf, --bwa_index (or --bowtie2_index), --read_length",
  note: "atacseq reads no references datasheet, and its STAR 2.6.1d can't read references' STAR 2.7.11b index. Pass --blacklist and --mito_name yourself; atacseq computes the MACS2 genome size from --read_length.",
});
