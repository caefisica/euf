"""Recalculates the 2022-1 solutions. fm8, mc4, mq4 and mq7 have no numbers or algebra to test twice."""

import sympy as sp
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    r, a, m, g, k, t = positive("r a m g k t")

    outside, inside = 1 / r**2, r
    for version, n in (("a", 2), ("b", 3)):
        same(f"mc1{version}", outside.subs(r, 1) / outside.subs(r, n), n**2)
        same(f"mc2{version}", inside.subs(r, 1) / inside.subs(r, R(1, n)), n)

    same("mc3a", R(4 * (80 - 40), 10), 16)
    same("mc3b", R(4 * (100 - 50), 10), 20)
    same("mc3a work", 16 * R(80 + 40, 2) * 10, R(4 * (80**2 - 40**2), 2))
    same("mc3b work", 20 * R(100 + 50, 2) * 10, R(4 * (100**2 - 50**2), 2))

    same("mc5a", 1 - 1 / R(5, 3), R(2, 5))
    same("mc5b", 1 - 1 / R(3, 2), R(1, 3))

    v, v0, vc, alpha = positive("v v0 vc alpha")
    same("mc6a", sp.integrate(m / (alpha * (v + vc)), (v, 0, v0)), m / alpha * sp.log((v0 + vc) / vc))
    same("mc6b", sp.integrate(m / (alpha * (v + vc) ** 2), (v, 0, v0)), m * v0 / (alpha * vc * (v0 + vc)))

    phi = sp.Function("phi")(t)
    path = [r * sp.cos(phi), r * sp.sin(phi), a * phi]
    kinetic = m / 2 * sum(sp.diff(coordinate, t) ** 2 for coordinate in path)
    same("mc7", kinetic, m / 2 * (r**2 + a**2) * sp.diff(phi, t) ** 2)

    x = sp.symbols("x")
    force = -10 * x + 100 * x**3
    same("mc8a", sp.integrate(force, (x, 0, R(1, 5))), R(-16, 100))
    same("mc8b", sp.integrate(force, (x, 0, R(1, 10))), R(-475, 10000))


def electromagnetism():
    z, d, a, b, s, V0, K, L, t, q = positive("z d a b s V0 K L t q")
    x = sp.symbols("x")

    charge = K * (1 - sp.exp(-2 * a * z)) - z / d * K * (1 - sp.exp(-2 * a * d))
    for version, potential, start, end in (("a", V0 * (1 + z / d) + charge, V0, 2 * V0), ("b", V0 * z / d + charge, 0, V0)):
        same(f"em1{version} equation", sp.diff(potential, z, 2), -4 * a**2 * K * sp.exp(-2 * a * z))
        same(f"em1{version} at 0", potential.subs(z, 0), start)
        same(f"em1{version} at d", potential.subs(z, d), end)

    disc = 1 - z / sp.sqrt(z**2 + b**2)
    same("em2 field", sp.diff(z * (1 / z - 1 / sp.sqrt(z**2 + s**2)), s), z * s / (z**2 + s**2) ** R(3, 2))
    same("em2a", disc.subs(z, 2 * b / sp.sqrt(5)), R(1, 3))
    same("em2b", disc.subs(z, 3 * b / sp.sqrt(7)), R(1, 4))

    for version, slope, answer in (("a", 3, 6), ("b", 2, 4)):
        flux = sp.integrate(slope * K * t * x * L, (x, 0, 2 * L))
        same(f"em3{version}", sp.diff(flux, t), answer * K * L**3)

    loop = sp.pi * a**2 * b**2 / (2 * (b**2 + d**2) ** R(3, 2))
    same("em4a", loop.subs(d, 2 * b), sp.pi * a**2 / (2 * 5 ** R(3, 2) * b))
    same("em4b", loop.subs(d, 3 * b), sp.pi * a**2 / (2 * 10 ** R(3, 2) * b))

    def energy(charge):
        return charge**2 / (8 * sp.pi * b)

    same("em5a", 2 * energy(q / 2) - energy(q), -(q**2) / (16 * sp.pi * b))
    same("em5b", 2 * energy(0) - energy(q) - energy(-q), -(q**2) / (4 * sp.pi * b))

    X, Y, Z = sp.symbols("X Y Z", real=True)
    position = sp.Matrix([X, Y, Z])
    same("em6a", sp.Matrix([0, 0, 1]).cross(position)[0], -Y)
    same("em6b", sp.Matrix([1, 0, 0]).cross(position)[1], -Z)

    friction, field, volts = positive("friction field volts")
    start = sp.solve(field * d * volts / L * t - friction, t)[0]
    same("em7", start, friction * L / (field * volts * d))

    angle = sp.symbols("angle", real=True)
    plus, minus = sp.Matrix([1, -sp.I]), sp.Matrix([1, sp.I])
    turned = sp.exp(sp.I * angle) * plus, sp.exp(-sp.I * angle) * minus
    for name, wave, stated in (
        ("em8a", (turned[0] + turned[1]) / 2, [sp.cos(angle), sp.sin(angle)]),
        ("em8b", sp.I * (turned[0] - turned[1]) / 2, [-sp.sin(angle), sp.cos(angle)]),
    ):
        for component, expected in zip(wave, stated):
            same(name, component.rewrite(sp.cos), expected)


