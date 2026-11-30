HANDOFFS.push({
  f: "annotation-cache",
  t: "sarek",
  checked: "2026-11-16",
  res: true,
  st: "native",
  via: "--download_cache, --vep_cache, --snpeff_cache",
  note: "Sarek pulls the matching cache for --tools vep,snpeff.",
});
HANDOFFS.push({
  f: "AWS iGenomes",
  t: "sarek",
  checked: "2026-11-16",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base",
  note: "Default route: --genome GATK.GRCh38 resolves every reference param.",
});
HANDOFFS.push({
  f: "bamtofastq",
  t: "sarek",
  checked: "2026-11-25",
  st: "conversion",
  via: "reads/*_{1,2}.merged.fastq.gz into patient, sample, lane, fastq_1, fastq_2",
  note: "Writes FASTQ only. Build the sarek sheet by hand: one row per pair, lane set by you. Sarek can also take BAM/CRAM directly with --step mapping.",
});
HANDOFFS.push({
  f: "createpanelrefs",
  t: "sarek",
  checked: "2026-11-25",
  res: true,
  st: "native",
  via: "gatk4/createsomaticpanelofnormals/*.vcf.gz{,.tbi} into --pon, --pon_tbi; cnvkit/<name>.cnn into --cnvkit_reference",
  note: "Mutect2 PON for tumour-only and tumour/normal calling, CNVkit reference for --tools cnvkit. sarek's docs recommend createpanelrefs for the CNVkit reference. GATK gCNV models and Gens PON have no sarek param.",
});
HANDOFFS.push({
  f: "demultiplex",
  t: "sarek",
  checked: "2026-11-26",
  st: "conversion",
  via: "samplesheet/sarek_samplesheet.csv, then fill patient",
  note: "Writes lane but leaves patient empty, which sarek requires. Add sex and status too for tumour and normal samples.",
});
HANDOFFS.push({
  f: "fetchngs",
  t: "sarek",
  checked: "2026-11-25",
  st: "conversion",
  via: "--nf_core_pipeline sarek, then add a lane column",
  note: 'fetchngs sets patient to the sample accession but writes no lane, and sarek 3.12.0 stops on a FASTQ row without one ("Missing or unknown field"). Paired-end runs only: sarek takes no single-end FASTQ.',
});
HANDOFFS.push({
  f: "references",
  t: "sarek",
  checked: "2026-11-25",
  res: true,
  st: "conversion",
  via: "--fasta, --fasta_fai, --dict, --bwamem2 (or --bwa, --dragmap), --intervals, --msisensorpro_scan",
  note: "A --references datasheet param is proposed in nf-core/sarek#2307 and not in sarek 3.12.0. Until then, pass the files one by one.",
});
