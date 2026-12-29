"""Recalculates the 2023-1 solutions."""

from itertools import product

import sympy as sp
from canonical import average, mean_energy
from check import near, same, same_matrix
from states import lowering, mean, probability, spin

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def electromagnetism():
    q, radius, gap, eps, mu, w, t, area, turns, i0 = positive("q radius gap eps mu w t area turns i0")
    B, v, D0, E0, tau, rho, L, C = positive("B v D0 E0 tau rho L C")
    x, y, alpha, k = sp.symbols("x y alpha k", real=True)

    field = q / (eps * sp.pi * radius**2)
    density = eps * field**2 / 2
    same("em1a", density * sp.pi * radius**2 * gap, q**2 * gap / (2 * sp.pi * eps * radius**2))
    same("em1b", density, q**2 / (2 * eps * sp.pi**2 * radius**4))

    ring = mu * (q * w / (2 * sp.pi)) / (2 * radius)
    same("em2a", ring, mu * w * q / (4 * sp.pi * radius))
    same("em2b", ring.subs(radius, gap / 2), mu * w * q / (2 * sp.pi * gap))

    for version, wave, stated in (("a", sp.cos(w * t), sp.sin(w * t)), ("b", sp.sin(w * t), -sp.cos(w * t))):
        same(f"em3{version}", -sp.diff(mu * turns * i0 * wave * area, t), area * w * mu * i0 * turns * stated)

    for version, size in (("a", 1), ("b", 2)):
        phase = k * y - w * t
        divergence = sp.diff(sp.exp(-alpha * x) * sp.cos(phase), x) + sp.diff(size * sp.exp(-alpha * x) * sp.sin(phase), y)
        same(f"em4{version}", divergence.subs(alpha, size * k), 0)

    charge = q * sp.cos(t / sp.sqrt(L * C))
    same("em5", L * sp.diff(charge, t, 2) + charge / C, 0)

    # The wire is pi D long and gets shorter at 2v.
    diameter = D0 - 2 * v * t / sp.pi
    same("em6", -sp.diff(B * sp.pi * diameter**2 / 4, t), B * v * diameter)

    # Two mistakes, both read at t = 0: one end pulled, and the diameter shrinking at v.
    for name, wrong, stated in (
        ("em6 one end", D0 - v * t / sp.pi, B * v * D0 / 2),
        ("em6 diameter at v", D0 - v * t, sp.pi * B * v * D0 / 2),
    ):
        same(name, -sp.diff(B * sp.pi * wrong**2 / 4, t).subs(t, 0), stated)

    for version, field, stated in (
        ("a", E0 * sp.exp(-t / tau), eps * rho * E0**2 * sp.exp(-2 * t / tau) / (2 * tau)),
        ("b", E0 * sp.cos(w * t), eps * w * rho * E0**2 * sp.sin(w * t) * sp.cos(w * t) / 2),
    ):
        magnetic = mu * eps * rho / 2 * sp.diff(field, t)
        same(f"em7{version}", -field * magnetic / mu, stated)

    # The mean velocity E x B / B^2 points along -y in the first version and along +x in the second.
    for version, electric, drift in (("a", (1, 0, 0), (0, -1, 0)), ("b", (0, 1, 0), (1, 0, 0))):
        for found, stated in zip(sp.Matrix(electric).cross(sp.Matrix([0, 0, 1])), drift):
            same(f"em8{version}", found, stated)


