"""Collect a separately versioned synthetic scenario without updating the archive."""

import argparse
from pathlib import Path

from estate_change.synthetic import generate


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("work/change-evidence"))
    print(generate(parser.parse_args().output))


if __name__ == "__main__":
    main()
