"use strict";
let data, active;
const $ = (id) => document.getElementById(id);

function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

function badge(state) {
  return el("span", state.replaceAll("_", " "), "badge " + state);
}

function stateCell(state) {
  if (state === "SUPPORTED" || state === "PASS") {
    return el("span", state, "state-inline");
  }
  return badge(state);
}

function detail(title, value) {
  const d = el("details");
  const pre = el("pre", JSON.stringify(value, null, 2));
  pre.tabIndex = 0;
  pre.setAttribute("role", "region");
  pre.setAttribute("aria-label", title);
  d.append(el("summary", title), pre);
  return d;
}

function option(select, value, text) {
  const o = el("option", text);
  o.value = value;
  select.append(o);
}

function setStatus(text, tone) {
  $("status").textContent = text;
  const wrap = $("status-wrap");
  if (wrap) wrap.dataset.state = tone;
}

function renderResults(target, assessment) {
  target.replaceChildren();
  for (const [key, r] of Object.entries(assessment.requirements)) {
    const row = el("tr");
    if (r.state === "UNSUPPORTED") row.className = "row-alert";
    else if (r.state === "UNKNOWN") row.className = "row-warn";
    const name = el("td");
    const before = el("td");
    const after = el("td");
    const proof = el("td");
    name.append(el("strong", r.label), el("div", key, "req-key"));
    before.append(stateCell(r.before));
    after.append(stateCell(r.state));
    proof.append(
      detail("Witness chain", r.witness),
      detail("Typed inputs & source claims", r.inputs),
    );
    row.append(name, before, after, proof);
    target.append(row);
  }
}

function graph() {
  const req = $("requirement").value;
  const facts = data.snapshot.facts;
  const svg = $("graph");
  svg.replaceChildren();
  const positions = new Map();
  const edges = [];
  const layers = [[], [], []];

  function visit(id, depth, ancestors) {
    if (positions.has(id)) return;
    const col = Math.min(depth, 2);
    positions.set(id, col);
    layers[col].push(id);
    if (ancestors.has(id)) return;
    const f = facts["requirement:" + id];
    if (!f || !f.value) return;
    for (const input of f.value.inputs) {
      const edge = facts[input];
      if (!edge?.value) continue;
      const target = edge.value.provider.split(":").slice(1).join(":");
      edges.push([id, target]);
      visit(target, depth + 1, new Set([...ancestors, id]));
    }
  }
  visit(req, 0, new Set());

  const coords = new Map();
  layers.forEach((list, col) =>
    list.forEach((id, i) =>
      coords.set(id, [22 + (2 - col) * 260, 26 + i * 78]),
    ),
  );
  const height = Math.max(250, ...layers.map((l) => l.length * 78 + 44));
  svg.style.height = height + "px";

  function s(tag, attrs, text) {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text) e.textContent = text;
    return e;
  }

  const lines = s("svg", {
    viewBox: `0 0 795 ${height}`,
    "aria-hidden": "true",
  });
  svg.append(lines);
  edges.forEach(([a, b]) => {
    const [x, y] = coords.get(a);
    const [u, v] = coords.get(b);
    lines.append(
      s("line", { x1: x + 112, y1: y + 28, x2: u + 112, y2: v + 28 }),
    );
  });

  for (const [id, [x, y]] of coords) {
    const f =
      facts["system:" + id] ||
      facts["requirement:" + id] ||
      facts["integration:" + id];
    const prefix =
      f?.kind === "system"
        ? "sys:"
        : f?.kind === "integration"
          ? "int:"
          : "req:";
    const state = active.node_states[prefix + id] || "UNKNOWN";
    const g = el("button", undefined, "graph-node " + state);
    g.type = "button";
    g.setAttribute("aria-label", "Inspect " + id);
    g.style.left = x + "px";
    g.style.top = y + "px";
    g.append(el("span", id), el("small", state));
    const inspect = () => {
      svg
        .querySelectorAll(".graph-node.is-selected")
        .forEach((n) => n.classList.remove("is-selected"));
      g.classList.add("is-selected");
      const d = $("node-detail");
      d.replaceChildren(
        el("strong", id, "node-detail-id"),
        el("div", (f?.kind || "Missing evidence") + " · " + state, "node-detail-kind"),
        detail(
          "Authoritative claim & assertion IDs",
          f || {
            state: "UNKNOWN",
            reason: "Declared identity without collected inventory",
          },
        ),
      );
    };
    g.addEventListener("click", inspect);
    svg.append(g);
  }
}

