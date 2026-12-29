"""Recalculates the 2026-1 solutions."""

import sympy as sp
from canonical import average
from check import near, same, same_matrix
from states import lowering

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def electromagnetism():
    q, Q, eps, mu, c, g, radius, z, line, a, x = positive("q Q eps mu c g radius z line a x")
    E0, B0, w, t, M0, L, C, s0, b, d = positive("E0 B0 w t M0 L C s0 b d")
    theta = sp.symbols("theta", real=True)

    ring = Q * z / (4 * sp.pi * eps * (z**2 + radius**2) ** R(3, 2))
    same("em1a", q * ring.subs(z, radius) / g, q * Q / (8 * sp.sqrt(2) * sp.pi * eps * g * radius**2))
    same("em1b", q * ring.subs(z, radius / 2) / g, q * Q / (5 * sp.sqrt(5) * sp.pi * eps * g * radius**2))

    for version, growth in (("a", 2), ("b", 3)):
        change = -sp.integrate(line / (2 * sp.pi * eps * x), (x, a, growth * a))
        same(f"em2{version}", sp.expand_log(change, force=True), -line / (2 * sp.pi * eps) * sp.log(growth))

    for version, edge, stated in (("a", sp.pi / 4, sp.sqrt(2) / 2), ("b", sp.pi / 6, sp.sqrt(3) / 2)):
        solid = 2 * sp.pi * sp.integrate(sp.sin(theta), (theta, 0, edge))
        same(f"em3{version}", Q / (4 * sp.pi * eps) * solid, Q / (2 * eps) * (1 - stated))

    mean = sp.integrate(sp.cos(w * t) ** 2, (t, 0, 2 * sp.pi / w)) * w / (2 * sp.pi)
    same("em4a", E0 * E0 / c / mu * mean, E0**2 / (2 * c * mu))
    same("em4b", c * B0 * B0 / mu * mean, c * B0**2 / (2 * mu))

    # The bound current M x n, with components along rho, phi and z.
    for name, magnetization, normal, stated in (
        ("em5a side", (0, 0, 1), (1, 0, 0), 1),
        ("em5a top", (0, 0, 1), (0, 0, 1), 0),
        ("em5b top", (1, 0, 0), (0, 0, 1), -1),
        ("em5b bottom", (1, 0, 0), (0, 0, -1), 1),
        ("em5b side", (1, 0, 0), (1, 0, 0), 0),
    ):
        same(name, sp.Matrix(magnetization).cross(sp.Matrix(normal))[1], stated)

    charge = Q * sp.cos(t / sp.sqrt(L * C))
    same("em6a", L * sp.diff(charge, t, 2) + charge / C, 0)
    same("em6b", sp.diff(charge, t), -Q / sp.sqrt(L * C) * sp.sin(t / sp.sqrt(L * C)))

    inner, outer = positive("inner outer")
    induced = sp.symbols("induced", real=True)
    balance = s0 * 2 * sp.pi * inner + induced * 2 * sp.pi * outer
    same("em7", sp.solve(balance, induced)[0], -s0 * inner / outer)

    same("em8a", sp.cos(sp.pi / 6) ** 2 / 2, R(3, 8))
    same("em8b", sp.cos(sp.pi / 3) ** 2 / 2, R(1, 8))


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


def mechanics():
    b, g, k, L, m, M, r, t, v0, flow = positive("b g k L m M r t v0 flow")

    velocity = sp.Function("velocity")(t)
    momentum = (m + flow * t) * velocity
    same("mc1a", sp.diff(momentum, t), (m + flow * t) * sp.diff(velocity, t) + flow * velocity)

    for version, springs in (("a", 2), ("b", 1)):
        pull = springs * k
        modes = sp.Matrix([[pull / m, -pull / m], [-pull / M, pull / M]]).eigenvals()
        same(f"mc2{version}", sum(modes), (1 + m / M) * pull / m)

    contact, angle = sp.Function("contact")(t), sp.Function("angle")(t)
    place = [contact + L / 2 * sp.cos(angle), L / 2 * sp.sin(angle)]
    turn = sp.diff(angle, t)
    kinetic = m * sum(sp.diff(coordinate, t) ** 2 for coordinate in place) / 2 + m * L**2 / 12 * turn**2 / 2
    slide = sp.diff(contact, t)
    stated = m * slide**2 / 2 - m * L / 2 * slide * turn * sp.sin(angle) + m * L**2 / 6 * turn**2
    same("mc3b", kinetic, stated)

    tilt, force = positive("tilt force")
    turned = sp.solve(force * L / 3 - k * tilt * L**2 * (R(2, 3) ** 2 + R(1, 3) ** 2), tilt)[0]
    same("mc4a", k * turned * 2 * L / 3, R(2, 5) * force)
    same("mc4b", k * turned * L / 3, force / 5)

    # The share of the force's torque that the springs give when A pulls with `far`.
    for far, share in ((R(1, 4), R(5, 8)), (R(3, 8), R(15, 16)), (R(3, 4), R(15, 8)), (R(8, 5), 4)):
        same(f"mc4 mistake {far}", (far * R(2, 3) + far / 2 * R(1, 3)) / R(1, 3), share)

    wheel, person, w0, spin = positive("wheel person w0 spin")
    balance = -wheel * w0 + (person + M * b**2) * spin - wheel * w0
    same("mc5a", sp.solve(balance, spin)[0], 2 * wheel * w0 / (person + M * b**2))
    same("mc5b", sp.solve(balance, M)[0], 2 * wheel * w0 / (b**2 * spin) - person / b**2)

    V0, V1 = positive("V0 V1")
    barrier = L**2 / (2 * m * r**2)
    same("mc6a", sp.diff(barrier - V0 / r + V1 / r**2, r).subs(r, (L**2 / m + 2 * V1) / V0), 0)
    circle = ((L**2 / m + V1) / k) ** R(1, 4)
    same("mc6b", sp.diff(barrier + k * r**2 / 2 + V1 / (2 * r**2), r).subs(r, circle), 0)

    square = 2 * (m * g * L + m * g * L / 2) / (m * L**2 / 3 + m * L**2)
    same("mc7a", sp.sqrt(square), R(3, 2) * sp.sqrt(g / L))
    same("mc7b", sp.sqrt(square) * L, R(3, 2) * sp.sqrt(g * L))
    same("mc7 mistake rod alone", 2 * (m * g * L / 2) / (m * L**2 / 3), 3 * g / L)
    same("mc7 mistake particle alone", 2 * (m * g * L) / (m * L**2), 2 * g / L)

    needed = sp.sqrt(g * L + 4 * g * L)
    same("mc8a", (m + M) * needed / m, (m + M) / m * sp.sqrt(5 * L * g))
    same("mc8b", sp.solve(m * v0 - (m + M) * needed, M)[0] / m, v0 / sp.sqrt(5 * L * g) - 1)


