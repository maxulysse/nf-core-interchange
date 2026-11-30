HANDOFFS.push({
  f: "sarek",
  t: "tumourevo",
  checked: "2026-11-16",
  st: "conversion",
  nosheet: true,
  via: "variant_calling/{mutect2,strelka,sentieon_tnscope} VCF and ascat/*.{segments,purityploidy}.txt into dataset, patient, tumour_sample, normal_sample, vcf, tbi, cna_segments, cna_extra, cna_caller",
  note: "tumourevo takes Mutect2, Strelka or TNscope calls and ASCAT copy numbers, so set cna_caller to ASCAT.",
});
