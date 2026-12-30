"""Recalculates the 2020-2 solutions. mc6, mq1, mq4, em7 and te3 (i, ii) are arguments, not results to compute."""

import sympy as sp
from check import near, same

R = sp.Rational
HC = 1239.84
ELECTRON_REST = 510.999e3
LIGHT = 2.998e8
HBAR = 1.05457e-34
ELECTRON_MASS = 9.10938e-31


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    a, b, g, k, m, big, length, t, w = positive("a b g k m M L t omega")
    speed_up, tension, normal = sp.symbols("acc T N")

    pulleys = sp.solve([big * g - tension - big * speed_up, 2 * tension - big * g - big * speed_up], [speed_up, tension])
    near("mc1a", pulleys[speed_up].subs(g, 10), 3.3, tolerance=0.02)

    atwood = sp.solve(
        [
            tension - big * g - big * speed_up,
            big * g + normal - tension - big * speed_up,
            m * g - normal - m * speed_up,
        ],
        [speed_up, tension, normal],
    )
    same("mc2a", atwood[normal], m * g * 2 * big / (2 * big + m))

    radius = sp.Function("rho")(t)
    place = [radius * sp.cos(w * t), radius * sp.sin(w * t), k * radius**2]
    kinetic = m / 2 * sum(part.diff(t) ** 2 for part in place)
    moving = radius.diff(t) ** 2 + radius**2 * w**2 + 4 * k**2 * radius**2 * radius.diff(t) ** 2
    same("mc3a", kinetic, m / 2 * moving)

    friction, ball, block, distance = sp.symbols("mu u V d")
    arrival = sp.sqrt(2 * g * length)
    hit = sp.solve([arrival - ball - 2 * block, block - ball - arrival], [ball, block])
    stop = sp.solve(friction * 2 * m * g * distance - m * hit[block] ** 2, distance)[0]
    same("mc4a", stop, 4 * length / (9 * friction))

    x = sp.symbols("x", real=True)
    depth = positive("U0")
    potential = depth * (x / a + a / x)
    same("mc5a balance", potential.diff(x).subs(x, a), 0)
    same("mc5a frequency", potential.diff(x, 2).subs(x, a) / m, 2 * depth / (m * a**2))

    slow, fast = (sp.sqrt(2) - 1) * w, (sp.sqrt(2) + 1) * w
    path = (fast * sp.exp(-slow * t) - slow * sp.exp(-fast * t)) / (fast - slow)
    same("mc7a motion", path.diff(t, 2) + 2 * sp.sqrt(2) * w * path.diff(t) + w**2 * path, 0)
    same("mc7a start", path.subs(t, 0), 1)
    same("mc7a rest", path.diff(t).subs(t, 0), 0)

    turn = sp.Function("phi")(t)
    lagrangian = m / 2 * (2 * radius.diff(t) ** 2 + radius**2 * turn.diff(t) ** 2) - a * radius - b * sp.cos(turn)
    motion = lambda q: lagrangian.diff(q) - lagrangian.diff(q.diff(t)).diff(t)
    same("mc8a radius", motion(radius), m * radius * turn.diff(t) ** 2 - a - 2 * m * radius.diff(t, 2))
    sideways = 2 * m * radius * radius.diff(t) * turn.diff(t) + m * radius**2 * turn.diff(t, 2)
    same("mc8a angle", motion(turn), b * sp.sin(turn) - sideways)


def electromagnetism():
    d, e0, g, length, m, q, r, t = positive("d epsilon0 g l m q r t")

    apart = sp.solve(d / (2 * length) - q**2 / (4 * sp.pi * e0 * m * g * d**2), d)[0]
    same("em1a", apart**3, q**2 * length / (2 * sp.pi * e0 * m * g))

    first, second, d1, d2, sigma = positive("epsilon1 epsilon2 d1 d2 sigma")
    voltage = sigma / first * d1 + sigma / second * d2
    same("em2a", sigma / voltage, first * second / (first * d2 + second * d1))

    x, constant, resistance = positive("x C R")
    flux = sp.integrate(-3 * constant * t * x**2 * length, (x, 0, length))
    same("em3a", -flux.diff(t) / resistance, constant * length**4 / resistance)

    angle, top, big = positive("theta V0 R")
    inside = top * r / big * sp.cos(angle)
    radial = (r**2 * inside.diff(r)).diff(r)
    polar = (sp.sin(angle) * inside.diff(angle)).diff(angle) / sp.sin(angle)
    same("em4a", radial + polar, 0)

    near("em5a", 520 / (4 * 1.30), 100)

    line = positive("lambda")
    image = line / (2 * sp.pi * e0 * 2 * d)
    same("em6a", line * image, line**2 / (4 * sp.pi * e0 * d))

    charge, response = positive("Q chi")
    field = charge / r**2
    same("em8a", -response * field * field.diff(r), 2 * response * charge**2 / r**5)


