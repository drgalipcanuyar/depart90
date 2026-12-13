DEPART-90: 90-day mortality research calculator

Version 1.0.0 — research software.

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25167372.svg)](https://doi.org/10.5281/zenodo.25167372)

Online calculator: https://drgalipcanuyar.github.io/depart90/

Open `index.html` locally; no installation or external libraries are required. For adults with unresectable stage III or stage IV solid tumors discharged home following an unplanned ED visit. Use information available before discharge. This is a research calculator, not an admission, discharge, or treatment decision tool. Prospective clinical impact has not been established.

Model and verification
The frozen DEPART-90 model uses eight predictors and a score from 0 to 11. The exact risk equation and aggregate verification are documented in `model_info.json` and `VERIFICATION.md`. Run `node test_model.cjs` with Node.js to repeat the mathematical checks. No patient-level data or individual predictions are included. Calculation takes place locally in the browser.

Authorship and citation
Software author and maintainer: Galip Can Uyar, Department of Medical Oncology, Ankara Etlik City Hospital, Ankara, Türkiye (ORCID: https://orcid.org/0000-0002-0698-777X).

The underlying prediction model is the work of the DEPART-90 study investigators. Software authorship does not replace authorship of the scientific study. Please cite the software using `CITATION.cff` and the version-specific Zenodo DOI: [10.5281/zenodo.25167372](https://doi.org/10.5281/zenodo.25167372). The manuscript citation will be added when available.

License and limitations
MIT license; see `LICENSE`. The retrospective model has not undergone prospective clinical impact evaluation. This software is not affiliated with or endorsed by JAMA Network.
