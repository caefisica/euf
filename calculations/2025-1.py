"""Recalculates the 2025-1 solutions. te1 has no numbers or algebra to test twice."""

from itertools import permutations, product

import sympy as sp
from canonical import average
from check import near, same, same_matrix
from states import mean, spin

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def electromagnetism():
    i1, i2, radius, a, b, eps, r, x, load = positive("i1 i2 radius a b eps r x load")
    R1, R2, V0, B, v, ohms, E0, mu, c, m, q, phi = positive("R1 R2 V0 B v ohms E0 mu c m q phi")
    X, Y, k = sp.symbols("X Y k", real=True)

    for version, part in (("a", 2), ("b", 3)):
        same(f"em1{version}", sp.solve(i1 / radius - i2 / (radius / part), i1)[0], part * i2)

    for version, along, across, stated in (("a", sp.cos, sp.sin, a * b), ("b", sp.sin, sp.cos, -a * b)):
        divergence = sp.diff(a * along(b * X), X) + sp.diff(k * Y * across(b * X), Y)
        same(f"em2{version}", sp.solve(divergence, k)[0], stated)

    inside = a / 3 * (R2**3 - R1**3) + b / 4 * (R2**4 - R1**4)
    charge = sp.integrate((a + b * x) * 4 * sp.pi * x**2, (x, R1, R2))
    same("em3a", charge / (4 * sp.pi * eps * r**2), inside / (eps * r**2))
    same("em3b", -sp.diff(inside / (eps * r), r), inside / (eps * r**2))

    power = E0**2 * load / (load + r) ** 2
    same("em4a", sp.solve(sp.diff(power, load), load)[0], r)
    same("em4b", power.subs(load, r), E0**2 / (4 * r))
    for part, stated in ((2, R(2, 9)), (4, R(4, 25)), (R(1, 2), R(2, 9)), (R(1, 4), R(4, 25))):
        same(f"em4a mistake {part} r", power.subs(load, part * r), stated * E0**2 / r)

    for version, center, total, wall, face in (("a", -6, 18, 6, 2), ("b", -12, 36, 12, 4)):
        same(f"em5{version} wall", -center, wall)
        same(f"em5{version} face", R(total - wall, 6), face)

    speed = sp.sqrt(2 * q * phi / m)
    slope = (m * speed / (q * B)) ** 2 / phi
    same("em6 slope", slope, 2 * m / (q * B**2))
    for version, square, stated in (("a", R(8, 10), 10**6), ("b", R(4, 10), 2 * 10**6)):
        same(f"em6{version}", 2 / (R(1, 2) ** 2 * square / 10**5), stated)

    current = (V0 - a * B * v) / ohms
    for version, part, stated in (("a", 4, R(3, 4)), ("b", 5, R(4, 5))):
        same(f"em7{version}", sp.solve(current - V0 / ohms / part, v)[0], stated * V0 / (a * B))

    pressure = E0**2 / (2 * mu * c) / c
    for version, reflected, stated in (("a", R(8, 10), R(9, 10)), ("b", R(6, 10), R(8, 10))):
        same(f"em8{version}", (1 + reflected) * pressure, stated * E0**2 / (mu * c**2))
    for version, absorbed, stated in (("a", R(2, 10), R(6, 10)), ("b", R(4, 10), R(7, 10))):
        same(f"em8{version} mistake swapped", (1 + absorbed) * pressure, stated * E0**2 / (mu * c**2))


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
    same("fe2 mistake any corner", R(len(paths) - len(centre), len(paths)), R(1, 3))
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

    for version, matrix, trace, determinant in (
        ("a", [[R(5, 2), R(-3, 2)], [-2, 2]], R(9, 2), 2),
        ("b", [[R(8, 5), R(-3, 5)], [R(-4, 5), R(4, 5)]], R(12, 5), R(4, 5)),
    ):
        same(f"mc4{version} trace", sp.Matrix(matrix).trace(), trace)
        same(f"mc4{version} determinant", sp.Matrix(matrix).det(), determinant)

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

    for name, momentum, inertia, stated in (
        ("a mistake half the momentum", R(1, 2), 3, R(1, 6)),
        ("a mistake one disc", 1, R(3, 2), R(2, 3)),
        ("a mistake points", 1, 2, R(1, 2)),
        ("a mistake other inertia", 1, R(5, 3), R(3, 5)),
        ("b mistake one sphere", 1, R(7, 5), R(5, 7)),
        ("b mistake own axis", 1, R(5, 2), R(2, 5)),
        ("b mistake small inertia", 1, R(14, 9), R(9, 14)),
        ("b mistake large inertia", 1, R(7, 2), R(2, 7)),
    ):
        same(f"mc8{name}", momentum / inertia, stated)


