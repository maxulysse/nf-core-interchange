HANDOFFS.push({
  f: "bamtofastq",
  t: "rnafusion",
  checked: "2026-11-30",
  st: "conversion",
  via: "reads/*_{1,2}.merged.fastq.gz into sample, fastq_1, fastq_2, strandedness",
  note: "For RNA BAMs from any aligner. rnafusion also reads STAR BAMs directly, but STAR-Fusion needs the matching chimeric junctions file, which rnaseq doesn't make.",
});
HANDOFFS.push({
  f: "rnafusion references",
  t: "rnafusion",
  checked: "2026-11-30",
  res: true,
  st: "native",
  via: "--genomes_base <path>, after syncing s3://ngi-igenomes/nf-core/pipelines/rnafusion/references/",
  note: "GRCh38 only. The bundle holds the GENCODE genome and the STAR, STAR-Fusion, Arriba, FusionCatcher and fusion-report databases, minus COSMIC: for it, point --fusionreport_ref at an empty folder and pass --cosmic_username and --cosmic_passwd. --genomes_base defaults to the bucket, so syncing only saves the download.",
});