def thermal():
    T, Ts, Tr, C, M, N, a, V, w, D, E = positive("T Ts Tr C M N a V w D E")
    p = sp.symbols("p")

    same("te1a", 12 * R(1, 2) * 300 / R(1, 10), 18000)
    same("te1b", 12 * R(1, 4) * 150 / R(1, 10), 4500)
    near("te2a", 5.59 / 55.9 * 8.31 * 300, 250)
    near("te2b", 2.8 / 55.9 * 8.31 * 300, 120, tolerance=0.05)

    system = sp.integrate(C / T, (T, Ts, Tr))
    same("te3b", sp.expand_log(system), C * (sp.log(Tr) - sp.log(Ts)))
    same("te3a", system - C * (Tr - Ts) / Tr, C * (sp.log(Tr) - sp.log(Ts) + Ts / Tr - 1))

    near("te4a", 200 * 35 / (0.5 * 15 + 80 + 65), 46)
    near("te4b", 250 * 40 / (0.5 * 15 + 80 + 60), 68)

    low, gap = 40, R(1, 5)
    levels = [n1 + n2 + (gap if n1 == n2 else 0) for n1 in range(12) for n2 in range(12)]
    weights = [sp.exp(-low * level).evalf(30) for level in levels]
    ground, first = sp.exp(-low * gap), 2 * sp.exp(-low)
    near("te5a", sum(weights), float(ground + first), tolerance=1e-9)
    near("te5b", weights[0] / sum(weights), float(ground / (ground + first)), tolerance=1e-9)

    mean = -sp.diff(sp.log(1 + sp.exp(-w * E)), w)
    same("te6a", mean, E / (sp.exp(w * E) + 1))
    same("te6b", sp.limit(mean, w, 0), E / 2)

    cells = V / a
    entropy = cells * sp.log(cells) - N * sp.log(N) - (cells - N) * sp.log(cells - N)
    for name, derivative, stated in (
        ("te7a", sp.diff(entropy, V), sp.log(V / (V - N * a)) / a),
        ("te7b", -sp.diff(entropy, N), -sp.log((V - N * a) / (N * a))),
    ):
        values = {V: 7, N: 2, a: R(3, 2)}
        near(name, derivative.subs(values), float(stated.subs(values)), tolerance=1e-12)

    for steps in (1, 2, 5):
        chances = [(2 * right - steps, sp.binomial(steps, right) * p**right * (1 - p) ** (steps - right)) for right in range(steps + 1)]
        first_moment = sum(place * chance for place, chance in chances)
        second_moment = sum(place**2 * chance for place, chance in chances)
        same("te8a", second_moment, steps + steps * (steps - 1) * (2 * p - 1) ** 2)
        same("te8b", second_moment - first_moment**2, 4 * p * (1 - p) * steps)