def heat():
    near("te1a", 40e3 / 18 * 6.022e23, 1.3e27, tolerance=0.05)

    cp, cv, gas, p1, p2, v1, v2 = positive("Cp Cv nR p1 p2 V1 V2")
    released, absorbed = cp * p1 * (v1 - v2) / gas, cv * v2 * (p2 - p1) / gas
    same("te2a", 1 - released / absorbed, 1 - cp / cv * (v1 / v2 - 1) / (p2 / p1 - 1))

    near("te3a", 1 - 273 / 373, 0.27, tolerance=0.02)
    near("te4a", 0.5 * 3.73e-6 * 100**2 / 373, 50e-6)

    x, n, beta, field, kb, temperature = positive("x n beta e kB T")
    ratio = positive("ratio")
    geometric = sp.summation(ratio**n, (n, 0, sp.oo)).args[0][0]
    ladder = sp.exp(-x / 2) * geometric.subs(ratio, sp.exp(-x))
    same("te5a", (sp.simplify(ladder) * 2 * sp.sinh(x / 2)).rewrite(sp.exp), 1)

    energy = -sp.log(2 * sp.cosh(beta * field)).diff(beta).subs(beta, 1 / (kb * temperature))
    peak = field**2 / (kb * temperature**2) * sp.sech(field / (kb * temperature)) ** 2
    same("te6a", (energy.diff(temperature) - peak).rewrite(sp.exp), 0)

    c, h, length, p, z = positive("c h L p z")
    single = 2 * length / h * sp.integrate(sp.exp(-beta * c * p), (p, 0, sp.oo))
    same("te7a", z * single, 2 * z * length / (beta * h * c))

    chance, volt = positive("p v")
    for cells in range(1, 6):
        mean = sum(
            sp.binomial(cells, good) * chance**good * (1 - chance) ** (cells - good) * (good * volt) ** 2
            for good in range(cells + 1)
        )
        same(f"te8a with {cells}", sp.expand(mean), sp.expand((cells * chance + cells * (cells - 1) * chance**2) * volt**2))


def modern():
    near("fm1a", HC / 4, 310)
    near("fm2a", HC / (2 * ELECTRON_REST * 2000) ** 0.5, 0.027, tolerance=0.03)
    near("fm3a uncertainty", (HBAR / 1e-10) ** 2 / (2 * ELECTRON_MASS), 6e-19, tolerance=0.05)
    near("fm3a well", (6.626e-34 / 1e-10) ** 2 / (8 * ELECTRON_MASS), 6e-18, tolerance=0.05)

    r, t, k = sp.symbols("r t k", nonzero=True)
    waves = sp.solve([1 + r - t, k * (1 - r) - sp.sqrt(2) * k * t], [r, t])
    root = sp.sqrt(2)
    same("fm4a", waves[r] ** 2, ((1 - root) / (1 + root)) ** 2)
    same("fm4a sum", waves[r] ** 2 + root * waves[t] ** 2, 1)

    near("fm5a", (1 / (1 - 0.6**2) ** 0.5 - 1) * 0.2 * LIGHT**2, 4.5e15)

    earth = 6e11 / (0.8 * LIGHT)
    near("fm6a earth", earth, 2.5e3)
    near("fm6a particle", earth * (1 - 0.8**2) ** 0.5, 1.5e3)

    push = -sp.Matrix([0, 1, 0]).cross(sp.Matrix([0, 0, -1]))
    same("fm7a", push[0], 1)

    spring, hydrogen = positive("k mH")
    frequency = lambda constant, mass: sp.sqrt(2 * constant / mass)
    same("fm8a", frequency(2 * spring, 14 * hydrogen) / frequency(spring, 15 * hydrogen), sp.sqrt(R(15, 7)))


