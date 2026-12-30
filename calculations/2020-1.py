"""Recalculates the 2020-1 solutions. mc11, mq8, em7, te1 and te4 are arguments, not results to compute."""

import sympy as sp
from check import near, same

R = sp.Rational
HC = 1239.84
ELECTRON_REST = 510.999e3


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    a, b, g, k, m, radius, t, mu, start = positive("a b g k m R t mu v0")
    x = sp.symbols("x", real=True)

    well = a * x**4 / 2 - b * x**2
    bottom = sp.sqrt(b / a)
    same("mc1 balance", well.diff(x).subs(x, bottom), 0)
    same("mc1 frequency", sp.sqrt(well.diff(x, 2).subs(x, bottom) / m), sp.sqrt(4 * b / m))

    speed = b / k * (1 - sp.exp(-k * t))
    same("mc2 motion", speed.diff(t), b - k * speed)
    same("mc2 start", speed.subs(t, 0), 0)

    polar, turn = sp.Function("theta")(t), sp.Function("phi")(t)
    sphere = m * radius**2 / 2 * (polar.diff(t) ** 2 + turn.diff(t) ** 2 * sp.sin(polar) ** 2) - a * radius * sp.cos(polar)
    motion = lambda q: sphere.diff(q) - sphere.diff(q.diff(t)).diff(t)
    bend = m * radius * turn.diff(t) ** 2 * sp.sin(polar) * sp.cos(polar) + a * sp.sin(polar) - m * radius * polar.diff(t, 2)
    twist = 2 * polar.diff(t) * turn.diff(t) * sp.cos(polar) + turn.diff(t, 2) * sp.sin(polar)
    same("mc3, mc9 polar", motion(polar) / radius, bend)
    same("mc3, mc9 azimuth", -motion(turn) / (m * radius**2 * sp.sin(polar)), twist)

    r = positive("r")
    same("mc4", -(b / (3 * r**3)).diff(r), b / r**4)

    quartic = k * r**4 / 4
    spin = sp.sqrt(quartic.diff(r).subs(r, radius) / (m * radius))
    same("mc5 frequency", spin, sp.sqrt(k * radius**2 / m))
    same("mc5 energy", m * (spin * radius) ** 2 / 2 + quartic.subs(r, radius), R(3, 4) * k * radius**4)

    normal, squared, bank = sp.symbols("N v2 theta", positive=True)
    curve = [normal * sp.cos(bank) - m * g, normal * sp.sin(bank) - m * squared / radius]
    same("mc6", sp.solve(curve, [normal, squared], dict=True)[0][squared], g * radius * sp.tan(bank))
    near("mc6 example", sp.sqrt(9.8 * 100 * sp.tan(sp.rad(20))), 19)

    same("mc7", start**2 / (2 * mu * g) / (2 * sp.pi * radius), start**2 / (4 * sp.pi * mu * g * radius))

    push = positive("F")
    same("mc8", m * push / (3 * m), push / 3)

    stop = sp.solve(start - mu * g * t - radius * (mu * m * g * radius / (R(2, 5) * m * radius**2)) * t, t)[0]
    same("mc10 time", stop, 2 * start / (7 * mu * g))
    same("mc10 speed", start - mu * g * stop, R(5, 7) * start)

    path = sp.Piecewise((6, t < 1), (12 - 6 * t, t < 3), (-6, True))
    same("mc12", sp.integrate(path, (t, 1, 4)) / 3, -2)