def modern():
    light = 3.0e8

    near("fm1a", 100 / sp.sqrt(1 - 0.6**2), 125)
    near("fm1b", 100 / sp.sqrt(1 - 0.8**2), 167)

    for version, beta, stated in (("a", 0.6, 5.5e5), ("b", 0.8, 9.0e5)):
        momentum = 2.0e3 * beta * light / sp.sqrt(1 - beta**2)
        near(f"fm2{version}", 1.0e5 + momentum / (1.0e6 - 2.0e3), stated)

    near("fm3a", 4.0e14 * (1 - 0.6) / (1 + 0.6), 1.0e14)
    near("fm3b", 5.0e14 * (1 - 0.5) / (1 + 0.5), 1.7e14, tolerance=0.03)

    places = sorted(nx**2 + ny**2 for nx in range(1, 6) for ny in range(1, 6) for _ in "ud")
    for version, electrons, ground, excited in (("a", 5, 19, 22), ("b", 3, 9, 12)):
        lowest = places[:electrons]
        same(f"fm4{version} ground", sp.Integer(sum(lowest)), ground)
        cheapest = min(high - low for low in lowest for high in places[electrons:] if high > low)
        same(f"fm4{version}", sp.Integer(sum(lowest) + cheapest), excited)

    peak = 2.898e-3 / 2.73
    near("fm5a", light / peak, 2.83e11)
    near("fm5b", 1240 / (peak * 1e9), 1.17e-3)

    reduced = R(207 * 1836, 207 + 1836) / R(1836, 1837)
    near("fm6a", reduced, 186)
    near("fm6b", 1 / reduced, 1 / 186)

    angle = sp.pi / 180
    near("fm7a", 182 * (sp.sin(30 * angle) / sp.sin(60 * angle)) ** 2, 60.7)
    near("fm7b", 5 * (sp.sin(60 * angle) / sp.sin(30 * angle)) ** 2, 15.0)


def quantum():
    sigma_x, sigma_z = sp.Matrix([[0, 1], [1, 0]]), sp.Matrix([[1, 0], [0, -1]])
    same("mq1a", min((2 * sigma_x + sigma_z).eigenvals()), -sp.sqrt(5))
    same("mq1b", min((3 * sigma_x + sigma_z).eigenvals()), -sp.sqrt(10))

    first = sp.Matrix([1 / sp.sqrt(3), sp.sqrt(R(2, 3)), 0])
    second = sp.Matrix([sp.sqrt(R(2, 3)), -1 / sp.sqrt(3), 0])
    state = sp.Matrix([R(1, 2), -1 / sp.sqrt(2), -R(1, 2)])
    same("mq2a", first[1] ** 2, R(2, 3))
    same("mq2b", second[1] ** 2, R(1, 3))
    same("mq2a without collapse", first.dot(state) ** 2, R(1, 12))
    same("mq2b without collapse", second.dot(state) ** 2, R(2, 3))

    angle, x = sp.symbols("angle x", real=True)
    for name, high in (("mq3a", 2), ("mq3b", 3)):
        amplitude = (sp.exp(-sp.I * angle) - sp.exp(-high * sp.I * angle)) / (2 * sp.sqrt(2))
        chance = sp.expand(amplitude * sp.conjugate(amplitude)).rewrite(sp.cos)
        same(name, chance, (1 - sp.cos((high - 1) * angle)) / 4)

    B, C, hbar, m, w, t = positive("B C hbar m w t")
    wave = x * sp.exp(-B * x**2)
    potential = C + hbar**2 / (2 * m) * sp.diff(wave, x, 2) / wave
    same("mq5", potential, C + hbar**2 / m * (-3 * B + 2 * B**2 * x**2))

    for s in (1, 2, 3):
        scale = sp.sqrt(m * w / hbar)

        def level(n):
            norm = sp.sqrt(scale / (2**n * sp.factorial(n) * sp.sqrt(sp.pi)))
            return norm * sp.hermite(n, scale * x) * sp.exp(-((scale * x) ** 2) / 2)

        element = sp.integrate(sp.expand(level(s - 1) * x * level(s)), (x, -sp.oo, sp.oo))
        position = element * sp.cos(w * t)
        same("mq6a", sp.diff(position, t), -sp.sqrt(s * hbar * w / (2 * m)) * sp.sin(w * t))
        same("mq6b", m * sp.diff(position, t, 2), -sp.sqrt(s * m * hbar * w**3 / 2) * sp.cos(w * t))

    weights = [49, 9, 25, 1]
    same("mq8 Lz", R(9 - 1, sum(weights)), R(2, 21))
    same("mq8 L2", R(2 * (9 + 25 + 1), sum(weights)), R(5, 6))


