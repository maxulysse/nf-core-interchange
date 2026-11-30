HANDOFFS.push(
  {
    f: "metatdenovo",
    t: "proteinfamilies",
    checked: "2026-11-26",
    st: "conversion",
    via: "--orf_caller prodigal: prodigal/<assembly>.prodigal.faa.gz into sample, fasta",
    note: 'One row, as metatdenovo makes one co-assembly. <a href="https://github.com/vagkaratzas/meta-omics-sig/blob/main/scripts/converters/metatdenovo_to_proteinfamilies.py" target="_blank" rel="noopener">metatdenovo_to_proteinfamilies.py</a> writes it; ran in the SIG benchmark.',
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
