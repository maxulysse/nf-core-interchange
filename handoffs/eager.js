HANDOFFS.push({
  f: "createtaxdb",
  t: "eager",
  checked: "2026-11-30",
  res: true,
  st: "native",
  via: "kraken2/<db_name>-kraken2/ (or malt/malt_index/) into --database, with --run_metagenomic_screening --metagenomic_tool kraken (or malt), --run_bam_filtering --bam_unmapped_type fastq",
  note: "For eager's metagenomic screen of the reads that didn't map. Needs --build_kraken2 or --build_malt in createtaxdb. createtaxdb builds MALT indices with MALT 0.62 and eager runs 0.61, and Kraken2 2.1.6 against eager's 2.1.2: neither pairing has been tried.",
});
HANDOFFS.push({
  f: "references",
  t: "eager",
  checked: "2026-11-30",
  res: true,
  st: "conversion",
  via: "--fasta, --fasta_index, --seq_dict, --bwa_index",
  note: "eager 2 reads no references datasheet and ignores iGenomes by default. Its --bwa_index wants files named after the full FASTA filename (genome.fa.amb), and references names them genome.amb: rename them or let eager build the index. It builds whatever indices are missing itself.",
});
