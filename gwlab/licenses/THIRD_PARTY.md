# v2.0 third-party and source notice

The v2.0 shell is authored for GWLab. The legacy scientific bundle is carried forward from v1.7.

| Component | Location | Notice |
|---|---|---|
| Three.js and addons | embedded in legacy bundle | retain the upstream license notice present in the source distribution |
| h5wasm 0.11.1 | legacy bundle vendor section | Apache-2.0 notice is retained in the project vendor directory |
| jsfive 0.4.2 | legacy bundle vendor section | retain the license notice shipped with the project |
| GWOSC and public posterior metadata | legacy data catalog | cite the source URLs included in the legacy report and provenance fields |

The v2.0 release does not ship private template banks, private posterior samples, credentials or unpublished data.

## GW150914 waveform reconstruction

The LIGO Scientific Collaboration and the Virgo Collaboration provide the [GWOSC GW150914 release](https://gwosc.org/events/GW150914/) and [GWTC-2.1 v2 parameter estimation data](https://doi.org/10.5281/zenodo.6513631) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). GWLab uses LOSC_4_V2 strain, off-source spectra, and the C01:IMRPhenomXPHM branch of the public nocosmo release. GWLab computed the Welch PSD, whitened comparisons, antenna projections, pointwise signal quantiles, residuals, and single-template matched-filter traces offline. These derived products are available under CC BY 4.0. The reconstruction uses LALSuite and does not imply endorsement or reproduce the full search or parameter-estimation pipeline.

## GW150914 network and three-dimensional viewer

Credit for the event and control inputs belongs to the LIGO Scientific Collaboration and Virgo Collaboration (CC BY 4.0, links above). GWLab derived the coherent fits, residual statistics, constant-Q maps, and individual waveform modes used for the time-synchronized binary illustration from these public inputs. The Q transform uses analytic bi-square frequency windows and a fixed Gaussian-noise energy normalization. Its numerical implementation is independent of GWpy. The scene is illustrative. All numerical products were computed offline.

## KaTeX

KaTeX 0.16.25 produces static formula markup and embedded fonts. See https://github.com/KaTeX/KaTeX.
The MIT License (MIT)

Copyright (c) 2013-2020 Khan Academy and other contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Numerical relativity

Larry Kidder, Harald Pfeiffer, Mark Scheel et al. (SXS Collaboration),
[Binary black-hole simulation SXS:BBH:0305, v1, Lev6](https://doi.org/10.5281/zenodo.1215528),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
GWLab resampled and quantized the apparent-horizon coordinates and fields,
derived finite-radius Weyl-mode traces and projected extrapolated strain modes
for comparison with GW150914. See sources/SOURCES.json for full attribution
and input digests. Calculations and visualizations are adaptations by GWLab.

Additional simulations from the SXS Collaboration are distributed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

- Jonathan Blackman, Larry Kidder, Harald Pfeiffer et al., [SXS:BBH:0180 v1, Lev4](https://doi.org/10.5281/zenodo.1214859).
- Larry Kidder, Harald Pfeiffer, Mark Scheel et al., [SXS:BBH:0306 v1, Lev4](https://doi.org/10.5281/zenodo.1214432).

GWLab derived trajectories, horizon surfaces, curvatures and detector projections
for both comparison runs. For all three runs GWLab reconstructed the quadrupolar
radiation field from 14 finite-radius extraction spheres. See sources/SOURCES.json
for author lists and input checksums. The frozen-metric lensing calculation,
synthetic reference sky and near-zone volume are GWLab models.

## Optical instrument reference

Olaf Hartwig, *Instrumental Modelling and Noise Reduction Algorithms for the
Laser Interferometer Space Antenna*, Leibniz Universität Hannover, 2021,
figures 3.5, 3.6 and 5.1. GWLab created original optical schematics.