function impact() {
  active = data.versions.find((v) => v.id === $("system").value);
  if (!active) return;
  const a = active.assessment;
  const box = $("impact-summary");
  box.replaceChildren();
  const supported = Object.values(a.requirements).filter(
    (r) => r.state === "SUPPORTED",
  ).length;
  for (const [n, label, cls] of [
    [a.failed_requirements.length, "Unsupported requirements", a.failed_requirements.length ? "sum-err" : ""],
    [a.unknown_requirements.length, "Unknown requirements", a.unknown_requirements.length ? "sum-warn" : ""],
    [supported, "Supported within scope", "sum-ok"],
  ]) {
    const d = el("div", undefined, cls);
    d.append(el("strong", String(n)), el("p", label));
    box.append(d);
  }
  renderResults($("requirements"), a);
  $("requirement").replaceChildren();
  for (const [id, r] of Object.entries(a.requirements)) {
    option($("requirement"), id, r.label);
  }
  graph();
}

function review() {
  const v = data.versions[Number($("proposal").value)];
  const root = $("review");
  root.replaceChildren();

  const split = el("div", undefined, "review-grid");

  const card = el("div", undefined, "panel");
  const head = el("div", undefined, "proposal-header");
  head.append(el("h2", v.proposal.title), badge(v.state));
  card.append(
    head,
    el(
      "p",
      `Revision ${v.revision} · ${v.proposal.change_kind} · Scopes: ${v.proposal.companies.join(" / ")}`,
      "proposal-meta",
    ),
  );

  const gateWrap = el("div", undefined, "table-scroll");
  gateWrap.tabIndex = 0;
  gateWrap.setAttribute("role", "region");
  gateWrap.setAttribute("aria-label", "Change readiness gates");
  const gt = el("table", undefined, "compact-table");
  const ghead = el("thead");
  const ghr = el("tr");
  ["Readiness gate", "Outcome"].forEach((h) => {
    const th = el("th", h);
    th.scope = "col";
    ghr.append(th);
  });
  ghead.append(ghr);
  const gbody = el("tbody");
  for (const [k, value] of Object.entries(v.gates.checks)) {
    const gr = el("tr", undefined, value ? "" : "row-alert");
    const td1 = el("td", k.replaceAll("_", " "));
    const td2 = el("td");
    td2.append(stateCell(value ? "PASS" : "FAIL"));
    gr.append(td1, td2);
    gbody.append(gr);
  }
  gt.append(ghead, gbody);
  gateWrap.append(gt);
  card.append(
    gateWrap,
    detail("Gate findings", v.gates),
    detail("Exact proposed architecture changes", v.proposal.actions),
  );

  const history = el("div", undefined, "panel");
  history.append(el("p", "AUDIT LEDGER", "kicker"), el("h2", "Recorded review history"));
  if (!v.decisions.length) {
    history.append(
      el(
        "p",
        "No decision recorded. Browser visitors cannot submit approvals.",
        "hint",
      ),
    );
  } else {
    for (const d of v.decisions) {
      const item = el("div", undefined, "decision-item");
      item.append(
        badge(d.decision === "ACCEPT" ? "ACCEPTED" : "REJECTED"),
        el("p", d.reason),
        el("p", d.principal + " · " + d.recorded_at, "decision-meta"),
      );
      history.append(item);
    }
  }
  history.append(
    el(
      "p",
      "A new evidence snapshot, expired evidence or a later revision invalidates the current acceptance. Prior decisions remain in the ledger.",
      "hint",
    ),
  );

  split.append(card, history);

  const panel = el("div", undefined, "panel");
  const phead = el("div", undefined, "panel-head");
  phead.append(el("h2", "Requirement outcomes"), el("span", "COUNTERFACTUAL PROOF", "semantics-note"));
  panel.append(phead);
  const wrap = el("div", undefined, "table-scroll");
  wrap.tabIndex = 0;
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", "Proposal requirement outcomes");
  const t = el("table");
  const thead = el("thead");
  const tr = el("tr");
  ["Requirement", "Before", "After", "Proof"].forEach((x) => {
    const th = el("th", x);
    th.scope = "col";
    tr.append(th);
  });
  thead.append(tr);
  const tbody = el("tbody");
  renderResults(tbody, v.assessment);
  t.append(thead, tbody);
  wrap.append(t);
  panel.append(
    wrap,
    detail("Persisted assessment with content identity", v.assessment),
  );
  root.append(split, panel);
}

