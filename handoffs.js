// The handoffs between stations, one HANDOFFS.push per handoff in handoffs/<to>.js, sorted by source, which
// index.html loads after this file. A map draws each handoff that touches its hub, plus the ones it lists in also.
// checked is the day it was last checked against both pipelines' latest releases; note is optional, and is HTML for
// its links: write any other < and > as &lt; and &gt;. res marks a reference or database, not sample data; nosheet
// says the source writes no samplesheet for the target; untried that nobody has run the handoff yet. src names where
// the handoff was first tested.
const SOURCES = {
  sig: '<a href="https://vagkaratzas.github.io/meta-omics-sig/" target="_blank" rel="noopener">nf-core meta-omics SIG benchmark</a>',
};
const HANDOFFS = [];
