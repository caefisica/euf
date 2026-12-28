"""Recalculates the 2026-1 solutions."""

import sympy as sp
from canonical import average
from check import same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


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

    needed = sp.sqrt(g * L + 4 * g * L)
    same("mc8a", (m + M) * needed / m, (m + M) / m * sp.sqrt(5 * L * g))
    same("mc8b", sp.solve(m * v0 - (m + M) * needed, M)[0] / m, v0 / sp.sqrt(5 * L * g) - 1)


for area in (mechanics, thermal):
    area()
