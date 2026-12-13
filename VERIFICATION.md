# Technical verification — 1.0.0

Source: final v2 statistical delivery package; full-precision development-cohort refit coefficients from `run_logs/coef_info.json`. Frozen thresholds and points are unchanged from the release candidate.

- Prior private aggregate verification: 992 derived records checked; 0 score mismatches; 0 group mismatches. Maximum absolute probability difference: 3.47e-18.
- Node.js v22.16.0: 384 score combinations passed, including threshold boundaries; 8 invalid inputs rejected. Repeated on the 1.0.0 source.
- The investigator reported that the deployed release candidate returned expected results for three hypothetical scenarios (scores 0, 4 and 11). Repeat these checks on the deployed 1.0.0 source.
- No patient-level records, identifiers, or individual predictions included in the software archive.
- Formal multi-browser and accessibility testing has not been completed. Mathematical verification is not prospective clinical validation.
