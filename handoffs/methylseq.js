HANDOFFS.push({
  f: "AWS iGenomes",
  t: "methylseq",
  checked: "2026-11-30",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base",
  note: "Gives the FASTA, fai, BWA index and a prebuilt Bismark index for every build but CHM13. bwa-meth indices exist only for GRCh37 and GRCh38, the Bismark HISAT2 index only for GRCh38; elsewhere methylseq indexes the FASTA itself.",
});
HANDOFFS.push({
  f: "bamtofastq",
  t: "methylseq",
  checked: "2026-11-27",
  st: "conversion",
  via: "reads/*_{1,2}.merged.fastq.gz into sample, fastq_1, fastq_2",
  note: "Only for bisulfite or TAPS reads, to realign them with another aligner or genome.",
});
HANDOFFS.push({
  f: "demultiplex",
  t: "methylseq",
  checked: "2026-11-26",
  st: "native",
  via: "samplesheet/methylseq_samplesheet.csv into --input",
  note: "Leaves genome empty; set --genome or --fasta for the run.",
});
HANDOFFS.push({
  f: "references",
  t: "methylseq",
  checked: "2026-11-25",
  res: true,
  st: "conversion",
  via: "--fasta, --fasta_index (and --bwamem_index with --aligner bwamem)",
  note: "methylseq 4.2.0 reads no references datasheet. references 0.1 builds no Bismark or bwa-meth index, so methylseq still builds those from the FASTA.",
});
