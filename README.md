# Bell Test Challenge

Tune Alice and Bob’s measurement angles and simulate the CHSH game with entangled qubits. Compare the observed win rates with the classical 75% ceiling.

[Play on SurfingCoder](https://surfingcoder.com/apps/bell-test-challenge/).

![Alice and Bob’s analyzers use the optimal CHSH angles and compare a thousand simulated entangled and classical trials.](preview.webp)

## Model

The simulated pairs start in the Bell state Φ⁺. For real-plane analyzer angles A and B, the probability of equal outcomes is cos²(A − B). The CHSH game uses uniformly random questions, and the classical benchmark always answers with equal bits. The observed CHSH score is computed from the four question-pair correlations as soon as all four have samples. Each setting contributes equally even when their sampled counts differ.

Run the model regression checks with `node --test check.mjs`.

## Run locally

Serve this directory with `python -m http.server 8000` and open `http://localhost:8000/`. The app uses HTML, CSS, JavaScript modules, and SVG and runs offline once served locally.

## Reference

[IBM Quantum Learning on the CHSH game](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/chsh-game)

## Bell trial log

Run several batches and compare observed CHSH scores with their predictions.

Use **Save reading** below the workspace to record up to six results per tab. Name each run, filter unchanged rows or move the last column to the front as a new baseline. Deltas use rounded display values with matching units. Download the full table as an offline HTML report before leaving the page. The report contains your saved text and numbers, so check the contents before sharing. Reloading clears the in-memory notebook.

![Comparison of two readings](docs/notebook.webp)
