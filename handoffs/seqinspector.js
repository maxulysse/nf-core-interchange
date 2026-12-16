HANDOFFS.push({
  f: "AWS iGenomes",
  t: "seqinspector",
  checked: "2026-11-26",
  res: true,
  st: "native",
  via: "--genome (fasta, fai, dict, bwamem2)",
  note: "Only the alignment-based QC needs it (BWA-MEM2, then Picard). Without a genome or --fasta, seqinspector skips those steps.",
});
HANDOFFS.push({
  f: "bamtofastq",
  t: "seqinspector",
  checked: "2026-11-26",
  st: "conversion",
  via: "reads/*_{1,2}.merged.fastq.gz into sample, fastq_1, fastq_2",
  note: "Writes FASTQ only, so build the seqinspector sheet by hand. QCs reads recovered from a BAM or CRAM before they go to another pipeline.",
});
HANDOFFS.push({
  f: "createtaxdb",
  t: "seqinspector",
  checked: "2026-11-26",
  res: true,
  st: "native",
  via: "kraken2/<db_name>/ into --kraken2_db",
  note: "Needs --build_kraken2 in createtaxdb. seqinspector uses it for its Kraken2 contamination check.",
});
HANDOFFS.push({
  f: "demultiplex",
  t: "seqinspector",
  checked: "2026-11-26",
  st: "native",
  via: "samplesheet/seqinspector_samplesheet.csv into --input",
  note: "Adds the flowcell id; rundir and tags are left empty.",
});
HANDOFFS.push({
  f: "fetchngs",
  t: "seqinspector",
  checked: "2026-12-16",
  st: "native",
  untried: true,
  via: "ngs/samplesheet/samplesheet.csv into --input",
  note: "The QC gate before analysis. No --nf_core_pipeline needed: seqinspector needs only sample and fastq_1 (fastq_2 optional), which the default fetchngs sheet starts with, and ignores the metadata columns.",
});
HANDOFFS.push({
  f: "readsimulator",
  t: "seqinspector",
  checked: "2026-11-30",
  st: "conversion",
  untried: true,
  via: "<mode>/*{1,2}.f*q.gz (art_illumina, capsim_illumina, insilicoseq or wgsim) into sample, fastq_1, fastq_2",
  note: "Checks the simulated reads look like a real run before benchmarking with them. readsimulator's samplesheet/*.csv columns are not documented, so build the sheet by hand.",
});
HANDOFFS.push({
  f: "references",
  t: "seqinspector",
  checked: "2026-11-26",
  res: true,
  st: "conversion",
  via: "--fasta, --fai, --dict, --bwamem2",
  note: "seqinspector 1.1.2 reads no references datasheet. Point the params at the files references builds; only the alignment-based QC needs them.",
});
