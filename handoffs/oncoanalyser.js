HANDOFFS.push({
  f: "bamtofastq",
  t: "oncoanalyser",
  checked: "2026-12-16",
  st: "conversion",
  via: "reads/<sample>_{1,2}.merged.fastq.gz into filetype fastq, filepath R1;R2, info library_id and lane",
  note: "oncoanalyser's own advice for alignments it can't read: BAMs on another build, or GRCh38 with HLA class I ALT contigs, which break LILAC and variant calling. oncoanalyser then realigns to GRCh38_hmf with BWA-MEM2.",
});
HANDOFFS.push({
  f: "Hartwig reference data",
  t: "oncoanalyser",
  checked: "2026-12-16",
  res: true,
  st: "native",
  via: "--genome GRCh38_hmf (or GRCh37_hmf); --mode prepare_reference --ref_data_types to stage it once",
  note: "The Hartwig genome, its indices and the WiGiTS resource files, downloaded per run by default. Stage them once with prepare_reference and point a config at &lt;outdir&gt;/reference_data/3.0.1. Stage them again after upgrading: 3.0.1 doesn't run with the 3.0.0 bundle. A custom genome works, but Hartwig's is strongly recommended.",
});
HANDOFFS.push({
  f: "sarek",
  t: "oncoanalyser",
  checked: "2026-12-16",
  st: "conversion",
  via: "--save_output_as_bam: preprocessing/markduplicates/<sample>/<sample>.md.bam{,.bai} into filetype bam, with group_id, subject_id, sample_id, sample_type, sequence_type dna",
  note: "Only for runs aligned to the Hartwig genome: run sarek with --aligner bwa-mem2 and oncoanalyser's GRCh38_hmf FASTA and BWA-MEM2 index. sarek already soft-clips supplementary reads (-Y). Ask for BAM: oncoanalyser wants CRAMs with the reference embedded and NM tags stored, which sarek's lack. With GATK.GRCh38, the HLA ALT contigs break LILAC: go through bamtofastq instead.",
});
