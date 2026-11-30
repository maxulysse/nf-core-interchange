HANDOFFS.push({
  f: "AWS iGenomes",
  t: "chipseq",
  checked: "2026-11-30",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base, with --read_length",
  note: "Gives the FASTA, GTF, BWA, Bowtie2 and STAR indices, and the MACS3 genome size for --read_length. For the main human and mouse builds chipseq adds its bundled ENCODE blacklist. It builds the gene BED from the GTF.",
});
HANDOFFS.push({
  f: "references",
  t: "chipseq",
  checked: "2026-11-30",
  res: true,
  st: "conversion",
  via: "--fasta, --gtf, --bwa_index (or --bowtie2_index), --read_length",
  note: "chipseq reads no references datasheet, and its STAR 2.6.1d can't read references' STAR 2.7.11b index. It builds the gene BED from the GTF and the MACS3 genome size from --read_length; pass --blacklist yourself.",
});
