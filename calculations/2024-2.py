"""Recalculates the 2024-2 solutions."""

from itertools import combinations, combinations_with_replacement

import sympy as sp
from canonical import partition
from check import near, same, same_matrix
from states import mean, spin

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def electromagnetism():
    density, eps, mu, rho, radius, x, I, a, r, kappa = positive("density eps mu rho radius x I a r kappa")
    C0, w, t, turns, length, side, R1, R2 = positive("C0 w t turns length side R1 R2")

    def cylinder(edge):
        return sp.integrate(density * 2 * sp.pi * x, (x, 0, edge)) / (2 * sp.pi * eps * rho)

    same("em1a", cylinder(rho), density * rho / (2 * eps))
    same("em1b", cylinder(radius), density * radius**2 / (2 * eps * rho))

    for version, part in (("a", 2), ("b", 3)):
        same(f"em2{version}", sp.exp(-sp.log(part)), R(1, part))

    current = I / (sp.pi * a**2)
    around = mu * sp.integrate(current * 2 * sp.pi * x, (x, 0, rho)) / (2 * sp.pi * rho)
    same("em3a", around, mu * I * rho / (2 * sp.pi * a**2))
    same("em3b", around.subs(rho, a), mu * I / (2 * sp.pi * a))

    for version, power, stated in (("a", 2, 4 * r), ("b", 3, 5 * r**2)):
        same(f"em4{version}", sp.diff(r**2 * kappa * r**power, r) / r**2, kappa * stated)

    def arc(size):
        return mu * I / (4 * sp.pi * size**2) * sp.pi * size

    same("em5a", arc(R1) + arc(R2), mu * I / 4 * (1 / R1 + 1 / R2))
    same("em5b", arc(R2) - arc(R1), mu * I / 4 * (1 / R2 - 1 / R1))

    same("em6a", sp.diff(rho * C0 * rho / 2, rho) / rho, C0)
    same("em6b", -sp.diff(-C0 * sp.log(rho / a), rho), C0 / rho)

    for version, k, frequency, speed, index, electric, magnetic in (
        ("a", R(18, 10), R(36, 10), 2, R(3, 2), (1, 3, 0), (-3, 1, 0)),
        ("b", R(12, 10), 3, R(5, 2), R(6, 5), (2, -1, 0), (1, 2, 0)),
    ):
        same(f"em7{version} speed", frequency / k, speed)
        same(f"em7{version} index", 3 / R(speed), index)
        for found, stated in zip(sp.Matrix([0, 0, 1]).cross(sp.Matrix(electric)), magnetic):
            same(f"em7{version} field", found, stated)

    for version, wave, stated in (("a", sp.cos(w * t), sp.sin(w * t)), ("b", sp.sin(w * t), -sp.cos(w * t))):
        flux = mu * turns / length * I * wave * side**2
        same(f"em8{version}", -sp.diff(flux, t), w * mu * I * turns * side**2 / length * stated)


def thermal():
    T0, v0, a, c, gas, V, t, k, m, g, z = positive("T0 v0 a c gas V t k m g z")

    for version, bath, stated in (("a", R(1, 2), 1 - sp.log(2)), ("b", 2, sp.log(2) - R(1, 2))):
        inside = sp.integrate(1 / t, (t, T0, bath * T0))
        reservoir = -(bath * T0 - T0) / (bath * T0)
        same(f"te1{version}", sp.expand_log(inside + reservoir), stated)

    final = positive("final")
    for version, growth, stated in (("a", 2, a / (2 * v0 * gas * c)), ("b", 3, 2 * a / (3 * v0 * gas * c))):
        balance = gas * c * (final - T0) - a / (growth * v0) + a / v0
        same(f"te2{version}", sp.solve(balance, final)[0], T0 - stated)

    for version, growth, stated in (("a", 2, 2 * sp.log(2) - 1), ("b", 3, 3 * sp.log(3) - 2)):
        cycle = sp.integrate(growth / V, (V, 1, growth)) + (1 - growth)
        same(f"te3{version}", cycle, stated)

    gamma, A, P = positive("gamma A P")
    by_pressure = A * P ** ((gamma - 1) / gamma)
    by_volume = A * V ** (1 - gamma)
    same("te4a", sp.diff(by_pressure, P), (gamma - 1) / gamma * by_pressure / P)
    same("te4b", sp.diff(by_volume, V), -(gamma - 1) * by_volume / V)

    q = positive("q")
    for version, ratio, stated in (("a", 1, R(1, 2)), ("b", R(1, 2), R(4, 5))):
        spread = q * (1 - q) - (ratio * q) ** 2
        same(f"fe1{version}", sp.solve(spread, q)[0], stated)

    relative = sp.sqrt(q * (1 - q)) / q
    for chance, stated in ((R(1, 4), sp.sqrt(3)), (R(1, 2), 1), (R(2, 3), 1 / sp.sqrt(2)), (R(4, 5), R(1, 2)), (1, 0)):
        same(f"fe1 mistake, q = {chance}", relative.subs(q, chance), stated)
    same("fe1b mistake, half not squared", sp.solve(q * (1 - q) - q**2 / 2, q)[0], R(2, 3))
    same("fe1b mistake, variance for its root", sp.solve(q * (1 - q) - q / 2, q)[0], R(1, 2))

    for version, n, degeneracy, gap in (("a", 3, 9, R(8, 9)), ("b", 2, 4, R(3, 4))):
        states = [(l, projection, spin) for l in range(n) for projection in range(-l, l + 1) for spin in "ud"]
        same(f"fe2{version} degeneracy", R(len(states), 2), degeneracy)
        same(f"fe2{version} gap", 1 - R(1, n**2), gap)

    beta = positive("beta")
    fall = sp.exp(-beta)
    fermions = [(sum(pair), 1) for pair in combinations((0, 1, 2), 2)]
    bosons = [(sum(pair), 1) for pair in combinations_with_replacement((0, 1), 2)]
    same("fe3a", partition(fermions, beta), fall + fall**2 + fall**3)
    same("fe3b", partition(bosons, beta), 1 + fall + fall**2)

    weight = sp.exp(-m * g * z / (k * t))
    height = sp.integrate(z * weight, (z, 0, sp.oo)) / sp.integrate(weight, (z, 0, sp.oo))
    same("fe4a", height, k * t / (m * g))
    same("fe4b", m * g * height, k * t)


