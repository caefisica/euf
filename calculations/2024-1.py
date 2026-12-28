"""Recalculates the 2024-1 solutions."""

from itertools import combinations, combinations_with_replacement, product

import sympy as sp
from canonical import average, partition
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def thermal():
    beta, T, g, h, c = positive("beta T g h c")
    x = sp.symbols("x")

    for version, pressure, volume, line in (("a", 2, 3, 6 - 5 * x), ("b", 4, 2, 8 - 7 * x)):
        same(f"te1{version} left", line.subs(x, 0), pressure * volume)
        same(f"te1{version} right", line.subs(x, 1), 1)

    for version, kept, stated in (("a", R(1, 2), g * h / (2 * c)), ("b", R(1, 3), 2 * g * h / (3 * c))):
        same(f"te2{version}", g * h * (1 - kept) / c, stated)

    for version, watts, stated in (("a", 100, 540000), ("b", 50, 270000)):
        same(f"te3{version}", R(270, 300 - 270) * watts * 600, stated)

    final, t = positive("final t")
    for version, hot, stated in (("a", 2, R(9, 8)), ("b", 3, R(4, 3))):
        balance = sp.solve((final - T) + (final - hot * T), final)[0]
        entropy = sum(sp.integrate(1 / t, (t, start, balance)) for start in (T, hot * T))
        same(f"te4{version}", sp.expand_log(entropy, force=True), sp.expand_log(sp.log(stated)))

    for version, parts in (("a", 3), ("b", 4)):
        molecules = 2 * parts
        chosen = sum(
            R(1, parts) ** inside.count(True) * R(parts - 1, parts) ** inside.count(False)
            for inside in product((True, False), repeat=molecules)
            if inside.count(True) == 2
        )
        ways = sp.factorial(molecules) / (sp.factorial(2) * sp.factorial(molecules - 2))
        same(f"fe1{version}", chosen, ways * R(1, parts) ** 2 * R(parts - 1, parts) ** (molecules - 2))

    fall = sp.exp(-beta)
    five = [sum(levels) for levels in product((0, 1), repeat=5)]
    high = average([(energy, int(energy >= 4)) for energy in five], beta)
    low = average([(energy, int(energy <= 1)) for energy in five], beta)
    same("fe2a", high, (5 * fall**4 + fall**5) / (1 + fall) ** 5)
    same("fe2b", low, (1 + 5 * fall) / (1 + fall) ** 5)

    bosons = [sum(pair) for pair in combinations_with_replacement((0, 1), 2)]
    fermions = [sum(pair) for pair in combinations((0, 1, 2), 2)]
    total = 1 + fall + fall**2
    same("fe3a", average([(energy, energy) for energy in bosons], beta), (fall + 2 * fall**2) / total)
    same("fe3b", average([(energy, energy) for energy in fermions], beta), (1 + 2 * fall + 3 * fall**2) / total)
    same("fe3b partition", partition([(energy, 1) for energy in fermions], beta), fall * total)

    spin = average([(-1, 1), (1, -1)], beta)
    near("fe4a", spin.subs(beta, sp.atanh(R(4, 5))), 0.8, tolerance=1e-9)
    near("fe4b", spin.subs(beta, -sp.atanh(R(1, 5))), -0.2, tolerance=1e-9)


def mechanics():
    g, H, k, L, m, M, radius, v0, x, force = positive("g H k L m M radius v0 x force")

    for version, inertia, stated in (("a", R(2, 3), R(3, 5)), ("b", R(2, 5), R(5, 7))):
        same(f"mc3{version}", 1 / (1 + inertia), stated)

    frequency = 2 * sp.pi / 8
    same("mc4a", 4 / frequency, 16 / sp.pi)
    same("mc4b", 4 * frequency, sp.pi)

    lost = m * v0**2 / 2 - 2 * m * (v0 / 2) ** 2 / 2
    same("mc5a", sp.sqrt(2 * lost / k), sp.sqrt(m * v0**2 / (2 * k)))
    same("mc5b", sp.solve(lost - k * x**2 / 2, v0)[0], sp.sqrt(2 * k * x**2 / m))

    for version, sign in (("a", 1), ("b", -1)):
        total = -k * x + sign * force
        stretch = sp.solve(total.subs(x, sp.Symbol("stretch")), sp.Symbol("stretch"))[0]
        same(f"mc6{version}", stretch, sign * force / k)
        same(f"mc6{version} frequency", sp.sqrt(-sp.diff(total, x) / m), sp.sqrt(k / m))

    pull = positive("pull")
    wave = sp.sqrt(pull / (m / L))
    same("mc7a", wave / (2 * L), sp.sqrt(pull / (m * L)) / 2)
    same("mc7b", wave / (4 * L), sp.sqrt(pull / (m * L)) / 4)

    spin = positive("spin")
    energy = M * (spin * radius) ** 2 / 2 + M * radius**2 / 2 * spin**2 / 2 - M * g * H
    found = sp.solve(energy, spin)[0]
    same("mc8a", found, sp.sqrt(4 * g * H / (3 * radius**2)))
    same("mc8b", found * radius, sp.sqrt(4 * g * H / 3))


for area in (mechanics, thermal):
    area()
