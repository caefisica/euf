"""Recalculates the 2025-2 solutions."""

from itertools import combinations, combinations_with_replacement, product

import sympy as sp
from canonical import average
from check import near, same, same_matrix
from states import spin

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def electromagnetism():
    eps, mu, area, D, k1, k2, q, k, r, a, b, V0 = positive("eps mu area D k1 k2 q k r a b V0")
    line, h, I0, H, sigma, rho, t = positive("line h I0 H sigma rho t")
    x, y, alpha, beta, gamma, delta, epsilon = sp.symbols("x y alpha beta gamma delta epsilon", real=True)

    halves = [kappa * eps * area / (D / 2) for kappa in (k1, k2)]
    series = 1 / (1 / halves[0] + 1 / halves[1])
    same("em1a", series, 2 * eps * area / D * k1 * k2 / (k1 + k2))
    same("em1b", series.subs(k2, 1), 2 * eps * area / D * k1 / (k1 + 1))

    plane = alpha * x + beta * sp.exp(gamma * y)
    wave = delta * sp.cos(epsilon * x)
    origin = {x: 0, y: 0}
    same("em2a", (sp.diff(wave, x) - sp.diff(plane, y)).subs(origin), -beta * gamma)
    for found, stated in zip((sp.diff(wave, y), -sp.diff(wave, x), sp.diff(plane, x)), (0, 0, alpha)):
        same("em2b", found.subs(origin), stated)

    for version, growth in (("a", 2), ("b", 3)):
        work = sp.integrate(q * k / x, (x, r, growth * r))
        same(f"em3{version}", sp.expand_log(work, force=True), k * q * sp.log(growth))

    for version, edge, potential in (("a", 2, (2 * a / r - 1) * V0), ("b", 3, (3 * a / r - 1) * V0 / 2)):
        same(f"em4{version} equation", sp.diff(r**2 * sp.diff(potential, r), r), 0)
        same(f"em4{version} inner", potential.subs(r, a), V0)
        same(f"em4{version} outer", potential.subs(r, edge * a), 0)

    same("em5b", line / (2 * sp.pi * eps * r) * 2 * sp.pi * r * h, line * h / eps)

    field = I0 / (2 * sp.pi * rho * H) / sigma
    same("em6a", field.subs(rho, (a + b) / 2), I0 / (sp.pi * (a + b) * H * sigma))
    same("em6b", field.subs(rho, (a + b) / 3), 3 * I0 / (2 * sp.pi * (a + b) * H * sigma))

    charge = sp.Function("charge")(t)
    for version, size in (("a", 1), ("b", area)):
        flux = -charge / (size * eps) * sp.pi * rho**2
        around = mu * eps * sp.diff(flux, t) / (2 * sp.pi * rho)
        same(f"em7{version}", around, -mu * rho / (2 * size) * sp.diff(charge, t))


