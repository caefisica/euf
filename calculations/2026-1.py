"""Recalculates the 2026-1 solutions."""

import sympy as sp
from canonical import average
from check import same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def thermal():
    a, b, v, U, V, N, A, beta, T = positive("a b v U V N A beta T")

    for version, end, ratio, loss in (("a", 6, 5, R(1, 3)), ("b", 8, 7, R(3, 8))):
        work = sp.integrate(T / (v - b), v) + a / v
        done = sp.simplify(work.subs(v, end * b) - work.subs(v, 2 * b))
        same(f"te1{version} work", sp.expand_log(done, force=True), T * sp.log(ratio) - loss * a / b)
        same(f"te1{version} energy", -a / (end * b) + a / (2 * b), loss * a / b)

    for version, entropy, temperature, pressure in (
        ("a", 3 * A * (U * V * N) ** R(1, 3), (U**2 / (V * N)) ** R(1, 3) / A, A * (U * N / V**2) ** R(1, 3)),
        ("b", R(4, 3) * A * (U**3 * V) ** R(1, 4), (U / V) ** R(1, 4) / A, A / 3 * (U / V) ** R(3, 4)),
    ):
        same(f"te2{version} temperature", sp.diff(entropy, U), 1 / temperature)
        same(f"te2{version} pressure", sp.diff(entropy, V), pressure)

    for version, top, taken in (("a", 3, 18), ("b", 2, R(13, 2))):
        corners = [(1, 1), (top, 1), (top, top), (1, top)]
        heats = []
        for (p0, v0), (p1, v1) in zip(corners, corners[1:] + corners[:1]):
            heats.append(R(3, 2) * (p1 * v1 - p0 * v0) + R(p0 + p1, 2) * (v1 - v0))
        same(f"te3{version}", sum(heat for heat in heats if heat > 0), taken)
        same(f"te3{version} work", sum(heats), (top - 1) ** 2)

    first, total = positive("first total")
    for version, moles in (("a", 2), ("b", 3)):
        entropy = moles * sp.log(first) + sp.log(total - first)
        volume = sp.solve(sp.diff(entropy, first), first)[0]
        same(f"te4{version}", volume / (total - volume), moles)

    balls = 6
    chances = sp.Matrix([sp.binomial(balls, inside) / sp.Integer(2) ** balls for inside in range(balls + 1)])
    steps = sp.zeros(balls + 1)
    for inside in range(balls + 1):
        if inside < balls:
            steps[inside + 1, inside] = R(balls - inside, balls)
        if inside > 0:
            steps[inside - 1, inside] = R(inside, balls)
    same("fe1 stationary", sum(abs(change) for change in steps * chances - chances), 0)
    mean = sum(inside * chances[inside] for inside in range(balls + 1))
    same("fe1 mean", mean, R(balls, 2))
    same("fe1 variance", sum(inside**2 * chances[inside] for inside in range(balls + 1)) - mean**2, R(balls, 4))
    q = sp.symbols("q")
    same("fe1 one ball", q * (1 - 1 / N) + (1 - q) / N - R(1, 2), (1 - 2 / N) * (q - R(1, 2)))

    one, two = sp.symbols("one two", real=True)
    weights = 1 + sp.exp(beta * one) + sp.exp(beta * two)
    same("fe2a", average([(0, 0), (-one, 1), (-two, 0)], beta), sp.exp(beta * one) / weights)
    same("fe2b", average([(0, 0), (-one, 0), (-two, 1)], beta), sp.exp(beta * two) / weights)

    power_a, power_b, share = positive("power_a power_b share")
    slope = sp.diff(power_a * sp.log(share) + power_b * sp.log(1 - share), share)
    best = sp.solve(slope, share)[0]
    same("fe3a", best, power_a / (power_a + power_b))
    same("fe3b", 1 - best, power_b / (power_a + power_b))

    for version, copies, limit in (("a", 3, R(3, 4)), ("b", 2, R(2, 3))):
        excited = average([(0, 0)] + [(1, 1)] * copies, beta)
        same(f"fe4{version}", excited, copies * sp.exp(-beta) / (1 + copies * sp.exp(-beta)))
        same(f"fe4{version} hot", sp.limit(excited, beta, 0), limit)


thermal()
