"""Recalculates the solutions of every paper, or of the papers named as arguments."""

import pathlib
import runpy
import sys

import check

folder = pathlib.Path(__file__).parent
papers = sys.argv[1:] or sorted(path.stem for path in folder.glob("20*.py"))

for paper in papers:
    runpy.run_path(str(folder / f"{paper}.py"))
    print(f"{paper} recalculated")

if check.failures:
    sys.exit("\n".join(check.failures))