def thermal():
    V, T, v, t, T0, final, beta, A, J, D = positive("V T v t T0 final beta A J D")

    for version, first, second, stated in (("a", (12, 8), (2, 6), 2), ("b", (16, 8), (2, 10), R(5, 2))):
        work = sum(sp.integrate(1 / V, (V, start, end)) for start, end in (first, second))
        same(f"te1{version}", sp.expand_log(work), sp.expand_log(sp.log(stated)))

    same("te1a mistake only expansion", R(6, 2), 3)
    same("te1a mistake only compression", R(12, 8), R(3, 2))
    same("te1b mistake only compression", R(16, 8), 2)

    # The signs of te2, on an ideal gas: f and g have the curvatures the statement gives.
    free = -T * sp.log(v) - R(3, 2) * T * sp.log(T)
    pressure = -sp.diff(free, v)
    same("te2a heat", -T * sp.diff(free, T, 2), R(3, 2))
    same("te2a compressibility", v * sp.diff(free, v, 2), -v * sp.diff(pressure, v))
    p = positive("p")
    gibbs = T * sp.log(p) - R(5, 2) * T * sp.log(T)
    same("te2b heat", -T * sp.diff(gibbs, T, 2), R(5, 2))
    same("te2b compressibility", -sp.diff(gibbs, p, 2) / sp.diff(gibbs, p), 1 / p)

    def shares(total, second_factor):
        temperature = R(total) / (R(3, 2) * 2 + second_factor * 3)
        return R(3, 2) * 2 * temperature, second_factor * 3 * temperature

    same("te3a first", shares(2100, R(5, 2))[0], 600)
    same("te3a second", shares(2100, R(5, 2))[1], 1500)
    same("te3a mistake 900 temperature", 900 / (R(3, 2) * 2), 300)
    same("te3a mistake 1200 temperature", 1200 / (R(5, 2) * 3), 160)
    near("te3b printed first", shares(1800, R(5, 2))[0], 514)
    near("te3b printed second", shares(1800, R(5, 2))[1], 1286)
    same("te3b official first", shares(1800, R(7, 2))[0], 400)
    same("te3b official second", shares(1800, R(7, 2))[1], 1400)

    for version, hot, stated in (("a", 2, R(9, 8)), ("b", 4, R(25, 16))):
        balance = sp.solve((final - T0) + (final - hot * T0), final)[0]
        entropy = sum(sp.integrate(1 / t, (t, start, balance)) for start in (T0, hot * T0))
        near(f"te4{version}", entropy.subs(T0, 1), float(sp.log(stated)), tolerance=1e-12)

        hot_part, cold_part = {"a": (R(3, 4), R(3, 2)), "b": (R(5, 8), R(5, 2))}[version]
        same(f"te4{version} hot part", balance / (hot * T0), hot_part)
        same(f"te4{version} cold part", balance / T0, cold_part)

    for version, copies in (("a", 3), ("b", 2)):
        states = [(0, 0)] + [(1, 1)] * copies
        same(f"fe1{version}", average(states, beta), copies * sp.exp(-beta) / (1 + copies * sp.exp(-beta)))

    same("fe2a", sp.Integer(10**3 * 10**2), 10**5)
    same("fe2b", sp.Integer(10**2 * 10**5), 10**7)

    phase, time = sp.symbols("phase time", real=True)
    place = A * sp.cos(time + phase)
    mean = sp.integrate(place, (phase, 0, 2 * sp.pi)) / (2 * sp.pi)
    square = sp.integrate(sp.expand_trig(place) ** 2, (phase, 0, 2 * sp.pi)) / (2 * sp.pi)
    same("fe3a", square - mean**2, A**2 / 2)
    same("fe3b", sp.sqrt(sp.simplify(square - mean**2)), A / sp.sqrt(2))

    def ground(anisotropy):
        energies = {pair: -pair[0] * pair[1] + anisotropy * (pair[0] ** 2 + pair[1] ** 2) for pair in product((1, 0, -1), repeat=2)}
        lowest = min(energies.values())
        return sorted(pair for pair, energy in energies.items() if energy == lowest)

    same("fe4a", sp.Integer(ground(R(2, 5)) == [(-1, -1), (1, 1)]), 1)
    same("fe4b", sp.Integer(ground(R(3, 5)) == [(0, 0)]), 1)


def mechanics():
    b, g, G, h, H, k, L, m, M, t, density, radius = positive("b g G h H k L m M t density radius")

    for version, friction, stated, weightless in (("a", 2, R(1, 3), R(1, 2)), ("b", R(3, 2), R(1, 5), R(1, 3))):
        down = friction * sp.cos(sp.pi / 4) - sp.sin(sp.pi / 4)
        up = friction * sp.cos(sp.pi / 4) + sp.sin(sp.pi / 4)
        same(f"mc1{version}", down / up, stated)
        same(f"mc1{version} mistake no weight going up", down / (friction * sp.cos(sp.pi / 4)), weightless)

    mass = 4 * sp.pi * radius**3 * density / 3
    same("mc2a", G * mass / radius**3, 4 * sp.pi * density * G / 3)

    rate = positive("rate")
    period = sp.Function("period")(t)
    energy = R(2, 5) * M * radius**2 * (2 * sp.pi / period) ** 2 / 2
    power = -sp.diff(energy, t).subs(sp.diff(period, t), rate)
    same("mc4a", power, 8 * sp.pi**2 * rate * M * radius**2 / (5 * period**3))
    same("mc4 mistake hollow sphere", power * R(2, 3) / R(2, 5), 8 * sp.pi**2 * rate * M * radius**2 / (3 * period**3))

    along, down = sp.sqrt(2 * g * (H - h)), sp.sqrt(2 * g * h)
    same("mc5a", (along * down / g) ** 2, 4 * (H - h) * h)
    same("mc5b", (down / along) ** 2, h / (H - h))

    same("mc7a", k * b**2 / (M * radius**2 / 2), 2 * k * b**2 / (M * radius**2))
    same("mc7b", k * (L / 2) ** 2 / (M * L**2 / 12), 3 * k / M)
    same("mc7b mistake whole length", k * L**2 / (M * L**2 / 12), 12 * k / M)
    same("mc7b mistake 4k/M", k * (L / 2) ** 2 / (M * L**2 / 16), 4 * k / M)
    same("mc7b mistake mass at the end", k * (L / 2) ** 2 / (M * L**2), k / (4 * M))

    field = sp.Function("field")(t)
    x, y = sp.Function("x")(t), sp.Function("y")(t)
    vx, vy = sp.diff(x, t), sp.diff(y, t)
    lagrangian = m * (vx**2 + vy**2) / 2 + x * vy * field
    px, py = sp.diff(lagrangian, vx), sp.diff(lagrangian, vy)
    same("mc8a", px * vx + py * vy - lagrangian, px**2 / (2 * m) + (py - field * x) ** 2 / (2 * m))
    same("mc8b first", sp.diff(px, t) - sp.diff(lagrangian, x), m * sp.diff(vx, t) - vy * field)
    same("mc8b second", sp.diff(py, t), m * sp.diff(vy, t) + vx * field + x * sp.diff(field, t))


