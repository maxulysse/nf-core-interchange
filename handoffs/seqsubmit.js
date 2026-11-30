HANDOFFS.push(
  {
    f: "mag",
    t: "seqsubmit",
    checked: "2026-11-26",
    st: "conversion",
    via: "--mode mags or bins: bin FASTA into id, fasta, accession, assembly_software, binning_software, binning_parameters and the environment columns",
    note: "The gzipped FASTA goes over as it is. The row also needs the source ENA accession, software versions, and four ENVO environment terms that mag does not write. Needs ENA Webin credentials.",
    src: "sig",
  },
  {
    f: "metatdenovo",
    t: "seqsubmit",
    checked: "2026-11-26",
    st: "conversion",
    via: "--mode metagenomic_assemblies: megahit/megahit_assembly.contigs.fa.gz into id, fasta, run_accession, assembler, assembler_version",
    note: "seqsubmit 1.0.0 registers every assembly as a primary metagenome, so a metatranscriptome gets the wrong ENA type. It takes one run_accession per row, not a co-assembly of several runs.",
    src: "sig",
  },
);
