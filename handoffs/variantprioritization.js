HANDOFFS.push(
  {
    f: "rnavar",
    t: "variantprioritization",
    checked: "2026-11-25",
    st: "conversion",
    via: "variant_calling/<SAMPLE>/*.haplotypecaller.filtered.vcf.gz into patient, status 0, sample, vcf",
    note: "Germline report with CPSR, which supports HaplotypeCaller VCFs. RNA calls only cover expressed genes, so a missing variant is not a negative result.",
  },
  {
    f: "sarek",
    t: "variantprioritization",
    checked: "2026-11-16",
    st: "conversion",
    nosheet: true,
    via: "annotated/*.vcf.gz into patient, status, sample, vcf, cna",
    note: "Same patient, status and sample IDs as sarek.",
  },
);
