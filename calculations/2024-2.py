"""Recalculates the 2024-2 solutions."""

from itertools import combinations, combinations_with_replacement

import sympy as sp
from canonical import partition
from check import same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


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

    for version, inertia, stated in (("a", R(1, 2), R(2, 3)), ("b", R(2, 5), R(5, 7))):
        same(f"mc7{version}", k / (M * (1 + inertia)), stated * k / M)

    block, angle = sp.Function("block")(t), sp.Function("angle")(t)
    place = [block + L * sp.sin(angle), -L * sp.cos(angle)]
    kinetic = M * sp.diff(block, t) ** 2 / 2 + m * sum(sp.diff(coordinate, t) ** 2 for coordinate in place) / 2
    slide, turn = sp.diff(block, t), sp.diff(angle, t)
    same("mc8a", sp.diff(kinetic, slide), (m + M) * slide + m * L * turn * sp.cos(angle))
    same("mc8b", sp.diff(kinetic, turn), m * L**2 * turn + m * L * slide * sp.cos(angle))


for area in (mechanics, thermal):
    area()