def thermal():
    beta, gap, moment, field, mass, w, x = positive("beta gap moment field mass w x")
    P, V, T, gamma, rho, c = positive("P V T gamma rho c")

    helium = R(5 * 400 * 300, 20000)
    same("te1a", helium / 125 * 1000, 240)
    same("te1b", R(125 * 240, 1000) * 20000 / (400 * 300), 5)

    def litres(coil, difference):
        return R(400 * difference, 20000 * 125) * R(coil) * 1000

    same("te1a without kelvin", litres("5", 31 - 4), R(216, 10))
    for coil, stated in (("0.45", "21.6"), ("0.05", "2.4"), ("12.5", "600")):
        same(f"te1b {coil} kg", litres(coil, 300), R(stated))

    # One mole in units of P0 V0: isochoric to P0/3, isobaric to 3 V0, isothermal back.
    isochoric = R(3, 2) * (R(1, 3) - 1)
    isobaric = R(5, 2) * (R(1, 3) * 3 - R(1, 3))
    volume = positive("volume")
    isothermal = sp.integrate(1 / volume, (volume, 3, 1))
    same("te2 isochoric", isochoric, -1)
    same("te2 isobaric", isobaric, R(5, 3))
    same("te2 isothermal", isothermal, -sp.log(3))
    same("te2 cycle", isochoric + isobaric + isothermal, R(1, 3) * 2 - sp.log(3))

    same("te3", P * gamma * V * T / (rho * V * c * T), gamma * P / (rho * c))

    for version, ratio in (("a", 4), ("b", 2)):
        temperature = positive("temperature")
        entropy = sp.integrate(R(3, 2) / temperature, (temperature, T, ratio * T))
        same(f"te4{version}", sp.expand_log(entropy), R(3, 2) * sp.expand_log(sp.log(ratio)))

    y = beta * moment * field
    ion = [(0, 0), (gap - moment * field, moment), (gap + moment * field, -moment)]
    magnetization = 2 * moment * sp.sinh(y) / (sp.exp(beta * gap) + 2 * sp.cosh(y))
    same("fe1a", average(ion, beta), magnetization.rewrite(sp.exp))
    boost = 2 * sp.exp(-beta * gap)
    energy = boost * (gap * sp.cosh(y) - moment * field * sp.sinh(y)) / (1 + boost * sp.cosh(y))
    same("fe1b", average([(level, level) for level, _ in ion], beta), energy.rewrite(sp.exp))

    for version, power, step in (("a", 2, 3), ("b", 3, 7)):
        levels = [(n**power, n**power) for n in range(1, 7)]
        excess = (average(levels, beta) - 1) / (step * sp.exp(-step * beta))
        near(f"fe2{version}", excess.subs(beta, 6).evalf(200), 1)

    p, q = sp.symbols("p q", real=True)
    kinetic = sp.integrate(sp.exp(-beta * p**2 / (2 * mass)), (p, -sp.oo, sp.oo))
    spring = sp.integrate(sp.exp(-beta * mass * w**2 * q**2 / 2), (q, -sp.oo, sp.oo))
    same("fe3a", mean_energy(kinetic**3, beta), R(3, 2) / beta)
    same("fe3b", mean_energy((kinetic * spring) ** 3, beta), 3 / beta)

    for name, oscillators, highest, stated in (
        ("fe4a", 2, 3, 1 + 2 * x + 3 * x**2 + 4 * x**3),
        ("fe4b", 3, 2, 1 + 3 * x + 6 * x**2),
    ):
        totals = [sum(levels) for levels in product(range(highest + 1), repeat=oscillators)]
        same(name, sum(x**total for total in totals if total <= highest), stated)


def mechanics():
    b, c, g, k, l, m, M, t, v, w, tau, rate = positive("b c g k l m M t v w tau rate")
    x, y = sp.symbols("x y", real=True)

    q = sp.Function("q")(t)
    for version, growth in (("a", 2), ("b", 3)):
        lagrangian = sp.exp(growth * rate * t) * (m * sp.diff(q, t) ** 2 - m * w**2 * q**2) / 2
        equation = sp.diff(sp.diff(lagrangian, sp.diff(q, t)), t) - sp.diff(lagrangian, q)
        damped = sp.diff(q, t, 2) + growth * rate * sp.diff(q, t) + w**2 * q
        same(f"mc1{version}", equation / (m * sp.exp(growth * rate * t)), damped)

    push = positive("push")
    for version, drag in (("a", b), ("b", 2 * b)):
        speed = push / drag * (1 - sp.exp(-drag * t / m))
        same(f"mc2{version}", m * sp.diff(speed, t), push - drag * speed)
        same(f"mc2{version} start", speed.subs(t, 0), 0)

    pulse = sp.integrate(t / tau, (t, 0, tau)) + sp.integrate(2 - t / tau, (t, tau, 2 * tau))
    same("mc3a", m * (4 * v) / pulse, 4 * m * v / tau)
    same("mc3b", 2 * m * (3 * v / 2) / pulse, 3 * m * v / tau)

    same("mc4a", sp.diff(-20 * b * x**3 * y**2, y), sp.diff(-10 * b * x**4 * y, x))
    same("mc4a potential", -sp.diff(5 * b * x**4 * y**2, x), -20 * b * x**3 * y**2)

    top = g * c
    same("mc5", sp.sqrt(m * (top + 4 * g * c) / k), sp.sqrt(5 * m * c * g / k))

    inertia = M * l**2 / 3
    spin = sp.sqrt(M * g * l / inertia)
    same("mc6a", inertia * spin / (m * l), M / m * sp.sqrt(g * l / 3))

    halved = sp.sqrt(M * g * l / 2 / inertia)
    same("mc6 without the half", inertia * halved / (m * l), M / m * sp.sqrt(g * l / 6))
    centred = sp.sqrt(M * g * l / (M * l**2 / 12))
    same("mc6 centred", inertia * centred / (m * l), M / m * sp.sqrt(4 * g * l / 3))
    dropped = sp.sqrt(2 * M * g * l / inertia)
    same("mc6 whole drop", inertia * dropped / (m * l), M / m * sp.sqrt(4 * g * l / 6))

    places = sp.symbols("x1:5", real=True)
    springs = sp.symbols("k1:6", positive=True)
    walls = (0, *places, 0)
    potential = sum(spring * (walls[i + 1] - walls[i]) ** 2 for i, spring in enumerate(springs)) / 2
    x1, x2, x3, x4 = places
    same("mc8a", sp.diff(potential, x2), springs[1] * (x2 - x1) + springs[2] * (x2 - x3))
    same("mc8b", sp.diff(potential, x3), springs[2] * (x3 - x2) + springs[3] * (x3 - x4))


