HANDOFFS.push(
  {
    f: "createpanelrefs",
    t: "raredisease",
    checked: "2026-11-26",
    st: "conversion",
    via: "germlinecnvcaller/determinecontigploidy/cohort-model into --ploidy_model, the <name>-model shards listed in a TSV (header: models) into --gcnvcaller_model; gens/createreadcountpanelofnormals/<name>.hdf5 into --gens_pon_female, --gens_pon_male",
    note: "raredisease's docs point to createpanelrefs for both. The GATK gCNV models also need --readcount_intervals, which createpanelrefs does not publish: rebuild them with GATK PreprocessIntervals and the same --gcnv_bin_length and --gcnv_padding. The Gens panels go in as they are: one run on female and one on male normals, with --tools gens and the same --gens_interval_list raredisease gets.",
  },
  {
    f: "createpanelrefs",
    t: "rnadnavar",
    checked: "2026-11-25",
    st: "native",
    via: "gatk4/createsomaticpanelofnormals/*.vcf.gz{,.tbi} into --pon, --pon_tbi",
    note: "The same Mutect2 PON, built from DNA normals. RNA-specific filtering uses a separate --reference_pon, which createpanelrefs does not build.",
  },
  {
    f: "createpanelrefs",
    t: "sarek",
    checked: "2026-11-25",
    res: true,
    st: "native",
    via: "gatk4/createsomaticpanelofnormals/*.vcf.gz{,.tbi} into --pon, --pon_tbi; cnvkit/<name>.cnn into --cnvkit_reference",
    note: "Mutect2 PON for tumour-only and tumour/normal calling, CNVkit reference for --tools cnvkit. sarek's docs recommend createpanelrefs for the CNVkit reference. GATK gCNV models and Gens PON have no sarek param.",
  },
);
