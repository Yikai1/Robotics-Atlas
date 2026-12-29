# Sources and editorial method

## Coverage on 29 December 2026

[Robot-Agent-Atlas](https://github.com/lylechan42/Robot-Agent-Atlas/tree/90bc3c189bc8f3d4acc93b4846155d2a5e3a133a) provides a public [index](https://github.com/lylechan42/Robot-Agent-Atlas/blob/90bc3c189bc8f3d4acc93b4846155d2a5e3a133a/data/communities.tsv) of 887 papers and reports. Two Uni-MemRSI records refer to one work, leaving 886 unique entries here. The original report link remains available alongside the arXiv paper. StreamingRUA, RUA-Arena, SkydivetoLab and LoopRUA use their arXiv IDs locally. The upstream project's 284 code, data and other resource nodes are excluded from paper counts.

The first edition added 170 other works. The RUA expansion added 26 earlier contributions from 2017–2024. The Simulation revision added eight foundational records outside the RUA collection. The RUA collection comprises the 886 matched works, five further agent studies and these 26 foundations. For example, Voyager and ReAct provide background on tool use and memory. Their inclusion does not imply a physical robot experiment.

The nine RUA clusters follow the upstream research communities. A separate, locally maintained [taxonomy](scripts/taxonomy.json) assigns each record to one of eight primary areas and a single subfield, with an optional secondary contribution. RUA and RDA tags describe roles and can overlap. The broad collection also includes studies with neither role. Search tags remain available across areas.

## Simulation and topic filters

The [Simulation guide](guides/simulation.md) documents the nine groups, seven readings, boundary cases and counts by former group. The default view contains 126 works, including 81 from Simulation & Dynamics and 45 from other areas. It requires a primary contribution to a model, executable scene, simulator runtime, calibration or verification and validation. Each record carries a bilingual explanation. Twelve additional papers have separate simulation evidence linked at a specific section, figure, table or PDF page. They require the component studies switch or a direct link to the study. A primary area, transfer tag, simulated trial or success on hardware never determines collection membership on its own.

The revision kept the original 1,082 records, their grade and RUA assignments, and all 3,332 citation links. It adds 65 citation links with bibliography locators across the eight additions and earlier records. The checks cover selected references. Missing edges are unknown. The two additional scoring audits already in the catalog are public analyses of task predicates. They have a different evidence basis from independent hardware trials.

The primary area follows the main contribution or question tested. An additional contribution may be recorded as a secondary area. Tags support discovery across areas, with ["Locomotion RL" matching both task and method](scripts/taxonomy.json). Some search labels group historical terms. A search match is a reading lead. Check the original method before attributing a specific training algorithm. A validation label indicates that a simulation or hardware experiment or demonstration was identified. This includes mixed setups. It does not establish statistical reliability or transfer success. Unmarked settings are unknown. The evidence annotation is partial.

## Reading priority and evidence

Matched entries initially follow the public reading priorities at the pinned revision. Those 80 S/A selections are joined by 20 additional first reads across robotics. For the additional records we prioritized reusable technical baselines and controlled comparisons across areas. Examples include RMA for online motor adaptation, LM-Nav for grounded navigation, and the pair of SayCan and Code as Policies for action interfaces. The global S+A budget is 100. Reconsider the closest current pick when promoting another study. A paper may remain useful as a specialist reference regardless of priority.

For matched entries, `trace.node` identifies the upstream record, `trace.url` opens the evidence location, and `trace.peer` points to a comparison. The upstream review depth records discovery (L0), abstract or project overview (L1), paper and experimental conditions (L2), implementation or data checks (L3), or independent verification of a particular claim (L4). These are the upstream reviewers' checks. The [original reviews](https://github.com/lylechan42/Robot-Agent-Atlas/blob/90bc3c189bc8f3d4acc93b4846155d2a5e3a133a/data/paper-reviews.tsv) give their reasoning and limitations.

The English and Chinese ideas are new editorial summaries based on public bibliographic records, study descriptions and selected primary sources. The 100 opening selections were checked against their abstracts, reports or project pages. Other entries have varying verification depth. No claim is made of a full-text review or replication of every result. The 56 comparison notes describe a difference and suggest a check. Proposed checks are separate from reported experiments. Earlier Chinese notes are preserved as supplementary text in the source Markdown.

## Links and layout

A citation follows the citing paper to its reference. The 26 new records connect to the catalog through 288 additional links, matched by normalized full titles in arXiv HTML bibliographies, with links to the relevant bibliography entries. Some earlier links lack a direct locator. Versions can change reference numbering. The similarity view uses inverse-frequency-weighted tags, title words and shared references, with a small same-area bonus and up to twelve neighbors per work. Similarity does not establish a citation. The overall layout combines area centers with link forces. Collection and area views group records by primary cluster or subfield.

## Attribution

Thanks to [lylechan42](https://github.com/lylechan42/Robot-Agent-Atlas) for the research index, role annotations, community structure, reading priorities and evidence pointers. See the upstream [sources and reuse statement](https://github.com/lylechan42/Robot-Agent-Atlas/blob/90bc3c189bc8f3d4acc93b4846155d2a5e3a133a/docs/sources.md). This independent reader links to the original analyses. It does not bundle the upstream reader, review prose, vectors, PDFs, code releases or datasets. External works remain subject to their own terms.

For a correction, supply the work ID, a source link and the relevant section, table or reference number.