def modern():
    A, C, sigma, T, theta = positive("A C sigma T theta")
    for version, final, stated in (("a", R(1, 2), R(7, 3)), ("b", R(2, 3), R(19, 24))):
        time = sp.integrate(C / (sigma * A * theta**4), (theta, final * T, T))
        same(f"fm1{version}", time, stated * C / (sigma * A * T**3))

    beta, z = positive("beta z")
    found = sp.solve((z + 1) ** 2 * (1 - beta) - (1 + beta), beta)[0]
    same("fm2", found, ((z + 1) ** 2 - 1) / ((z + 1) ** 2 + 1))

    for version, speed, stated in (("a", R(3, 5), R(1, 2)), ("b", R(4, 5), R(4, 3))):
        same(f"fm4{version}", 2 * (1 / sp.sqrt(1 - speed**2) - 1), stated)

    x = sp.symbols("x", real=True)
    for version, probe, width, stated in (("a", 1, 40, 0.05), ("b", 2, 100, 0.04)):
        density = 2 * sp.sin(sp.pi * x / width) ** 2 / width
        found = sp.integrate(density, (x, R(width - probe, 2), R(width + probe, 2)))
        near(f"fm8{version}", found, stated, tolerance=0.001)

    # The probability 2a/L of each wrong width.
    for probe, width, stated in ((1, 80, R(1, 40)), (1, 160, R(1, 80)), (1, 1600, R(1, 800)), (2, 400, R(1, 100)), (2, 10, R(2, 5))):
        same(f"fm8 mistake {width}", R(2 * probe, width), stated)


def quantum():
    m, w, t, e, field = positive("m w t e E")

    second = sp.diag(1, -1, -1)
    third = sp.Matrix([[1, 0, 0], [0, 0, 1], [0, 1, 0]])
    same_matrix("mq1 II", second * third, third * second)
    same_matrix("mq1 IV", second**2, sp.eye(3))

    evolution = (-sp.I * w * t / 2 * sp.Matrix([[0, 1], [1, 0]])).exp()
    amplitudes = (evolution * sp.Matrix([1, 0])).applyfunc(lambda value: value.rewrite(sp.cos))
    same("mq2a", amplitudes[0] * sp.conjugate(amplitudes[0]), sp.cos(w * t / 2) ** 2)
    same("mq2b", amplitudes[1] * sp.conjugate(amplitudes[1]), sp.sin(w * t / 2) ** 2)

    same("mq3a", sum(2 * j + 1 for j in (0, 2)), R(3 * 4, 2))
    same("mq3b", 2 * 0 + 1, R(2 * 1, 2))

    a = lowering(4)
    position = (a + a.H) / sp.sqrt(2 * m * w)
    for version, charge, stated in (
        ("a", e, e**2 * field**2 / (2 * m * w**2)),
        ("b", 2 * e, 2 * e**2 * field**2 / (m * w**2)),
    ):
        push = -charge * field * position
        shift = sum(push[n, 0] ** 2 / (-n * w) for n in range(1, 4))
        same(f"mq4{version} first order", push[0, 0], 0)
        same(f"mq4{version}", shift, -stated)

    same("mq7a", R(3 * 4 + 2 * 3, 2), 9)
    same("mq7b", R(4 * 5 + 2 * 3, 2), 13)


for area in (mechanics, electromagnetism, thermal, modern, quantum):
    area()
