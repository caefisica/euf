"""Recalculates the 2024-1 solutions."""

from itertools import combinations, combinations_with_replacement, product

import sympy as sp
from canonical import average, partition
from check import near, same
from states import mean, probability, spin

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def electromagnetism():
    V0, a, r, radius, eps, m, e, v0, C, ohms, t = positive("V0 a r radius eps m e v0 C ohms t")
    s1, s2 = positive("s1 s2")
    theta, alpha, beta, gamma, delta = sp.symbols("theta alpha beta gamma delta", real=True)

    for version, wave, electric, stated in (
        ("a", (0, 1, 0), (1, 0, 1), (1, 0, -1)),
        ("b", (1, 0, 0), (0, 1, 1), (0, -1, 1)),
    ):
        for found, expected in zip(sp.Matrix(wave).cross(sp.Matrix(electric)), stated):
            same(f"em1{version}", found, expected)

    inside = V0 * r / a * sp.cos(theta)
    outside = V0 * radius**3 / (a * r**2) * sp.cos(theta)
    for name, potential in (("inside", inside), ("outside", outside)):
        radial = sp.diff(r**2 * sp.diff(potential, r), r) / r**2
        polar = sp.diff(sp.sin(theta) * sp.diff(potential, theta), theta) / (r**2 * sp.sin(theta))
        same(f"em2 Laplace {name}", radial + polar, 0)
        same(f"em2 border {name}", potential.subs(r, radius), V0 * radius / a * sp.cos(theta))
    same("em2a", inside.subs(r, radius / 2), V0 * radius * sp.cos(theta) / (2 * a))
    same("em2b", outside.subs(r, 2 * radius), V0 * radius * sp.cos(theta) / (4 * a))

    # Components along rho, phi and z.
    flow = sp.Matrix([alpha, 0, beta]).cross(sp.Matrix([0, gamma, delta]))
    same("em3a", flow[2], alpha * gamma)
    same("em3b", flow[1], -alpha * delta)

    for version, stretch, answer in (("a", 2, 4), ("b", 3, 9)):
        section = R(1, stretch)
        same(f"em4{version}", stretch / section, answer)

    for version, energy_growth, factor in (("a", 25, 48), ("b", 3, 4)):
        kept = m * v0**2 / 2 * (energy_growth - 1) - e**2 / (4 * sp.pi * eps * r)
        same(f"em5{version}", sp.solve(kept, r)[0], e**2 / (factor * sp.pi * eps * m * v0**2))

    same("em6a", s1 * 4 * sp.pi * radius**2 / (4 * sp.pi * eps * (2 * radius) ** 2), s1 / (4 * eps))
    shells = s1 * 4 * sp.pi * radius**2 + s2 * 4 * sp.pi * (2 * radius) ** 2
    same("em6b", shells / (4 * sp.pi * eps * (3 * radius) ** 2), (s1 + 4 * s2) / (9 * eps))

    charge = C * V0
    same("em7a", charge**2 / (2 * C) + charge**2 / (4 * C), R(3, 4) * C * V0**2)
    same("em7b", charge / C + charge / (2 * C), R(3, 2) * V0)

    left = sp.exp(-t / (ohms * C))
    for version, part, stated in (("a", R(1, 2), sp.log(R(3, 2))), ("b", 1, sp.log(2))):
        same(f"em8{version}", (1 - left - part * left).subs(t, stated * ohms * C), 0)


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