def modern():
    for version, speed, u in (("a", R(3, 5), R(1, 3)), ("b", R(4, 5), R(1, 2))):
        same(f"fm1{version}", (speed - u) / (1 - speed * u), u)
    for version, speed, stated in (("a", 0.6, 0.37), ("b", 0.8, 0.59)):
        near(f"fm1{version} halved", (speed / 2) / (1 - speed**2 / 2), stated, tolerance=0.02)

    for version, energy, stated in (("a", 50, 29.6), ("b", 60, 25.5)):
        near(f"fm2{version}", R(1240, energy) + 2 * 2.4, stated)

    ratio = positive("ratio")
    same("fm3a", sp.solve(2**2 * ratio**4 - 1, ratio)[0], 1 / sp.sqrt(2))
    same("fm3b", sp.solve(ratio**2 * 2**4 - 1, ratio)[0], R(1, 4))

    for version, lifetime, stated in (("a", 3.29e-3, 1.00e-13), ("b", 13.2e-3, 0.25e-13)):
        near(f"fm4{version}", 6.582e-16 / (2 * lifetime), stated)
    for version, lifetime, stated in (("a", 3.29e-3, 6.28e-13), ("b", 13.2e-3, 1.57e-13)):
        near(f"fm4{version} with h", 4.1357e-15 / (2 * lifetime), stated)

    for version, beta, stated in (("a", R(3, 5), 80), ("b", R(4, 5), 45)):
        same(f"fm5{version}", R(18_000, 300_000) / beta * sp.sqrt(1 - beta**2) * 1000, stated)

    for version, fragment, beta, stated in (("a", 3, R(4, 5), 10), ("b", 8, R(3, 5), 20)):
        same(f"fm6{version}", 2 * fragment / sp.sqrt(1 - beta**2), stated)

    j = positive("j")
    beams = 2 * sp.solve(j * (j + 1) - R(15, 4), j)[0] + 1
    same("fm8", beams, 4)


def quantum():
    alpha, beta, w, t = positive("alpha beta w t")

    x, y, z = spin(R(1, 2))
    for version, component in (("a", y), ("b", x)):
        for first in (sp.Matrix([1, 0]), sp.Matrix([0, 1])):
            same(f"mq1{version}", probability(component, R(1, 2), first), R(1, 2))

    same("mq2", R(4**2 - 1, 3**2 - 2**2), 3)

    for j in (R(1, 2), 1, R(3, 2)):
        x, y, z = spin(j)
        energy = alpha * (x**2 + y**2) + beta * z**2
        same_matrix("mq3 I", energy, alpha * j * (j + 1) * sp.eye(z.rows) + (beta - alpha) * z**2)
        same("mq3 II", max(abs(x[row, row]) for row in range(z.rows)), 0)

    state = sp.Matrix([sp.sqrt(2), 1, 1]) / 2
    swap_last = sp.Matrix([[1, 0, 0], [0, 0, 1], [0, 1, 0]])
    swap_first = sp.Matrix([[0, 1, 0], [1, 0, 0], [0, 0, 1]])
    same("mq4a", probability(sp.diag(1, 2, 2), 1, state), R(1, 2))
    same("mq4b", probability(sp.diag(2, 2, 1), 1, state), R(1, 4))
    same("mq4 certain", probability(swap_last, 1, state), 1)
    near("mq4 swap", probability(swap_first, -1, state), 0.02, tolerance=0.1)

    heights = (1, 1, 2, 3, 1)
    total = sum(height**2 for height in heights)
    same("mq5a", R(heights[2] ** 2 + heights[3] ** 2, total), R(13, 16))
    same("mq5b", R(heights[1] ** 2 + heights[2] ** 2, total), R(5, 16))

    same("mq6a", R(3**2 + 1, 3**2 + 1 + 1 + 2**2), R(2, 3))
    same("mq6b", R(4**2 + 2**2, 4**2 + 2**2 + 1 + 2**2), R(4, 5))

    for version, level, stated in (("a", 2, -R(1, 8)), ("b", 3, -R(1, 18))):
        same(f"mq7{version}", -R(1, 2) / level**2, stated)

    a = lowering(3)
    state = sp.Matrix([1, sp.exp(-sp.I * w * t), 0])
    same("mq8a", mean(a + a.H, state), sp.cos(w * t))
    same("mq8b", mean(-sp.I * (a - a.H), state), -sp.sin(w * t))


for area in (mechanics, electromagnetism, thermal, modern, quantum):
    area()
