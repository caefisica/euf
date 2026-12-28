"""Recalculates the 2025-1 solutions. te1 has no numbers or algebra to test twice."""

from itertools import permutations, product

import sympy as sp
from canonical import average
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def thermal():
    T0, t, final, V, V0, r, beta, J = positive("T0 t final V V0 r beta J")

    for version, hot, square in (("a", 2, R(5, 2)), ("b", 3, 5)):
        heat = sum(sp.integrate(t, (t, start, final)) for start in (T0, hot * T0))
        same(f"te2{version}", sp.solve(heat, final)[0], sp.sqrt(square) * T0)

    corner = V0 * r ** R(3, 5)
    same("te3 adiabatic", r * V0 ** R(5, 3), corner ** R(5, 3))
    same("te3a", sp.integrate(1, (V, corner, V0)), V0 * (1 - r ** R(3, 5)))
    same("te3b", R(3, 2) * (V0 - corner) + (V0 - corner), R(5, 2) * V0 * (1 - r ** R(3, 5)))

    for version, hot, stated in (("a", 4, R(25, 16)), ("b", 2, R(9, 8))):
        balance = sp.solve((final - T0) + (final - hot * T0), final)[0]
        entropy = sum(sp.integrate(1 / t, (t, start, balance)) for start in (T0, hot * T0))
        near(f"te4{version}", entropy.subs(T0, 1), float(sp.log(stated)), tolerance=1e-12)

    for version, levels in (("a", 5), ("b", 3)):
        same(f"fe1{version}", sp.Integer(len(list(product(range(levels), repeat=4)))), levels**4)

    paths = set(permutations("RRUU"))
    centre = [path for path in paths if set(path[:2]) == {"R", "U"}]
    corner_first = [path for path in paths if path[:2] == ("U", "U")]
    same("fe2a", R(len(centre), len(paths)), R(2, 3))
    same("fe2b", R(len(corner_first), len(paths)), R(1, 6))

    pairs = list(product((1, -1), repeat=2))
    bottom = 2 * (sp.exp(beta * J) + sp.exp(-beta * J))
    for version, chosen, stated in (("a", (1, 1), sp.exp(beta * J)), ("b", (1, -1), sp.exp(-beta * J))):
        states = [(-J * first * second, int((first, second) == chosen)) for first, second in pairs]
        same(f"fe3{version}", average(states, beta), stated / bottom)

    lower, upper = 4, 7
    ways = sp.binomial(lower + upper, lower)
    same("fe4a", R(sp.binomial(lower + upper, lower + 1), ways), R(upper, lower + 1))
    same("fe4b", R(sp.binomial(lower + upper, lower - 1), ways), R(lower, upper + 1))


thermal()
