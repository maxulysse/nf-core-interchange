// One interchange map per hub pipeline, sorted by id: its overview, and the handoffs it draws besides its hub's (also).
// js/model.js places the stations around the hub; their text is in stations.js, the handoffs in handoffs/.
const MAPS = {
  ampliseq: {
    overview: "Where nf-core/ampliseq gets its amplicon reads, and where its abundance tables go.",
  },
  atacseq: {
    overview: "Where nf-core/atacseq gets its reads and its reference, and where its consensus peak counts go next.",
  },
  bamtofastq: {
    overview:
      "Which pipelines' alignments nf-core/bamtofastq turns back into reads, and which pipelines can start again from those reads, to realign against another genome build or with another aligner.",
  },
  chipseq: {
    overview: "Where nf-core/chipseq gets its reference, and where its consensus peak counts go next.",
  },
  createpanelrefs: {
    overview:
      "Where nf-core/createpanelrefs gets its cohort of normal alignments and its reference genome, and which pipelines read the panels and models it builds.",
  },
  createtaxdb: {
    overview: "Where nf-core/createtaxdb gets its reference sequences, and which pipeline reads its databases.",
  },
  cutandrun: {
    overview: "Where nf-core/cutandrun gets its genome and its spike-in genome.",
  },
  demultiplex: {
    overview:
      "Where nf-core/demultiplex gets its sequencing runs, and which pipelines start from the samplesheets it writes for them.",
  },
  detaxizer: {
    overview: "Where nf-core/detaxizer gets its reads, and which pipelines read the filtered reads back.",
  },
  eager: {
    overview: "Where nf-core/eager gets its reference and screening databases, and where its unmapped reads go next.",
  },
  fetchngs: {
    overview:
      "Where nf-core/fetchngs downloads public sequencing data from, and which pipelines start from the samplesheet it writes. With --nf_core_pipeline it adds the columns a pipeline needs.",
  },
  fetchngs: {
    overview:
      "Where nf-core/fetchngs downloads public sequencing data from, and which pipelines start from the samplesheet it writes. With --nf_core_pipeline it adds the columns a pipeline needs.",
  },
  fetchngs: {
    overview:
      "Where nf-core/fetchngs downloads public sequencing data from, and which pipelines start from the samplesheet it writes. With --nf_core_pipeline it adds the columns a pipeline needs.",
  },
  fetchngs: {
    overview:
      "Where nf-core/fetchngs downloads public sequencing data from, and which pipelines it writes a samplesheet for with --nf_core_pipeline, and seqinspector, the QC gate that checks the reads before them.",
  },
  funcscan: {
    overview: "Which pipelines give nf-core/funcscan the contigs and annotations it screens.",
  },
  mag: {
    overview: "Where nf-core/mag gets its shotgun reads, and which pipelines take its contigs, bins and proteins.",
  },
  magmap: {
    overview: "Which genomes nf-core/magmap maps reads to, and where its counts go.",
  },
  metatdenovo: {
    overview: "Where nf-core/metatdenovo gets its RNA reads, and which pipelines take its assembly and proteins.",
  },
  methylseq: {
    overview: "Where nf-core/methylseq gets its bisulfite or TAPS reads and its genome indices.",
  },
  nanoseq: {
    overview: "Where nf-core/nanoseq gets its genomes, and where its reads, alignments and counts go next.",
  },
  oncoanalyser: {
    overview:
      "Where nf-core/oncoanalyser gets its alignments, reads and Hartwig reference data, and where its calls go next.",
  },
  proteinfamilies: {
    overview: "Which pipelines give nf-core/proteinfamilies its proteins, and which read the samplesheets it writes.",
  },
  proteinfold: {
    overview: "Which pipelines give nf-core/proteinfold the proteins it folds, and where it gets its model databases.",
  },
  raredisease: {
    overview: "Where nf-core/raredisease gets its reads, genome and panels, and where its calls go next.",
  },
  references: {
    overview:
      "Where nf-core/references gets its genomes, and which pipelines can read the indices it builds. No released pipeline reads its datasheet yet, so every pipeline handoff passes files by hand.",
  },
  rnafusion: {
    overview: "Where nf-core/rnafusion gets its RNA reads and its fusion references.",
  },
  rnaseq: {
    overview:
      "Where nf-core/rnaseq gets its reads and its reference, and where its alignments and gene counts go next: variant calling, differential abundance, or back to reads.",
  },
  rnavar: {
    overview:
      "Where nf-core/rnavar gets its RNA-seq reads or alignments, its reference and annotation caches, and where its variant calls can go next.",
  },
  sarek: {
    overview: "Where nf-core/sarek gets its input data and resources, and where its results go next.",
    also: ["hlatyping>epitopeprediction"],
  },
  scdownstream: {
    overview: "Which pipelines give nf-core/scdownstream the count matrices it integrates, clusters and annotates.",
  },
  scrnaseq: {
    overview: "Where nf-core/scrnaseq gets its reference, and where its count matrices go next.",
  },
  seqinspector: {
    overview:
      "Where nf-core/seqinspector gets the runs it checks, and which references and databases its QC reads. It hands nothing on: its report decides whether the reads go on to analysis.",
  },
  seqinspector: {
    overview:
      "Which pipelines hand nf-core/seqinspector reads to check, which references and databases its QC reads, and where the checked reads go next.",
  },
  taxprofiler: {
    overview: "Where nf-core/taxprofiler gets its shotgun reads and databases, and where its profiles go.",
  },
  viralmetagenome: {
    overview: "Where nf-core/viralmetagenome gets its reads, and which pipelines take its viral contigs.",
  },
  viralrecon: {
    overview:
      "Where nf-core/viralrecon gets its reads and its viral genomes and primer sets, and where its consensus genomes go next.",
  },
};
for (const [id, m] of Object.entries(MAPS)) m.id = id;
const mapTitle = (id) => `${id[0].toUpperCase()}${id.slice(1)} Interchange`;
