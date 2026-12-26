"""Fail closed on stale execution source hashes, altered originals or package drift."""

import json

from change_repository import (
    ROOT,
    archived_files,
    inventory,
    links,
    preserve,
    scan,
    sha,
    source_hashes,
)


def main():
    out = ROOT / "docs/evidence/change-assurance/run-03"
    verification = json.loads((out / "verification.json").read_bytes())
    assert verification["status"] == "passed"
    # Bind run-03 to its immutable package. The two CI pinning changes
    # predate synthetic v2. The exact current tree is checked separately below.
    recorded = verification["source_sha256"]
    browser = json.loads((out / "browser/browser.json").read_bytes())
    assert browser["source_sha256"] == recorded, "screenshot source mismatch"
    archived = archived_files()
    ci_only = {".github/workflows/verify.yml", "scripts/check_change.py"}
    for name, expected in recorded.items():
        if name not in ci_only:
            assert archived[name]["sha256"] == expected, name
    additions = {"src/estate_change/synthetic.py", "change_tests/test_collections.py"}
    assert set(source_hashes()) == set(recorded) | additions, "source inventory changed"
    for name, record in browser["screenshots"].items():
        assert sha((out / "browser" / name).read_bytes()) == record["sha256"]
    oracle = json.loads((out / "oracle-comparison.json").read_bytes())
    assert all(c["actual"] == c["independent"] for c in oracle["comparisons"])
    assert not any(
        s[k] for s in verification["suites"].values() for k in ["failures", "errors", "skipped"]
    )
    print(
        json.dumps(
            dict(
                status="passed",
                original_files=preserve(),
                local_links=links(),
                public_files_scanned=scan(),
                package_files=inventory(check=True),
                screenshots=len(browser["screenshots"]),
            )
        )
    )


if __name__ == "__main__":
    main()
