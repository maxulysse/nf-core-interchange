HANDOFFS.push({
  f: "createpanelrefs",
  t: "rnadnavar",
  checked: "2026-11-25",
  st: "native",
  via: "gatk4/createsomaticpanelofnormals/*.vcf.gz{,.tbi} into --pon, --pon_tbi",
  note: "The same Mutect2 PON, built from DNA normals. RNA-specific filtering uses a separate --reference_pon, which createpanelrefs does not build.",
});
