"""Recalculates the 2024-2 solutions."""

from itertools import combinations, combinations_with_replacement

import sympy as sp
from canonical import partition
from check import same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def thermal():
    T0, v0, a, c, gas, V, t, k, m, g, z = positive("T0 v0 a c gas V t k m g z")

    for version, bath, stated in (("a", R(1, 2), 1 - sp.log(2)), ("b", 2, sp.log(2) - R(1, 2))):
        inside = sp.integrate(1 / t, (t, T0, bath * T0))
        reservoir = -(bath * T0 - T0) / (bath * T0)
        same(f"te1{version}", sp.expand_log(inside + reservoir), stated)

    final = positive("final")
    for version, growth, stated in (("a", 2, a / (2 * v0 * gas * c)), ("b", 3, 2 * a / (3 * v0 * gas * c))):
        balance = gas * c * (final - T0) - a / (growth * v0) + a / v0
        same(f"te2{version}", sp.solve(balance, final)[0], T0 - stated)

    for version, growth, stated in (("a", 2, 2 * sp.log(2) - 1), ("b", 3, 3 * sp.log(3) - 2)):
        cycle = sp.integrate(growth / V, (V, 1, growth)) + (1 - growth)
        same(f"te3{version}", cycle, stated)

    gamma, A, P = positive("gamma A P")
    by_pressure = A * P ** ((gamma - 1) / gamma)
    by_volume = A * V ** (1 - gamma)
    same("te4a", sp.diff(by_pressure, P), (gamma - 1) / gamma * by_pressure / P)
    same("te4b", sp.diff(by_volume, V), -(gamma - 1) * by_volume / V)

    q = positive("q")
    for version, ratio, stated in (("a", 1, R(1, 2)), ("b", R(1, 2), R(4, 5))):
        spread = q * (1 - q) - (ratio * q) ** 2
        same(f"fe1{version}", sp.solve(spread, q)[0], stated)

    for version, n, degeneracy, gap in (("a", 3, 9, R(8, 9)), ("b", 2, 4, R(3, 4))):
        states = [(l, projection, spin) for l in range(n) for projection in range(-l, l + 1) for spin in "ud"]
        same(f"fe2{version} degeneracy", R(len(states), 2), degeneracy)
        same(f"fe2{version} gap", 1 - R(1, n**2), gap)

    beta = positive("beta")
    fall = sp.exp(-beta)
    fermions = [(sum(pair), 1) for pair in combinations((0, 1, 2), 2)]
    bosons = [(sum(pair), 1) for pair in combinations_with_replacement((0, 1), 2)]
    same("fe3a", partition(fermions, beta), fall + fall**2 + fall**3)
    same("fe3b", partition(bosons, beta), 1 + fall + fall**2)

    weight = sp.exp(-m * g * z / (k * t))
    height = sp.integrate(z * weight, (z, 0, sp.oo)) / sp.integrate(weight, (z, 0, sp.oo))
    same("fe4a", height, k * t / (m * g))
    same("fe4b", m * g * height, k * t)


thermal()