def modern():
    c, d, E0, hbar, m, p = positive("c d E0 hbar m p")

    for version, pieces in (("a", 3), ("b", 4)):
        rest = sp.sqrt((E0 / pieces) ** 2 - (p * c) ** 2)
        same(f"fm1{version}", (pieces * rest) ** 2, E0**2 - (pieces * p * c) ** 2)

    inertia = 2 * m * (d / 2) ** 2
    for version, level, stated in (("a", 1, 2), ("b", 2, 6)):
        same(f"fm3{version}", level * (level + 1) * hbar**2 / (2 * inertia), stated * hbar**2 / (m * d**2))

    beta = positive("beta")
    for version, light_years, stated in (("a", 20, 1 / sp.sqrt(2)), ("b", 10, 1 / sp.sqrt(5))):
        found = sp.solve(beta**2 - R(light_years, 20) ** 2 * (1 - beta**2), beta)[0]
        same(f"fm5{version}", found, stated)

    for version, light_years, speed, stated in (
        ("a", 20, sp.sqrt(2) / 5, 67.8),
        ("a", 20, R(3, 5), 26.7),
        ("a", 20, R(4, 5), 15),
        ("b", 10, R(3, 5), 13.3),
        ("b", 10, R(4, 5), 7.5),
    ):
        aboard = light_years / speed * sp.sqrt(1 - speed**2)
        near(f"fm5{version} mistake at {speed} c", aboard, stated)

    for version, speed, stated in (("a", R(3, 5), 4), ("b", R(4, 5), 6)):
        same(f"fm6{version}", 2 * (1 + speed) / sp.sqrt(1 - speed**2), stated)

    for version, threshold, stated in (("a", 300, 0.9), ("b", 400, 1.9)):
        near(f"fm8{version}", 5 - R(1240, threshold), stated, tolerance=0.05)


def quantum():
    w, t = positive("w t")
    position = sp.symbols("x", real=True)

    density = 2 * sp.sin(sp.pi * position) ** 2
    for version, end, stated in (
        ("a", R(1, 4), R(1, 4) - 1 / (2 * sp.pi)),
        ("b", R(3, 4), R(3, 4) + 1 / (2 * sp.pi)),
    ):
        same(f"mq2{version}", sp.integrate(density, (position, 0, end)), stated)

    x, _, _ = spin(R(1, 2))
    up, down = sp.Matrix([1, 0]), sp.Matrix([0, 1])
    for version, state, flipped in (("a", up, down), ("b", down, up)):
        same_matrix(f"mq3{version}", x * state, flipped / 2)
        same(f"mq3{version} mean", mean(x, state), 0)

    for version, limit, levels in (("a", 6, 3), ("b", 3, 2)):
        same(f"mq6{version}", sum(1 for n in range(1, 5) if R(n**2, 2) < limit), levels)

    swap = sp.Matrix([[0, 1], [1, 0]])
    for version, sign in (("a", 1), ("b", -1)):
        state = sp.Matrix([sp.exp(-sp.I * w * t), sign * sp.exp(sp.I * w * t)])
        same(f"mq7{version}", mean(swap, state), sign * sp.cos(2 * w * t))


for area in (mechanics, electromagnetism, thermal, modern, quantum):
    area()