def quantum():
    a, hbar, m, width, w, t = positive("a hbar m Delta omega t")
    x, p0 = sp.symbols("x p0", real=True)

    energy, height, n = positive("E V n")
    inside = sp.sqrt(2 * m * (energy - height)) / hbar
    resonance = height + n**2 * sp.pi**2 * hbar**2 / (2 * m * a**2)
    same("mq1 resonance", inside.subs(energy, resonance) * a, n * sp.pi)
    transmission_of_barrier()

    first = sp.Matrix([[sp.I, 0], [0, -sp.I]])
    second = sp.Matrix([[0, sp.I], [sp.I, 0]])
    third = sp.Matrix([[0, sp.I], [-sp.I, 0]])
    same("mq2 A", (first.H + first).norm(), 0)
    same("mq2 B", (second.H + second).norm(), 0)
    same("mq2 C", (third.H - third).norm(), 0)
    same("mq2 AB", (first * second - sp.Matrix([[0, -1], [1, 0]])).norm(), 0)
    same("mq2 BC", (second * third - sp.Matrix([[1, 0], [0, -1]])).norm(), 0)

    phase = sp.exp(sp.I * w * t)
    for sign, stated in ((1, sp.cos(w * t) ** 2 / 2), (-1, sp.sin(w * t) ** 2 / 2)):
        amplitude = (phase + sign / phase) / (2 * sp.sqrt(2))
        same("mq3", sp.expand_complex(amplitude * sp.conjugate(amplitude)), stated)

    packet = sp.exp(sp.I * p0 * x / hbar - (x - a) ** 2 / (2 * width**2)) / sp.sqrt(sp.sqrt(sp.pi) * width)
    density = sp.exp(-((x - a) ** 2) / width**2) / (sp.sqrt(sp.pi) * width)
    mean = lambda value: sp.integrate(sp.expand((density * value).subs(x, x + a)), (x, -sp.oo, sp.oo))
    shifted = sp.simplify((-sp.I * hbar * packet.diff(x) - p0 * packet) / packet)
    same("mq4 position", mean(x), a)
    same("mq4 position spread", mean((x - a) ** 2), width**2 / 2)
    same("mq4 momentum", mean(shifted), 0)
    same("mq4 momentum spread", mean(-(shifted**2)), hbar**2 / (2 * width**2))

    lowest = x * sp.exp(-m * w * x**2 / (2 * hbar))
    left = -(hbar**2) / (2 * m) * lowest.diff(x, 2) + m * w**2 * x**2 * lowest / 2
    same("mq5", left / lowest, R(3, 2) * hbar * w)

    weights = [3, 1, -1, 7]
    same("mq6", R(sum(level * c**2 for level, c in enumerate(weights, 1)), sum(c**2 for c in weights)), R(7, 2))

    kept = sp.Matrix([1 / sp.sqrt(6), 1 / sp.sqrt(2)])
    same("mq7 chance", kept.norm() ** 2, R(2, 3))
    same("mq7 state", (kept / kept.norm() - sp.Matrix([R(1, 2), sp.sqrt(3) / 2])).norm(), 0)

    w1, w2 = sp.symbols("omega1 omega2", real=True)
    pair = sp.Matrix([[w1, w2], [w2, w1]])
    same("mq9 even", (pair * sp.Matrix([1, 1]) - (w1 + w2) * sp.Matrix([1, 1])).norm(), 0)
    same("mq9 odd", (pair * sp.Matrix([1, -1]) - (w1 - w2) * sp.Matrix([1, -1])).norm(), 0)


def transmission_of_barrier():
    """Matches the wave at both edges, with hbar = m = 1, and compares with the quoted formula."""
    energy, height, width = 1.7, 1.0, 2.3
    outer, inner = sp.sqrt(2 * energy), sp.sqrt(2 * (energy - height))
    back, right, left, through = sp.symbols("r c d s")
    wave = lambda k: sp.exp(sp.I * k * width)

    edges = [
        1 + back - right - left,
        outer * (1 - back) - inner * (right - left),
        right * wave(inner) + left * wave(-inner) - through,
        inner * (right * wave(inner) - left * wave(-inner)) - outer * through,
    ]
    passed = abs(sp.N(sp.solve(edges, [back, right, left, through])[through])) ** 2
    quoted = 1 / (1 + height**2 * sp.sin(inner * width) ** 2 / (4 * energy * (energy - height)))
    near("mq1 transmission", passed, float(quoted), tolerance=1e-6)


