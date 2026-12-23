## Context

For enterprises running **SAP Ariba** (Cloud) alongside **SAP ECC / S/4HANA** (On-Premise), the majority of procurement-blocking incidents happen at the integration layer between the two systems.

> Practical rule: 80% of integration triage time can be saved when the AMS team shares a clear master data flow map and a playbook for recurring CIG / PI-PO errors.

## 1. Core Integration Flows

A typical Ariba landscape connects three primary domains:

| Business Flow | Direction | Key Objects |
| :--- | :--- | :--- |
| **Master Data (SLP)** | ECC ↔ Ariba | Business Partner / Vendor, Bank Data, Tax |
| **Sourcing & Contract** | Ariba → ECC | Outline Agreement, Contract, Pricing |
| **Transactional (P2P)** | Bidirectional | PR, PO, SES / GR, Invoice Status |

## 2. Four-Layer Triage Checklist

When a document fails to sync between Ariba and ERP, inspect systematically from edge to core:

1. **Ariba Integration Monitoring**: Confirm whether the payload left Ariba or failed schema validation.
2. **CIG (Cloud Integration Gateway)**: Review mapping transforms, certificates, and the transaction tracker.
3. **PI / PO & Queues (SMQ1 / SMQ2)**: Catch stuck queues or malformed XML envelopes.
4. **ECC / S/4HANA (SLG1 / WE02 / SRT_MONI)**: Resolve the underlying business rule error (missing Cost Center, blocked Vendor, Purchasing Group mismatch).

```text
Ariba SLP / Sourcing  ──▶  CIG (Mapping)  ──▶  PI/PO  ──▶  ECC / S/4HANA (SLG1 / WE02)
```

## 3. Operational Best Practices

- Maintain a shared **Runbook** mapping recurring error codes to root causes and resolver teams.
- Schedule daily alerts for `Failed` or `Pending` messages breaching SLA thresholds.
- Require an end-to-end CIG regression test whenever custom fields change on the ECC side.
