HANDOFFS.push({
  f: "hlatyping",
  t: "epitopeprediction",
  checked: "2026-11-16",
  st: "conversion",
  via: "results/*/*_result.tsv into alleles",
  note: "Join the OptiType alleles into one string (A*01:01;B*07:02;...) or a .txt file with one allele per line. HLA-HD, for class II, ships without its licence.",
});
HANDOFFS.push({
  f: "oncoanalyser",
  t: "epitopeprediction",
  checked: "2026-11-30",
  st: "conversion",
  untried: true,
  via: "<group_id>/sage/somatic/<tumor>.sage.somatic.vcf.gz into filename, LILAC alleles from <group_id>/lilac/<tumor>.lilac.tsv into alleles, <group_id>/purple/<tumor>.purple.germline.vcf.gz into germline_vcf",
  note: "oncoanalyser already scores class I neoepitopes with NEO; this adds pVACtools and other predictors, and class II with alleles typed elsewhere (LILAC is class I only). Give the SAGE calls, not PURPLE's annotated VCF, and set tumor_sample, since SAGE writes tumor and normal columns.",
});
HANDOFFS.push({
  f: "sarek",
  t: "epitopeprediction",
  checked: "2026-11-16",
  st: "conversion",
  via: "variant_calling/*/*.vcf.gz into sample, alleles, mhc_class, filename, germline_vcf, tumor_sample",
  note: "Give the raw somatic VCF, not the annotated one: epitopeprediction runs VEP itself. Set tumor_sample for multi-sample VCFs (Strelka: TUMOR) and germline_vcf to the normal's germline calls.",
});
