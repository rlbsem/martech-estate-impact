# MarTech Estate Impact

**Before retiring a Marketing platform, what depends on it, and what evidence would justify the decision?**

A tool inventory can identify overlapping products. It cannot, by itself, establish whether a campaign workflow can survive a platform change. This repository reconciles architecture evidence, preserves disagreements, and evaluates proposed changes against explicit business requirements.

The demonstration models a fictional enterprise Marketing estate with **24 current systems, 2 proposed replacements, 40 integration claims and 10 business capabilities**. A seemingly replaceable work-management platform supplies the brief and status feed used to create shared campaigns. Retiring it breaks the declared chain from campaign creation to webinar identifiers, follow-up and attribution. Registration remains supported. An annual seasonal dependency remains **Unknown** because its evidence conflicts and its observation window is incomplete.

The estate, source evidence and results are synthetic.

**Business impact:** Help private equity sponsors and enterprise leaders rationalize acquired technology estates without disrupting essential customer, revenue and operational workflows. My professional architecture work includes dependency mapping and consolidation requirements across CRM, operations and finance. This public synthetic implementation identifies which platform changes preserve required capabilities, which would break business processes and where more evidence is needed.

## Enterprise Change Assurance Console

The additive console extends this engine into a governed, multi-company change review: **four company scopes, six change classes, immutable proposal revisions and authenticated PostgreSQL review decisions**. Select a platform, trace its business requirements, compare replacement revisions and inspect the evidence that keeps a proposed change blocked.

![Modernized Enterprise Change Assurance Console — Architectural Blueprint](docs/evidence/console-redesign/after-estate-1440.png)

*Fresh presentation capture of the modernized change-assurance console ([before/after gallery & provenance](docs/evidence/console-redesign/README.md)). Historical acceptance capture preserved byte-for-byte: [run-03 desktop screenshot](docs/evidence/change-assurance/run-03/browser/estate-desktop.png).*

The new synthetic Northstar group is separate from the original 24-system Marketing fixture below. Its Atlas, Boreal and Cinder CRM identities remain distinct; the parent integration fabric is explicitly shared. Repairing a replacement interface can restore modeled support while unresolved ownership and seasonal coverage still prevent acceptance.

- [Launch the real read-only console](docs/change-assurance-operations.md)
- [Architecture, controls and scenario](docs/change-assurance.md)
- [Executed tests, independent comparisons and screenshots](docs/evidence/change-assurance/README.md)
- [Validation scope and limitations](docs/change-assurance-validation.md)

The console reads persisted PostgreSQL assessments using a separate SELECT-only login. Browser visitors cannot approve changes or modify the estate. Review acceptance establishes readiness within the declared synthetic architecture; it does not authorize external retirement or production cutover. Original source, tests, fixtures and historical evidence are preserved.

## Architecture decision at a glance

In the synthetic example, a platform appears redundant until the dependency analysis reveals what actually relies on it:

| Proposed change | What the evaluation finds | Business consequence |
|---|---|---|
| Retire the legacy campaign work-management system | Four business requirements become **Unsupported**; a seasonal campaign remains **Unknown** | Do not approve retirement on inventory overlap alone; shared campaigns, follow-up and attribution would lose required inputs |
| Introduce an incomplete webinar replacement | Three required capabilities remain **Unsupported** | A replacement can cover registration while still failing other campaign requirements |
| Revise the webinar replacement | No identified blockers **within reviewed scope** | The architecture is more defensible, but operational acceptance and incomplete evidence still matter |

**Decision value:** Evidence-backed impact analysis blocks unsafe platform retirement, identifies replacement gaps and protects shared campaigns, follow-up and attribution from hidden dependencies. The public example and its measured assessment results use a fictional technology estate.

