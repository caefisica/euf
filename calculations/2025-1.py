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


def mechanics():
    a, g, L, m1, m2, M, t, v, v0, w0, mu, density, radius = positive("a g L m1 m2 M t v v0 w0 mu density radius")

    lifted = density * v * t
    same("mc1", lifted * g + sp.diff(lifted * v, t), density * v * g * t + density * v**2)

    b, p, q, speed = sp.symbols("b p q speed", real=True)
    for version, sign in (("a", 1), ("b", -1)):
        lagrangian = (a * speed + sign * b * q) ** 2
        found = sp.solve(sp.diff(lagrangian, speed) - p, speed)[0]
        same(f"mc3{version}", (p * speed - lagrangian).subs(speed, found), p**2 / (4 * a**2) - sign * b * p * q / a)

    for version, matrix, stated in (
        ("a", [[R(5, 2), R(-3, 2)], [-2, 2]], (R(1, 2), 4)),
        ("b", [[R(8, 5), R(-3, 5)], [R(-4, 5), R(4, 5)]], (R(2, 5), 2)),
    ):
        for found, expected in zip(sorted(sp.Matrix(matrix).eigenvals()), stated, strict=True):
            same(f"mc4{version}", found, expected)

    air, gas, volume = positive("air gas volume")
    same("mc5", (air - gas) * volume * g / (gas * volume * L), (air / gas - 1) * g / L)

    total = M + m1 + m2
    acceleration = m2 * g / m1
    same("mc6a", total * acceleration, m2 / m1 * total * g)
    push = positive("push")
    same("mc6b", push / acceleration - m1 - m2, m1 * push / (m2 * g) - m1 - m2)

    for version, start, slide, rim in (
        ("a", radius * w0, mu * g * t, radius * w0 - 2 * mu * g * t),
        ("b", v0, v0 - mu * g * t, 2 * mu * g * t),
    ):
        meeting = sp.solve(slide - rim, t)[0]
        same(f"mc7{version} time", meeting, start / (3 * mu * g))
        same(f"mc7{version}", slide.subs(t, meeting), start * (R(1, 3) if version == "a" else R(2, 3)))

    for version, inertia, stated in (("a", R(1, 2), R(1, 3)), ("b", R(2, 5), R(5, 14))):
        same(f"mc8{version}", 2 * R(1, 2) / (2 * (inertia + 1)), stated)


for area in (mechanics, thermal):
    area()