def modern():
    A, c, d, h, hbar, m, t, V0, wavelength = positive("A c d h hbar m t V0 wavelength")

    for version, force, stated in (
        ("a", A * t, A * t**2 * c / sp.sqrt(4 * m**2 * c**2 + A**2 * t**4)),
        ("b", A * t**2, A * t**3 * c / sp.sqrt(9 * m**2 * c**2 + A**2 * t**6)),
    ):
        momentum = sp.integrate(force, t)
        same(f"fm1{version}", momentum * c / sp.sqrt(m**2 * c**2 + momentum**2), stated)

    inertia = 2 * m * (d / 2) ** 2
    same("fm2a", 1 * 2 * hbar**2 / (2 * inertia), 2 * hbar**2 / (m * d**2))

    x = sp.symbols("x", real=True)
    for version, potential, stated in (
        ("a", V0 * sp.tanh(x / d) ** 2, sp.sqrt(2 * V0 / m) / d),
        ("b", -V0 * sp.exp(-(x**2) / (2 * d**2)), sp.sqrt(V0 / m) / d),
    ):
        stiffness = sp.diff(potential, x, 2).subs(x, 0)
        same(f"fm3{version}", sp.sqrt(stiffness / m), stated)

    P, distance, radius, sigma, T = positive("P distance radius sigma T")
    absorbed = P / (4 * sp.pi * distance**2) * sp.pi * radius**2
    emitted = sigma * 4 * sp.pi * radius**2 * T**4
    same("fm4b", sp.solve(absorbed - emitted, P)[0], 16 * sp.pi * sigma * distance**2 * T**4)

    work = R(1240, 500) - R(48, 100)
    for version, light, stated in (("a", 400, 1.1), ("b", 600, 0.07)):
        near(f"fm5{version}", R(1240, light) - work, stated, tolerance=0.06)

    photon, electron = h * c / wavelength, (h / wavelength) ** 2 / (2 * m)
    same("fm6a", electron / photon, h / (2 * m * c * wavelength))

    for version, speed, stated in (("a", 0.5, 0.80), ("b", 0.3, 0.55)):
        near(f"fm7{version}", 2 * speed / (1 + speed**2), stated)

    planck_light = 6.63e-34 * 3.0e8
    near("fm8a", 4e-17 * 500e-9 / planck_light, 100)
    near("fm8b", 50 * planck_light / 450e-9, 2.2e-17)


def quantum():
    u = sp.symbols("u", real=True)
    x, y, z = spin(R(1, 2))
    up, down = sp.Matrix([1, 0]), sp.Matrix([0, 1])

    first, second = 1 + 2 * sp.I, 3 - sp.I
    state = sp.Matrix([first, second])
    norm = sp.expand(first * sp.conjugate(first) + second * sp.conjugate(second))
    cross = sp.expand(first * sp.conjugate(second)) / norm
    same("mq3 z", mean(z, state), R(5 - 10, 2 * 15))
    same("mq3a", mean(x, state), sp.re(cross))
    same("mq3b", mean(y, state), -sp.im(cross))

    same("mq4a", R(4, 10) * R(5, 2) + R(6, 10) * R(7, 2), R(31, 10))
    same("mq4b", R(3, 10) * R(5, 2) + R(7, 10) * R(7, 2), R(32, 10))

    same("mq5a", probability(x, R(1, 2), sp.Matrix([1, -sp.I])), R(1, 2))
    same("mq5b", probability(y, -R(1, 2), sp.Matrix([1, 1])), R(1, 2))

    for version, width, stated in (("a", 2, 8 / (3 * sp.pi)), ("b", 3, 9 / (4 * sp.pi))):
        overlap = sp.integrate(sp.cos(u) * sp.cos(u / width), (u, -sp.pi / 2, sp.pi / 2))
        same(f"mq6{version}", 2 / (sp.pi * sp.sqrt(width)) * overlap, stated)
        if version == "b":
            printed = 9 * sp.sqrt(6) / (8 * sp.pi)
            same("mq6b printed", 2 / (sp.pi * sp.sqrt(2)) * overlap, printed)

    half_turn = (-sp.I * x * sp.pi).exp()
    whole_turn = (-sp.I * x * 2 * sp.pi).exp()
    same("mq8a", probability(z, -R(1, 2), half_turn * up), 1)
    same("mq8b", probability(z, -R(1, 2), whole_turn * down), 1)
    same("mq8b too early", probability(z, -R(1, 2), half_turn * down), 0)


for area in (mechanics, electromagnetism, thermal, modern, quantum):
    area()
