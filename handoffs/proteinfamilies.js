HANDOFFS.push(
  {
    f: "mag",
    t: "proteinfamilies",
    checked: "2026-11-26",
    st: "conversion",
    via: "Annotation/Prodigal/<assembler>/<sample>/*_prodigal.faa.gz into sample, fasta",
    note: 'Contig ids repeat across MEGAHIT assemblies, so <a href="https://github.com/vagkaratzas/meta-omics-sig/blob/main/scripts/converters/mag_to_proteinfamilies.py" target="_blank" rel="noopener">mag_to_proteinfamilies.py</a> pools the proteins into one FASTA with sample-prefixed headers. Ran in the SIG benchmark: 2.5 million proteins, 5,864 families.',
    src: "sig",
  },
  {
    f: "metatdenovo",
    t: "proteinfamilies",
    checked: "2026-11-26",
    st: "conversion",
    via: "--orf_caller prodigal: prodigal/<assembly>.prodigal.faa.gz into sample, fasta",
    note: 'One row, as metatdenovo makes one co-assembly. <a href="https://github.com/vagkaratzas/meta-omics-sig/blob/main/scripts/converters/metatdenovo_to_proteinfamilies.py" target="_blank" rel="noopener">metatdenovo_to_proteinfamilies.py</a> writes it; ran in the SIG benchmark.',
    src: "sig",
  },
);