def modern():
    beta = positive("beta")
    for version, start, farther, stated in (("a", R(1, 3), 2, 1 / sp.sqrt(3)), ("b", R(2, 7), 3, R(2, 3))):
        needed = farther**2 * start**2 / (1 - start**2)
        same(f"fm1{version}", sp.solve(beta**2 - needed * (1 - beta**2), beta)[0], stated)

    def reach(speed):
        return speed / sp.sqrt(1 - speed**2)

    same("fm1a mistake 1/sqrt2", 2 * reach(R(1, 3)), 1 / sp.sqrt(2))
    near("fm1a mistake 1/2", reach(R(1, 2)) / reach(R(1, 3)), 1.63, tolerance=0.01)
    same("fm1a mistake 1/sqrt5", reach(1 / sp.sqrt(5)) / reach(R(1, 3)), sp.sqrt(2))
    near("fm1b mistake 3/5", reach(R(3, 5)) / reach(R(2, 7)), 2.5, tolerance=0.05)
    near("fm1b mistake 4/7", reach(R(4, 7)) / reach(R(2, 7)), 2.3, tolerance=0.05)

    A, E, fermi, N = positive("A E fermi N")
    occupied = sp.integrate(A * sp.sqrt(E), (E, 0, fermi))
    same("fm4a", occupied, R(2, 3) * A * fermi ** R(3, 2))
    same("fm4b", occupied.subs(fermi, (3 * N / (2 * A)) ** R(2, 3)), N)

    events = {"a": {"A": (0, 0), "B": (400, 2), "C": (600, 1), "D": (700, 4)}}
    events["b"] = {"A": (0, 0), "B": (600, 1), "C": (400, 2), "D": (700, 4)}
    for version, unreachable in (("a", ("A", "C")), ("b", ("A", "B"))):
        found = [
            (first, second)
            for first, second in product("ABCD", repeat=2)
            if first < second
            and abs(events[version][first][0] - events[version][second][0])
            > 300 * abs(events[version][first][1] - events[version][second][1])
        ]
        same(f"fm6{version}", sp.Integer(found == [unreachable]), 1)

    for version, frequency, work, stated in (("a", 1.0e15, 3, 1.1), ("b", 5.0e14, 1, 1.1)):
        near(f"fm8{version}", 4.14e-15 * frequency - work, stated, tolerance=0.05)


def quantum():
    states = ((0, 0), (1, 0), (0, 1))
    same("mq1a both", R(sum(1 for n, m in states if n + m == 0), 3), R(1, 3))
    same("mq1a first", R(sum(1 for n, m in states if n == 0), 3), R(2, 3))
    same("mq1b both", R(sum(1 for n, m in states if n + m == 1), 3), R(2, 3))
    same("mq1b second", R(sum(1 for n, m in states if m == 1), 3), R(1, 3))

    levels = (-1, 0, 0, 1)
    for question, pairs, stated in (
        ("mq3 distinguishable", product(levels, repeat=2), R(1, 4)),
        ("mq3a fermions", combinations(levels, 2), R(1, 3)),
        ("mq3b bosons", combinations_with_replacement(levels, 2), R(1, 5)),
    ):
        totals = [sum(pair) for pair in pairs]
        same(question, R(totals.count(-1), len(totals)), stated)

    x, y, z = spin(R(1, 2))
    for version, across, stated in (("a", 2, sp.sqrt(5)), ("b", sp.sqrt(2), sp.sqrt(3))):
        energies = (-2 * (across * x + z)).eigenvals()
        same(f"mq5{version}", max(energies), stated)
        same(f"mq5{version} pair", sum(energies), 0)

    coupling = sum((sp.kronecker_product(part, part) for part in (x, y, z)), sp.zeros(4))
    energies = coupling.eigenvals()
    same("mq7 singlet", energies[-R(3, 4)], 1)
    same("mq7 triplet", energies[R(1, 4)], 3)

    for version, corner, state, value in (
        ("a", -1, sp.Matrix([1, -1, 1]), -1),
        ("b", 1, sp.Matrix([1, 1, 1]), 1),
    ):
        observable = sp.Matrix([[0, 1, 0], [1, 0, 0], [0, 0, corner]])
        same_matrix(f"mq8{version}", observable * state, value * state)


for area in (mechanics, electromagnetism, thermal, modern, quantum):
    area()
