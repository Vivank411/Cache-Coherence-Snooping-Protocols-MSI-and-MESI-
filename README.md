## Introduction

| | |
| :--- | :--- |
| **Discipline** | Computer Science and Engineering |
| **Lab** | Computer Organization and Architecture Virtual Laboratory |
| **Experiment** | Cache Coherence: Snooping Protocols (MSI and MESI) |

### About the Experiment

This Virtual Labs experiment demonstrates cache coherence in shared-memory multiprocessor systems using snooping-based write-invalidate protocols (**MSI** and **MESI**). Students explore cache states, local and snooped bus transitions (`BusRd`, `BusRdX`, `BusUpgr`), cache invalidation, dirty-data intervention/write-back, and the Exclusive-state optimization in MESI, alongside pre-test and post-test assessments.

| | |
| :--- | :--- |
| **Name of Developer** | Vivank Tyagi & Sant Saran Vuppuluri |
| **Institute** | Dayalbagh Educational Institute, Agra |
| **Department** | Electrical Engineering |

### Run Locally

The project has no runtime package dependencies. Use Node.js to build and preview it:

```sh
npm test
npm run build
npm run preview
```

Open the preview URL printed by the server (by default, `http://127.0.0.1:4173/`). The interactive simulator is also available directly at `experiment/simulation/index.html`.

### Repository Layout

- `experiment/`: Virtual Labs learning material, assessments, and the standalone simulation.
- `js/`, `css/`, `assets/`: Main learning interface and its static resources.
- `scripts/`: Build validation and local preview server.
- `pedagogy/`, `storyboard/`, `.github/`: Preserved Virtual Labs documentation and repository workflows.

### Contributors List

| SrNo | Name | Faculty or Student | Department | Institute | Email id |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Vivank Tyagi | Student | Electrical Engineering | Dayalbagh Educational Institute, Agra | |
| 2 | Sant Saran Vuppuluri |  |  | Dayalbagh Educational Institute | |