def electromagnetism():
    a, e0, m0, r, radius, rho, t, w = positive("a epsilon0 mu0 r R rho t omega")

    same("em1 inside", rho * sp.pi * r**2 / (2 * sp.pi * r * e0), rho * r / (2 * e0))
    same("em1 outside", rho * sp.pi * radius**2 / (2 * sp.pi * r * e0), rho * radius**2 / (2 * e0 * r))

    tau = positive("tau")
    same("em2 charge", sp.solve(sp.exp(-t / tau) - R(1, 3), t)[0], sp.log(3) * tau)
    same("em2 energy", sp.solve(sp.exp(-2 * t / tau) - R(1, 3), t)[0], sp.log(3) * tau / 2)

    area, turns, current = positive("A n i0")
    same("em3", -(m0 * turns * area * current * sp.cos(w * t)).diff(t), area * w * m0 * current * turns * sp.sin(w * t))

    s = positive("s")
    enclosed = sp.integrate(rho * (1 - s / a) * 4 * sp.pi * s**2, (s, 0, r))
    inside = enclosed / (4 * sp.pi * e0 * r**2)
    outside = enclosed.subs(r, a) / (4 * sp.pi * e0 * r**2)
    centre = sp.integrate(sp.expand(inside), (r, 0, a)) + sp.integrate(outside, (r, a, sp.oo))
    same("em4 field", inside, rho / e0 * (r / 3 - r**2 / (4 * a)))
    same("em4 potential", centre, rho * a**2 / (6 * e0))

    charge, shared, volts = positive("Q q V")
    after = (charge - shared) / (charge / volts)
    same("em5", shared / after, shared / (charge - shared) * charge / volts)

    same("em6", charge**2 / (4 * sp.pi * e0 * (2 * r) ** 2), charge**2 / (16 * sp.pi * e0 * r**2))

    ring = 2.0e-3 * sp.pi * 0.10**2 / 4 * 2 * sp.pi * 5.0
    near("em8 voltage", ring, 4.9e-4)
    near("em8 current", ring / 4.9e-3, 1.0e-1)

    gap, volt = positive("d V0")
    electric = -volt / gap * sp.cos(w * t)
    magnetic = m0 * e0 * sp.pi * r**2 * electric.diff(t) / (2 * sp.pi * r)
    same("em9", magnetic, R(1, 2) * r / gap * m0 * e0 * volt * w * sp.sin(w * t))

    k, top = positive("k B0")
    alpha, x, y, z = sp.symbols("alpha x y z", real=True)
    phase, growth = k * z - w * t, sp.exp(alpha * y)
    field = sp.Matrix([top * growth * sp.sin(phase), 0, 0])
    wave = sp.Matrix([0, -w / k * top * growth * sp.sin(phase), -w * alpha / k**2 * top * growth * sp.cos(phase)])
    curl = sp.Matrix([0, field[0].diff(z), -field[0].diff(y)])
    flow = wave.cross(field) / m0
    same("em10 law", (wave.diff(t) - w**2 / k**2 * curl).applyfunc(sp.simplify).norm(), 0)
    same("em10 Sy", flow[1], -w * alpha / (m0 * k**2) * top**2 * growth**2 * sp.sin(phase) * sp.cos(phase))
    same("em10 Sz", flow[2], w / (m0 * k) * top**2 * growth**2 * sp.sin(phase) ** 2)

    ratio = positive("x")
    same("em11", ratio * m0 / (ratio**2 * m0), 1 / ratio)


def modern():
    c, m, t = positive("c m T")

    near("fm1", HC / (2 * ELECTRON_REST), 1.2e-3, tolerance=0.02)

    v = R(4, 5)
    gamma = 1 / sp.sqrt(1 - v**2)
    momentum, energy = gamma * v, gamma + 1
    same("fm2 speed", momentum / energy, R(5, 8) * v)
    same("fm2 mass", sp.sqrt(energy**2 - momentum**2), 4 / sp.sqrt(3))

    push = positive("F")
    stated = sp.sqrt(1 + (push * t / (m * c)) ** 2) * m * c**2
    same("fm4", stated**2, (m * c**2) ** 2 + (push * t * c) ** 2)

    same("fm5", R(200 * 1800, 200 + 1800), 180)

    angle = sp.symbols("theta", real=True)
    same("fm6", 2 * R(1, 2) - (1 - sp.cos(angle)).subs(angle, sp.pi / 2), 0)

    x = sp.symbols("x", real=True)
    for n in (1, 2, 3, 10):
        middle = 2 * sp.integrate(sp.sin(n * sp.pi * x) ** 2, (x, R(1, 4), R(3, 4)))
        stated = R(1, 2) - (sp.sin(3 * n * sp.pi / 2) - sp.sin(n * sp.pi / 2)) / (2 * n * sp.pi)
        same(f"fm7 n={n}", middle, stated)

    near("fm8", HC**2 / (2 * ELECTRON_REST * 0.4**2), 9.4)

    sun, distance, hot, warm, size = positive("Rs d Ts Tc r")
    balance = hot**4 * sun**2 / distance**2 * sp.pi * size**2 - warm**4 * 4 * sp.pi * size**2
    same("fm9", balance.subs(warm, sp.sqrt(sun / (2 * distance)) * hot), 0)
    near("fm9 example", sp.sqrt(7.0e8 / (2 * 1.5e11)) * 5800, 280)

    near("fm10 work", HC / 400 - 1.0, 2.1)
    near("fm10 energy", HC / 300 - (HC / 400 - 1.0), 2.0, tolerance=0.02)