```mermaid
%%{init: {"theme":"base","themeVariables":{"background":"#10101D","primaryColor":"#2A2A3D","primaryTextColor":"#F0F0FF","primaryBorderColor":"#7C7CAF","lineColor":"#B8B8FF","textColor":"#F0F0FF","secondaryColor":"#181825","tertiaryColor":"#2E2E45","fontFamily":"IBM Plex Sans, Arial, sans-serif","fontSize":"15px","edgeLabelBackground":"#10101D"}}}%%
%% Requirement witness view, filtered to changed or adverse outcomes. Unchanged supported requirements omitted; see assessment table. See JSON for evidence and truncation limits.
%% Resolved dependency assertion nodes collapsed into edges; exact branches and references remain in JSON.
flowchart TB
  n856d7201943a1c8b["Unresolved dependency: UNKNOWN"]:::UNKNOWN
  nee1c53e8389f8b2c["Brief and status changes: UNSUPPORTED"]:::UNSUPPORTED
  n5132531ff70b8467["Attribute webinar outcomes: UNSUPPORTED"]:::UNSUPPORTED
  nbfd3eb9c2ad381fc["Create shared campaign: UNSUPPORTED"]:::UNSUPPORTED
  n7ba8aa043da7af62["Send webinar follow-up: UNSUPPORTED"]:::UNSUPPORTED
  n9f4810be3d2c627d["Launch annual seasonal campaign: UNKNOWN"]:::UNKNOWN
  n04dbc40eef233770["Establish webinar campaign identifiers: UNSUPPORTED"]:::UNSUPPORTED
  n10bf9295cc995d86["Campaign Work Manager: UNSUPPORTED"]:::UNSUPPORTED
  n5132531ff70b8467 --> n04dbc40eef233770
  nbfd3eb9c2ad381fc --> nee1c53e8389f8b2c
  nbfd3eb9c2ad381fc --> n10bf9295cc995d86
  n7ba8aa043da7af62 --> n04dbc40eef233770
  n9f4810be3d2c627d --> n856d7201943a1c8b
  n04dbc40eef233770 --> nbfd3eb9c2ad381fc
  classDef SUPPORTED fill:#24243A,stroke:#81C5B0,color:#F0F0FF,stroke-width:1.6px
  classDef UNSUPPORTED fill:#2E2E45,stroke:#D98C91,color:#F0F0FF,stroke-width:2px
  classDef UNKNOWN fill:#2E2E45,stroke:#E3BC7F,color:#F0F0FF,stroke-width:2px
```

*Actual generated retirement witness view, reproduced by the PostgreSQL demo. Arrows point from a requirement to its prerequisite. Unsupported and Unknown are distinct; unchanged supported requirements, including registration, are intentionally omitted. [Full assessment, evidence and prerequisites](examples/generated/retire-work-manager-assessment.md).*

## Inspect the result without installing anything

Start with the generated [estate overview](examples/generated/estate-overview.md), [campaign map](examples/generated/campaign-workflow-diagram.md), [retirement assessment](examples/generated/retire-work-manager-assessment.md) and [retirement witness diagram](examples/generated/retire-work-manager-impact-diagram.md). Then compare the [incomplete replacement](examples/generated/replace-webinar-incomplete-assessment.md) with the [revised assessment](examples/generated/replace-webinar-revised-assessment.md), [target architecture](examples/generated/webinar-target-state-diagram.md) and [exact declared diff](examples/generated/target-state-diff.md).

These files are generated by the actual PostgreSQL demo. Matching JSON results, a snapshot and an [evidence index](examples/generated/evidence-index.json) sit alongside them. Use the [8-minute guided walkthrough](docs/demonstration-walkthrough.md) to present the repository without navigating source files.

## How the analysis works

