## Why Master Data Determines ERP Success

Even a perfectly configured SAP system will underperform if Vendor, Material, BOM, or Contract records are duplicated, incomplete, or inconsistent across business units.

## 1. Three Steps Before Cutover

1. **Profiling & Cleansing**: Detect duplicates (tax ID, vendor name), standardize units of measure (UoM), and align material groups.
2. **Mapping & Validation**: Verify Legacy → SAP crosswalk tables and run multiple dry-run mock loads before cutover weekend.
3. **Reconciliation**: Reconcile record counts, stock quantities, and open PO/PR values between the legacy system and SAP immediately after load.

| Data Domain | Required Reconciliation Check | Sign-off Owner |
| :--- | :--- | :--- |
| **Vendor Master** | Active vendor count, tax IDs, bank accounts | Procurement Lead |
| **Material Master** | Plant views, Valuation Class, UoM conversions | Warehouse / Finance |
| **Open PO / Contract** | Remaining balance not yet GR/IR posted | Procurement & Finance |

## 2. Sustaining Quality Post Go-Live

Embed data validation rules directly into **MDG (Master Data Governance)** or approval workflows from day one so master data quality does not erode over time.