def heat():
    beta, m, alpha, count = positive("beta m alpha N")

    ratio, outdoors = positive("s T1")
    indoors = outdoors + ratio / 2 - sp.sqrt((ratio / 2) ** 2 + ratio * outdoors)
    same("te2", sp.expand(ratio * indoors - (outdoors - indoors) ** 2), 0)
    same("te2 example", indoors.subs({outdoors: 300, ratio: R(10, 7)}), 280)

    near("te3", 2 ** (-2 / 3), 0.63)
    near("te9", 2 ** (-2 / 5), 0.76)

    near("te5 change", 20 / 0.2, 100)
    near("te5 first", 30 / (0.2 * 50), 3.0)
    near("te5 second", 20 / (0.2 * 20), 5.0)

    states = [(first, second) for first in (-1, 0, 1) for second in (-1, 0, 1) if first + second == 1]
    same("te6", R(1, len(states)), R(1, 2))

    chance = positive("p")
    for total in (3, 8):
        odds = [sp.binomial(total, n) * chance**n * (1 - chance) ** (total - n) for n in range(total + 1)]
        mean = sum(n * odd for n, odd in enumerate(odds))
        square = sum(n**2 * odd for n, odd in enumerate(odds))
        same(f"te7 N={total}", sp.expand(square - mean**2) / sp.expand(mean) ** 2, (1 / chance - 1) / total)

    x, p = sp.symbols("x p", real=True)
    kinetic = sp.integrate(sp.exp(-beta * p**2 / (2 * m)), (p, -sp.oo, sp.oo))
    for power in (2, 4, 6):
        place = 2 * sp.integrate(sp.exp(-beta * alpha * positive("y") ** power), (positive("y"), 0, sp.oo))
        energy = -sp.log(kinetic * place).diff(beta)
        same(f"te8 n={power}", energy * beta, R(1, power) + R(1, 2))
    same("te10", -sp.log(kinetic).diff(beta), 1 / (2 * beta))


def wrong_options():
    """The mistakes behind the wrong options, where they give a number or a formula."""
    a, b, g, k, m, radius, mu, start, t = positive("a b g k m R mu v0 t")
    x = sp.symbols("x", real=True)

    well = a * x**4 / 2 - b * x**2
    same("mc1 zero of U", well.subs(x, sp.sqrt(2 * b / a)), 0)
    same("mc1 top", well.diff(x, 2).subs(x, 0), -2 * b)
    same("mc5 potential as force", sp.sqrt(k * radius**4 / 4 / radius / (m * radius)), sp.sqrt(k * radius**2 / (4 * m)))
    same("mc10 constant speed", sp.solve(R(5, 2) * mu * g * t - start, t)[0], 2 * start / (5 * mu * g))

    near("em2 three time constants", float(sp.exp(-3)), 0.05)
    same("em5 equal conductors", R(1, 2) / (1 + R(1, 2)) * R(1, 2), R(1, 6))

    kept = lambda degrees: R(1, 2) / (R(1, 2) + 1 - sp.cos(sp.rad(degrees)))
    near("fm6 45", float(kept(45)), 0.63)
    near("fm6 135", float(kept(135)), 0.23, tolerance=0.02)
    same("fm6 180", kept(180), R(1, 5))

    for energy, wavelength in ((0.1, 3.9), (1, 1.2), (100, 0.12)):
        near(f"fm8 {energy} eV", HC / (2 * ELECTRON_REST * energy) ** 0.5, wavelength, tolerance=0.03)
    near("fm8 photon", HC / 0.4, 3100)

    outdoors, indoors, ratio = positive("T1 T2 s")
    quadratic = indoors**2 - (2 * outdoors + ratio) * indoors + outdoors**2
    same("te2", sp.expand((outdoors - indoors) ** 2 - ratio * indoors - quadratic), 0)

    first, second = positive("omega1 omega2")
    third_sum = (first + second) / 2 + 2 * (first - second)
    same("mq9 third product", sp.expand((first + second) / 2 * 2 * (first - second)), first**2 - second**2)
    same("mq9 third sum", third_sum - 2 * first, (first - 3 * second) / 2)


mechanics()
electromagnetism()
heat()
modern()
quantum()
wrong_options()