function evidence() {
  const panel = el("div", undefined, "panel");
  const phead = el("div", undefined, "panel-head");
  phead.append(
    el("h2", "Authoritative source collections"),
    el("span", "COLLECTED REVISIONS", "semantics-note"),
  );
  panel.append(phead);

  const wrap = el("div", undefined, "table-scroll");
  wrap.tabIndex = 0;
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", "Authoritative source collections");
  const t = el("table");
  const thead = el("thead");
  const hr = el("tr");
  ["Source", "Status", "Revision", "Collected (UTC)", "Scope", "Authoritative claim types", "Metadata"].forEach(
    (h) => {
      const th = el("th", h);
      th.scope = "col";
      hr.append(th);
    },
  );
  thead.append(hr);
  const tbody = el("tbody");
  for (const a of data.snapshot.artifacts) {
    const tr = el("tr", undefined, a.status === "complete" ? "" : "row-warn");
    const tdSource = el("td");
    tdSource.append(el("strong", a.source.toUpperCase()));
    const tdStatus = el("td");
    tdStatus.append(a.status === "complete" ? stateCell("SUPPORTED") : badge("UNKNOWN"));
    const tdRev = el("td");
    tdRev.append(el("span", String(a.revision), "mono"));
    const tdAt = el("td");
    tdAt.append(el("span", a.collected_at, "mono"));
    const tdScope = el("td", a.scope.join(" / "));
    const authority = Object.entries(data.snapshot.policy.types)
      .filter(([, v]) => v.sources.includes(a.source))
      .map(([k]) => k)
      .join(", ");
    const tdAuth = el("td", authority);
    const tdMeta = el("td");
    tdMeta.append(detail("Artifact metadata", a));
    tr.append(tdSource, tdStatus, tdRev, tdAt, tdScope, tdAuth, tdMeta);
    tbody.append(tr);
  }
  t.append(thead, tbody);
  wrap.append(t);
  panel.append(wrap);
  $("sources").replaceChildren(panel);

  $("conflicts").replaceChildren();
  for (const [key, f] of Object.entries(data.snapshot.facts)) {
    if (f.state === "UNKNOWN") {
      $("conflicts").append(
        detail(key, {
          ...f,
          assertions: data.snapshot.assertions.filter((a) =>
            f.evidence.includes(a.id),
          ),
        }),
      );
    }
  }
  $("conflicts").append(
    detail(
      "Collection coverage and seasonal exclusions",
      data.snapshot.manifests,
    ),
  );
}

document.querySelectorAll("[data-tab]").forEach((b) =>
  b.addEventListener("click", () => {
    document.body.dataset.view = b.dataset.tab;
    document
      .querySelectorAll(".tab")
      .forEach((s) => (s.hidden = s.id !== b.dataset.tab));
    document
      .querySelectorAll("[data-tab]")
      .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }),
);
$("system").addEventListener("change", impact);
$("requirement").addEventListener("change", graph);
$("proposal").addEventListener("change", review);
$("download").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = el("a");
  a.href = url;
  a.download = "synthetic-estate-record.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

fetch("/api/estate")
  .then((r) => {
    if (!r.ok) throw new Error("unavailable");
    return r.json();
  })
  .then((d) => {
    data = d;
    setStatus(
      `Published snapshot ${d.snapshot.id.slice(0, 16)} · ${d.evidence_current ? "Evidence within review period" : "Evidence expired: all reviews stale"} · immutable source lineage`,
      d.evidence_current ? "ok" : "warn",
    );
    const facts = Object.values(d.snapshot.facts);
    for (const [n, label] of [
      [facts.filter((f) => f.kind === "system").length, "Collected systems"],
      [
        facts.filter((f) => f.kind === "requirement").length,
        "Business requirements",
      ],
      [
        facts.filter((f) => f.state === "UNKNOWN").length,
        "Unresolved fact groups",
      ],
      [
        d.versions.filter((v) => !v.id.startsWith("explore:")).length,
        "Proposal revisions",
      ],
    ]) {
      const c = el("div", undefined, "metric");
      c.append(el("strong", String(n)), el("span", label));
      $("metrics").append(c);
    }
    d.versions.forEach((v, i) => {
      if (v.id.startsWith("explore:")) {
        option(
          $("system"),
          v.id,
          v.proposal.title.replace("Retirement impact: ", ""),
        );
      } else {
        option(
          $("proposal"),
          String(i),
          `${v.proposal.title} · v${v.revision}`,
        );
      }
    });
    $("system").value = "explore:atlas/workbench";
    impact();
    review();
    evidence();
  })
  .catch(() => {
    document.querySelectorAll(".tab").forEach((s) => (s.hidden = true));
    document.querySelectorAll("[data-tab]").forEach((b) => (b.disabled = true));
    $("metrics").replaceChildren();
    setStatus(
      "Evidence unavailable. No readiness conclusion can be established.",
      "err",
    );
  });
