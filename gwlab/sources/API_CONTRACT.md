# Controlled inference API contract

The public shell supports static and controlled-api modes. Static mode may show teaching approximations, equal-weight pooled summaries and sample-grid consensus. Controlled mode sends `POST /infer` to a configured endpoint.

Request schema

```json
{"schema":"gwlab.inference.request.v1","event":"GW150914","data_ref":"private://...","template_bank":"private-bank-v1","likelihood":"network-gaussian-calibrated"}
```

Response schema

```json
{"schema":"gwlab.inference.response.v1","level":"strictBayesian","posterior":{"samples_ref":"private://..."},"provenance":{"run_id":"...","code_sha256":"...","data_sha256":"..."}}
```

The frontend does not ship private templates, unpublished data or credentials. A strict response must declare `level` as `strictBayesian` and include run and data provenance.
