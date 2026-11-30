HANDOFFS.push(
  {
    f: "hlatyping",
    t: "epitopeprediction",
    checked: "2026-11-16",
    st: "conversion",
    via: "results/*/*_result.tsv into alleles",
    note: "Join the OptiType alleles into one string (A*01:01;B*07:02;...) or a .txt file with one allele per line. HLA-HD, for class II, ships without its licence.",
  },
  {
    f: "sarek",
    t: "epitopeprediction",
    checked: "2026-11-16",
    st: "conversion",
    via: "variant_calling/*/*.vcf.gz into sample, alleles, mhc_class, filename, germline_vcf, tumor_sample",
    note: "Give the raw somatic VCF, not the annotated one: epitopeprediction runs VEP itself. Set tumor_sample for multi-sample VCFs (Strelka: TUMOR) and germline_vcf to the normal's germline calls.",
  },
);
