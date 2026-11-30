HANDOFFS.push({
  f: "raredisease",
  t: "variantbenchmarking",
  checked: "2026-11-30",
  st: "conversion",
  nosheet: true,
  untried: true,
  via: "call_snv/genome/<case_id>_snv.vcf.gz (or call_sv/genome/<case_id>_sv_merge.vcf.gz) into id, test_vcf, caller, with subsample set to the sample with a truth set",
  note: "The case VCFs hold the whole family, so subsample picks the GIAB or other benchmark sample. Use --analysis germline, --variant_type small or structural, --method (happy or rtgtools; truvari or svanalyzer) and --truth_id with --truth_vcf.",
});
HANDOFFS.push({
  f: "sarek",
  t: "variantbenchmarking",
  checked: "2026-11-16",
  st: "conversion",
  nosheet: true,
  via: "variant_calling/*/*.vcf.gz into id, caller, test_vcf",
  note: "One row per caller VCF, plus --truth_vcf.",
});