def wrong_options():
    r, x, V, N, a = positive("r x V N a")

    for version, n, stated in (("a", 2, 4), ("b", 3, 9)):
        same(f"mc2{version} inner mass over r", 1 / ((1 / r**3) / (1 / r)).subs(r, n), stated)
    for version, fast, slow, squares, divided in (("a", 80, 40, 1920, 192), ("b", 100, 50, 3000, 300)):
        difference = 4 * (fast**2 - slow**2)
        same(f"mc3{version} squares over time", R(difference, 10), squares)
        same(f"mc3{version} squares over time squared", R(difference, 100), divided)

    axis_field = 1 - x / sp.sqrt(x**2 + 1)
    for distance, stated in ((4 / sp.sqrt(3), 0.08), (2 / sp.sqrt(3), 0.244), (5 / sp.sqrt(2), 0.04)):
        near(f"em2 field at {distance} R", axis_field.subs(x, distance), stated, 0.06)

    ejected = 2e3 * 3e8 / 1e6
    for beta, with_gamma, without in ((0.6, 5.5e5, 4.6e5), (0.8, 9.0e5, 5.8e5)):
        gamma = 1 / sp.sqrt(1 - beta**2)
        near(f"fm2 at {beta}c", 1e5 + gamma * beta * ejected, with_gamma)
        near(f"fm2 at {beta}c without gamma", 1e5 + beta * ejected, without)
    near("fm2 momentum mc", 1e5 + ejected, 7.0e5)

    near("fm3a classical, one way", 4.0 / 1.6, 2.5)
    near("fm3b classical, one way", 5.0 * 0.5, 2.5)
    near("fm3a both ways at 0.40c", 4.0 * 0.6 / 1.4, 1.7)
    near("fm3b both ways at 0.67c", 5.0 * 0.33 / 1.67, 1.0, 0.02)

    near("fm5a temperature", 2.898e-3 * 28.3e12 / 3e8, 273)
    near("fm5b temperature", 2.898e-3 * 0.12 / 1240e-9, 281)

    near("fm7a without the square", 182 * sp.sqrt(3), 315)
    near("fm7b without the square", 5 / sp.sqrt(3), 2.89)

    for version, tea, grams, stated in (
        ("a", 200, (34, 58, 65, 21), (73, 58, 54, 82)),
        ("b", 250, (37, 55, 49, 29), (76, 66, 69, 81)),
    ):
        for ice, final in zip(grams, stated):
            near(f"te4{version} with {ice} g", (tea * 100 - ice * (80 + 7.5)) / (tea + ice), final)

    hot_atom = 2 * x / (2 * sp.exp(2 * x) + 1)
    same("te6a excited share", sp.limit(hot_atom / (2 * x), x, 0), R(1, 3))
    same("te7a full gas", sp.log((V + N * a) / V).subs(V, N * a), sp.log(2))
    product = (V**2 - (N * a) ** 2) / (N * a) ** 2
    same("te7b extra factor", product / ((V - N * a) / (N * a)), (V + N * a) / (N * a))


for area in (mechanics, electromagnetism, thermal, modern, quantum, wrong_options):
    area()