```mermaid
%%{init: {"theme":"base","themeVariables":{"background":"#10101D","primaryColor":"#2A2A3D","primaryTextColor":"#F0F0FF","primaryBorderColor":"#7C7CAF","lineColor":"#B8B8FF","textColor":"#F0F0FF","secondaryColor":"#181825","tertiaryColor":"#2E2E45","fontFamily":"IBM Plex Sans, Arial, sans-serif","fontSize":"15px","edgeLabelBackground":"#10101D"}}}%%
flowchart LR
  A[CSV and JSON evidence] --> B[Validate and resolve explicit identities]
  B --> C[Append-only PostgreSQL assertions]
  C --> D[Review conflicts and collection scope]
  D --> E[Immutable analytical snapshot]
  E --> F[Isolated change proposal]
  F --> G[Three-state requirement evaluation]
  G --> H[Witnesses, residual references and activity gates]
  H --> I[Markdown, JSON and Mermaid]
```

Four distinctions drive the implementation:

- **Connectivity is not dependency.** Integration data flows identify connected systems; only typed requirement inputs establish business dependence.
- **Reachability is not failure.** A connected registration platform can remain supported when another campaign workflow fails.
- **A capability label is not a substitute qualification.** An alternative must have an explicit qualification claim and satisfy any declared interface contract.
- **Missing evidence is not absence.** Stale definitions, conflicting claims, ambiguous identities and incomplete collection remain visible. Zero recent executions do not establish disuse.

### Evidence and uncertainty

Each source assertion retains the source, artifact checksum, collection timestamp, collection scope and source location. A versioned policy admits sources by assertion type; it has no universal source ranking. Conflicts between admissible claims remain disputed until a recorded reviewer decision accepts specific assertion IDs. Assertions are preserved even when rejected. Two aliases resolve to one system through an explicit crosswalk; similarly named Work Manager and Work Review remain distinct.

The demo publishes an unresolved snapshot and then a reviewed snapshot. A product-analytics dependency changes from Unknown to Supported through a retained decision. Work-management accountability remains disputed, and an old personalization integration stays unresolved.

Complete fixture manifests describe a **point-in-time review of declared architecture**, not complete runtime observation. The execution export remains partial. Work management has an incomplete seasonal collection scope; the replacement review cannot be used as evidence that the entire estate has been discovered.

### Requirement semantics

| Group | Supported | Unsupported | Unknown |
|---|---|---|---|
| ALL | All mandatory inputs supported | At least one established mandatory failure | No established failure, but some required evidence unresolved |
| ANY | At least one qualified supported alternative | All candidates definitely fail qualification/support | No support and at least one unresolved candidate |

Optional inputs do not determine mandatory group status. Empty groups do not prove support. The evaluator starts unresolved nodes at Unknown and computes a fixed point: a cycle without an external foundation cannot support itself. Data-flow cycles are permitted. Activity-prerequisite cycles are separately reported as planning contradictions.

The assessment also checks dangling references to retired systems and detects changed requirement outcomes outside the selected scope. A supported alternative alone does not excuse an integration still pointing to a retired endpoint. Witness branches retain evidence references; they are bounded explanations, not minimal cut sets or probabilities.

## Decision-support scope

CMDBs and inventories can supply valuable evidence. This project's purpose is an analytical decision: reconcile heterogeneous claims, preserve conflicts and provenance, qualify coverage, evaluate explicit business requirements in an isolated counterfactual, and explain the outcome through witness paths, alternatives, residual references and change prerequisites. It does not replace an enterprise inventory, discovery service or operating system of record.

## Run locally

Use Python 3.12 and Docker Compose. From this repository directory, create a virtual environment:

```text
python -m venv .venv
```

On Windows PowerShell, activate it with `.venv\Scripts\Activate.ps1`. On macOS/Linux, use `source .venv/bin/activate`. If PowerShell activation is restricted, run the commands below with `.venv\Scripts\python.exe` in place of `python`; changing the machine's execution policy is unnecessary.

```text
python -m pip install -r requirements.lock
python -m pip install --no-build-isolation --no-deps .
docker compose up -d --wait
python scripts/demo.py
python scripts/verify.py
```

