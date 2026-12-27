"""Compares a recalculated result with the one a solution states."""

import sympy as sp

failures = []


def same(question, recalculated, stated):
    """The two expressions are equal for every value of their symbols."""
    record(question, sp.simplify(recalculated - stated) == 0, recalculated, stated)


def near(question, recalculated, stated, tolerance=0.01):
    """The stated number is the recalculated one, rounded."""
    value = float(recalculated)
    record(question, abs(value - stated) <= tolerance * abs(value), value, stated)


def record(question, passed, recalculated, stated):
    if not passed:
        failures.append(f"{question}: recalculated {recalculated}, the solution says {stated}")
