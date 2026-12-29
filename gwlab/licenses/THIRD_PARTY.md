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