def mechanics():
    a, g, G, H, k, L, m, M, radius, t, v0 = positive("a g G H k L m M radius t v0")

    corners = [sp.Matrix([0, 0]), sp.Matrix([a, 0]), sp.Matrix([a / 2, sp.sqrt(3) * a / 2])]
    center = sum(corners, sp.zeros(2, 1)) / 3
    pull = sum((G * M**2 * (corner - corners[0]) / a**3 for corner in corners[1:]), sp.zeros(2, 1))
    square = sp.simplify(pull.norm() / (M * (center - corners[0]).norm()))
    same("mc1", square, 3 * G * M / a**3)

    same("mc2a", 5 - R(5, 5), 4)
    same("mc2b", 6 - R(6, 3), 4)

    theta = sp.symbols("theta", real=True)
    for version, arm, stated in (("a", R(1, 3), k / (9 * M)), ("b", R(2, 5), 4 * k / (25 * M))):
        potential = M * g * L * (1 - sp.cos(theta)) + k * (arm * L * sp.sin(theta)) ** 2 / 2
        stiffness = sp.diff(potential, theta, 2).subs(theta, 0)
        same(f"mc4{version}", stiffness / (M * L**2), g / L + stated)

    for version, mass, stated in (("a", 2, R(4, 9)), ("b", 3, R(9, 16))):
        after = mass * sp.sqrt(2 * g * H) / (mass + 1)
        same(f"mc5{version}", after**2 / (2 * g), stated * H)

    same("mc6a", m * v0 * radius / (M * radius**2 / 2), 2 * m * v0 / (M * radius))
    same("mc6b", m * v0 * L / 4 / (M * L**2 / 12), 3 * m * v0 / (M * L))

    for arm, stated in ((L, 12), (L / 2, 6)):
        same(f"mc6b mistake, arm {arm}", m * v0 * arm / (M * L**2 / 12), stated * m * v0 / (M * L))
    by_energy = sp.solve(m * v0**2 / 2 - M * L**2 / 12 * t**2 / 2, t)[0]
    same("mc6b mistake, energy", by_energy, sp.sqrt(12 * m / M) * v0 / L)

    for version, inertia, stated in (("a", R(1, 2), R(2, 3)), ("b", R(2, 5), R(5, 7))):
        same(f"mc7{version}", k / (M * (1 + inertia)), stated * k / M)

    block, angle = sp.Function("block")(t), sp.Function("angle")(t)
    place = [block + L * sp.sin(angle), -L * sp.cos(angle)]
    kinetic = M * sp.diff(block, t) ** 2 / 2 + m * sum(sp.diff(coordinate, t) ** 2 for coordinate in place) / 2
    slide, turn = sp.diff(block, t), sp.diff(angle, t)
    same("mc8a", sp.diff(kinetic, slide), (m + M) * slide + m * L * turn * sp.cos(angle))
    same("mc8b", sp.diff(kinetic, turn), m * L**2 * turn + m * L * slide * sp.cos(angle))