Both scripts apply the idempotent SQL migration automatically. Defaults match Compose; no secret or `.env` setup is needed for the synthetic loopback-only demo. An existing PostgreSQL instance can be selected using `ESTATE_DATABASE_URL`; see [.env.example](.env.example) and [operations](docs/operations.md). There is no SQLite fallback. Verification creates and drops only its own randomly named test schema; use a dedicated demo database.

## Observed verification

Local verification used **Windows, Python 3.12.14 and native PostgreSQL 17.11**. The [generated verification report](examples/generated/verification-report.md) records the latest measured test count, failures, skips and implementation fingerprint; [machine-readable evidence](docs/evidence/verification.json) includes source hashes. The suite includes 350 generated bounded graphs checked against an independent recursive reference evaluator, metamorphic changes, transaction rollback, concurrent duplicate imports and end-to-end regeneration.

Docker Compose is supplied but was **not run** in the implementation environment. [GitHub Actions](.github/workflows/verify.yml) provisions PostgreSQL and runs verification; **hosted verification has passed for the published build**. That hosted result is separate from the successful local PostgreSQL run.

## Decisions and limits

Python owns the reasoning; PostgreSQL owns durable evidence and atomic publication. Relational constraints, JSONB payloads and typed SQL views keep provenance inspectable without a graph database. Snapshots and assessments are content-addressed, and assessments bind the exact proposal, policy and implementation fingerprint. A changed input requires a new analytical identity. Read the [architecture](docs/architecture.md), [semantics](docs/model-semantics.md), [storage decision](docs/decisions/relational-storage.md) and [uncertainty decision](docs/decisions/uncertainty-and-claim-boundaries.md).

Structured dependency decisions need deterministic, traceable reasoning. No LLM, embeddings or chat interface is included. Future document extraction could suggest candidate assertions for review; it would not establish architecture truth.

This is a trusted-operator analytical implementation, not an enterprise discovery product or deployment controller. It does not validate vendor APIs, execute workloads, prove runtime compatibility, authorize retirement/cutover, optimize staffing, or claim production usage or realized savings. It includes no production Workato, Salesforce or Snowflake connector. Scale is demonstrated at the fixture and bounded-test sizes; no large-estate performance claim is made. Coverage declarations and acceptance evidence remain human-reviewed inputs. [Discovery method](docs/discovery-method.md) explains how to establish these inputs in an enterprise.

## Relationship to the portfolio

Understand the estate → evaluate architecture choices → preserve migration meaning → govern execution → evaluate intelligent behavior → maintain correct customer state.

This repository supplies the estate and dependency analysis. `martech-stack-economics` evaluates economic choices; `martech-migration-assurance` checks migration meaning; `enterprise-martech-ai-control-plane` governs execution; `enterprise-agent-runtime-evaluation` evaluates intelligent behavior; `temporal-customer-audiences` maintains temporal customer state. These are conceptual boundaries, not implemented integrations or shared runtime dependencies.

## Repository map

```text
src/estate_impact/       Import, identity, evidence, coverage, snapshots and analysis
  importers/            Inventory CSV, orchestration JSON, executions CSV, stewardship JSON
  reporting/            Generated Markdown and Mermaid projections
migrations/             PostgreSQL tables, constraints, immutability triggers and typed views
config/                 Versioned sources, crosswalk and scoped evidence policy
fixtures/synthetic-estate/ Synthetic exports, collection reviews, resolutions and three proposals
examples/generated/    Real demo output: Markdown, JSON, Mermaid and verification report
tests/                  Semantic, PostgreSQL, metamorphic and end-to-end verification
  oracle/               Independently implemented bounded evaluator
scripts/                Demo and verification entry points
docs/                   Architecture, semantics, discovery, operations and demonstration guide
  decisions/            Storage and uncertainty decision records
  evidence/             Actual JUnit and verification records
.github/workflows/     PostgreSQL verification workflow
```

MIT licensed. See [LICENSE](LICENSE).
