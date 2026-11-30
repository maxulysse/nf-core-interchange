HANDOFFS.push({
  f: "AWS iGenomes",
  t: "raredisease",
  checked: "2026-11-30",
  res: true,
  st: "conversion",
  via: "iGenomes genome.fa and BWAIndex paths into --fasta and --bwa",
  note: "raredisease 3.1.2 ignores iGenomes: --genome only sets GRCh37 or GRCh38 for VEP and CADD, so pass the files by path. The BWA index is only used with --aligner bwa (default bwamem2). Its FASTA must list chromosomes 1-22, X, Y and the mitochondrion first, and the Ensembl GRCh37 build needs --mito_name MT.",
});
HANDOFFS.push({
  f: "bamtofastq",
  t: "raredisease",
  checked: "2026-11-25",
  st: "conversion",
  via: "reads/*_{1,2}.merged.fastq.gz into sample, lane, fastq_1, fastq_2",
  note: "The pedigree columns (sex, phenotype, case_id, parents) come from you. Paired-end only: raredisease takes no single-end Illumina data.",
});
HANDOFFS.push({
  f: "createpanelrefs",
  t: "raredisease",
  checked: "2026-11-26",
  st: "conversion",
  via: "germlinecnvcaller/determinecontigploidy/cohort-model into --ploidy_model, the <name>-model shards listed in a TSV (header: models) into --gcnvcaller_model; gens/createreadcountpanelofnormals/<name>.hdf5 into --gens_pon_female, --gens_pon_male",
  note: "raredisease's docs point to createpanelrefs for both. The GATK gCNV models also need --readcount_intervals, which createpanelrefs does not publish: rebuild them with GATK PreprocessIntervals and the same --gcnv_bin_length and --gcnv_padding. The Gens panels go in as they are: one run on female and one on male normals, with --tools gens and the same --gens_interval_list raredisease gets.",
});
HANDOFFS.push({
  f: "references",
  t: "raredisease",
  checked: "2026-11-30",
  res: true,
  st: "conversion",
  via: "--fasta, --fai, --sequence_dictionary, --bwamem2 (or --bwa)",
  note: "raredisease reads no references datasheet, and builds the rest of its references itself or takes them as files.",
});