def quantum():
    delta, lam, hbar, m, sigma, force, t = positive("Delta lambda hbar m sigma F t")
    energy = sp.Matrix([[0, delta, 0], [delta, 0, 0], [0, 0, delta]])
    observable = sp.diag(-lam, 0, lam)
    evolved = (-sp.I * energy * sp.pi / (2 * delta)).exp() * sp.Matrix([1, 0, 0])
    same("mq2a energy", energy[1, 1], 0)
    same("mq2a return", evolved[0], 0)
    same("mq2a commutator", (energy * observable - observable * energy)[1, 0], -lam * delta)

    near("mq3a", -13.6057 / 2, -6.8)

    state = (sp.Matrix([2, sp.I]) + sp.Matrix([sp.I, 2])) / sp.sqrt(10)
    chance = lambda axis: sp.expand(sp.Abs((axis.T * state)[0]) ** 2)
    same("mq5a minus", chance(sp.Matrix([1, -1]) / sp.sqrt(2)), 0)
    same("mq5a plus", chance(sp.Matrix([1, 1]) / sp.sqrt(2)), 1)

    x = sp.symbols("x", real=True)
    spread = sp.I * hbar * t / (2 * m)
    phase = sp.exp(-sp.I * t / hbar * (-force * x + force**2 * t**2 / (6 * m)))
    bell = sp.exp(-((x - force * t**2 / (2 * m)) ** 2) / (4 * (sigma**2 + spread)))
    packet = phase * bell / sp.sqrt(1 + spread / sigma**2)
    motion = sp.I * hbar * packet.diff(t) + hbar**2 / (2 * m) * packet.diff(x, 2) + force * x * packet
    same("mq6a solves V = -Fx", motion / packet, 0)

    y, z = sp.symbols("y z", real=True)
    square = lambda f: -sum(
        sp.expand(turn(turn(f)))
        for turn in (
            lambda f: y * f.diff(z) - z * f.diff(y),
            lambda f: z * f.diff(x) - x * f.diff(z),
            lambda f: x * f.diff(y) - y * f.diff(x),
        )
    )
    same("mq7a", square(z**2), 4 * (3 * z**2 - (x**2 + y**2 + z**2)) / 2)

    vertical, horizontal = sp.Matrix([1, 0]), sp.Matrix([0, 1])
    tilted = (vertical + horizontal) / sp.sqrt(2)
    passes = lambda state, axis: (axis.T * state)[0] ** 2
    same("mq8a A", 500 * passes(vertical, tilted), 250)
    same("mq8a B", 500 * passes(vertical, tilted) * passes(tilted, horizontal), 125)


def wrong_options():
    """The mistakes behind the wrong options, where they give a number or a formula."""
    g, big, m, length, friction = positive("g M m L mu")
    slide = lambda speed: speed**2 / (2 * friction * g)
    arrival = sp.sqrt(2 * g * length)
    same("mc2a one block forgotten", m * (g - m * g / (big + m)), m * big * g / (big + m))
    same("mc4a stuck together", slide(arrival / 3), length / (9 * friction))
    same("mc4a equal masses", slide(arrival), length / friction)

    near("em5a wavelength in air", 520 / 4, 130)
    near("em5a one inversion", 520 / 1.3 / 2, 200)

    for wavelength, energy in ((100, 12.4), (150, 8.3), (200, 6.2), (250, 5.0)):
        near(f"fm1a {wavelength} nm", HC / wavelength, energy)

    for wavelength, energy in ((0.3, 17), (3, 0.17), (30, 0.0017)):
        near(f"fm2a {wavelength} nm", (HC / wavelength) ** 2 / (2 * ELECTRON_REST), energy, tolerance=0.03)
    momentum = HC / 0.003
    near("fm2a 0.003 nm", (momentum**2 + ELECTRON_REST**2) ** 0.5 - ELECTRON_REST, 1.5e5, tolerance=0.04)

    near("fm3a smallest option", 1e-21 / 1.602e-19, 0.006, tolerance=0.05)
    near("fm3a photon", 6.626e-34 * LIGHT / 1e-10, 2e-15)

    root = 2**0.5
    near("fm4a inverted", ((1 + root) / (1 - root)) ** 2, 34)
    near("fm4a last option", 4 * root / (1 + root), 2.3, tolerance=0.02)

    near("fm5a slowest", (2 * 4.5e11 / 0.2) ** 0.5 / LIGHT, 0.007, tolerance=0.02)
    near("fm5a slow", (2 * 4.5e13 / 0.2) ** 0.5 / LIGHT, 0.07, tolerance=0.02)
    near("fm5a rest energies", 4.5e17 / (0.2 * LIGHT**2), 25)
    near("fm6a light", 6e11 / LIGHT, 2.0e3)
    same("fm8a in series", sp.sqrt(R(1, 2) * R(15, 14)), sp.sqrt(R(15, 28)))

    near("te3a", 1 - 273.15 / 373.15, 0.27)

    near("mq3a excited", -13.6057 / 2 / 4, -1.7)
    near("mq3a doubled", -13.6057 * 2, -27.2)


mechanics()
electromagnetism()
heat()
modern()
quantum()
wrong_options()