def modern():
    def boost(speed):
        return 1 / sp.sqrt(1 - speed**2)

    fast, slow = R(4, 5), R(3, 5)
    for version, first, second, stated in (
        ("a", (R(1, 4), fast), (R(4, 9), slow), R(1, 3)),
        ("b", (R(5, 9), slow), (R(5, 16), fast), R(5, 12)),
    ):
        for mass, speed in (first, second):
            same(f"fm2{version}", boost(speed) * mass * speed, stated)

    for version, celsius, stated in (("a", 45, 580), ("b", 47, 595)):
        near(f"fm4{version} flux", 5.67e-8 * (celsius + 273) ** 4, stated)

    for version, celsius, area, in_celsius, net, cold in (("a", 45, 2.1, 0.49, 120, 96), ("b", 47, 1.9, 0.53, 130, 98)):
        near(f"fm4{version} mistake, Celsius", 5.67e-8 * area * celsius**4, in_celsius, tolerance=0.02)
        absorbed = 5.67e-8 * area * (celsius + 273) ** 4
        emitted = 5.67e-8 * area * (37 + 273) ** 4
        near(f"fm4{version} mistake, net", absorbed - emitted, net, tolerance=0.06)
        near(f"fm4{version} mistake, ten watts", (10 / (5.67e-8 * area)) ** 0.25, cold)

    for version, wavelength, stated in (("a", 3, 103), ("b", 2, 207)):
        scattered = wavelength + 2 * (1 - sp.cos(sp.pi / 3))
        near(f"fm6{version} in keV", 1240 * (R(1, wavelength) - 1 / scattered), stated)

    for version, wavelength, stated in (("a", 121.6, 2), ("b", 102.6, 3)):
        level = 1 / sp.sqrt(1 - 1240 / wavelength / 13.6)
        near(f"fm8{version}", level, stated, tolerance=0.02)

    for version, wavelength, mistakes in (
        ("a", 3, ((10, 16), (50, 37), (70, 46))),
        ("b", 2, ((10, 10), (50, 24), (70, 29), (300, 86))),
    ):
        for energy, stated in mistakes:
            scattered = 1 / (R(1, wavelength) - R(energy, 1240))
            angle = sp.deg(sp.acos(1 - (scattered - wavelength) / 2))
            near(f"fm6{version} mistake, {energy} keV", angle, stated, tolerance=0.04)

    for level, stated in ((2, 121.6), (3, 102.6), (4, 97.2), (5, 95.0)):
        near(f"fm8 mistake, from n = {level}", 1240 / (13.6 * (1 - 1 / level**2)), stated)


def quantum():
    a, w, t = positive("a w t")
    position = sp.symbols("x", real=True)

    first, second = R(3, 5), R(4, 5)
    state = (first * sp.Matrix([1, 1]) + second * sp.Matrix([-1, 1])) / sp.sqrt(2)
    same("mq2 first", state[0] ** 2, R(1, 2) - first * second)
    same("mq2 second", state[1] ** 2, R(1, 2) + first * second)

    same("mq3", R(1, 2) * R(1, 2) + R(1, 2) * R(5, 2), R(3, 2))

    x, y, z = spin(R(1, 2))
    root = sp.sqrt(3)
    state = sp.Matrix([sp.exp(sp.I * w * t / 2), root * sp.exp(-sp.I * w * t / 2)]) / 2
    same("mq4 z", mean(z, state), -R(1, 4))
    same("mq4a", mean(x, state), root / 4 * sp.cos(w * t))
    same("mq4b", mean(y, state), -root / 4 * sp.sin(w * t))

    observable = sp.Matrix([[0, 2], [2, 0]])
    for version, state, value in (("a", sp.Matrix([1, -1]), -2), ("b", sp.Matrix([1, 1]), 2)):
        same_matrix(f"mq5{version}", observable * state, value * state)

    for version, wave, energy in (
        ("a", sp.sin(2 * sp.pi * position / a), 2 * sp.pi**2 / a**2),
        ("b", sp.cos(sp.pi * position / a), sp.pi**2 / (2 * a**2)),
    ):
        same(f"mq6{version} N", sp.integrate(wave**2, (position, -a / 2, a / 2)), a / 2)
        same(f"mq6{version} E", -sp.diff(wave, position, 2) / (2 * wave), energy)

    for version, levels in (("a", (1, -1, 2)), ("b", (1, 2, -2))):
        state = sp.Matrix([sp.exp(-sp.I * level * w * t) for level in levels])
        energy = w * sp.diag(*levels)
        same_matrix(f"mq8{version}", sp.I * sp.diff(state, t), energy * state)


for area in (mechanics, electromagnetism, thermal, modern, quantum):
    area()
