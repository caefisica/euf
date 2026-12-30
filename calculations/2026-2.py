"""Recalculates the 2026-2 solutions."""

from itertools import combinations, product

import sympy as sp
from check import near, same, same_matrix

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    omega, v0, g, t, m, v, radius, length = positive("Omega v_0 g t m v R L")

    coriolis = -2 * sp.Matrix([0, omega, 0]).cross(sp.Matrix([0, 0, v0 - g * t]))
    same_matrix("mc1a", coriolis, sp.Matrix([-2 * (v0 - g * t) * omega, 0, 0]))

    force, x = sp.symbols("F x", positive=True)
    slope = sp.symbols("k")
    pressure = m * g / length**2 + slope * x
    torque = sp.integrate(length * x * pressure, (x, -length / 2, length / 2)) - force * length
    balanced = pressure.subs(slope, sp.solve(torque, slope)[0])
    same("mc2a weight", length * sp.integrate(balanced, (x, -length / 2, length / 2)), m * g)
    same("mc2a torque", sp.integrate(x * balanced, (x, -length / 2, length / 2)), force)

    alpha = positive("alpha")
    normal = sp.Matrix([sp.sin(alpha), sp.cos(alpha)])
    incoming = sp.Matrix([-v, 0])
    outgoing = incoming - 2 * incoming.dot(normal) * normal
    same("mc3a", 2 * v / (outgoing - incoming)[0], 1 / sp.sin(alpha) ** 2)

    r, rdot, thetadot, momentum = positive("r rdot thetadot p")
    kinetic = m * (rdot**2 + r**2 * thetadot**2 + (sp.diff(alpha * r**2, r) * rdot) ** 2) / 2
    lagrangian = kinetic - m * g * alpha * r**2
    same("mc4a lagrangian", lagrangian, m * (1 + 4 * alpha**2 * r**2) * rdot**2 / 2 + m * r**2 * thetadot**2 / 2 - m * g * alpha * r**2)
    same("mc4a momentum", sp.diff(lagrangian, thetadot), m * r**2 * thetadot)
    energy = kinetic + m * g * alpha * r**2
    effective = energy.subs(thetadot, momentum / (m * r**2)).subs(rdot, 0)
    same("mc4a potential", effective, momentum**2 / (2 * m * r**2) + m * g * alpha * r**2)

    ratio, angle = positive("q theta")
    slip = sp.solve(1 + (2 * angle) ** 2 - ratio**2, angle)
    same("mc5a", [root for root in slip if root.subs(ratio, 2) > 0][0], sp.sqrt(ratio**2 - 1) / 2)

    before, after = R(90) / R(3, 2), R(30) / R(3, 2)
    mass = positive("mu")
    same("mc6a", sp.solve(mass * before - (mass + 1) * after, mass)[0], R(1, 2))

    height = positive("H")
    same("mc7a", sp.solve(2 * g * (height - radius) - g * radius, height)[0], 3 * radius / 2)

    fragment = positive("u")
    speed = sp.solve(m * v0 * sp.cos(alpha) - 2 * m * fragment / 3, fragment)[0]
    same("mc8a", speed * v0 * sp.sin(alpha) / g, 3 * v0**2 * sp.sin(2 * alpha) / (4 * g))


def electromagnetism():
    charge, a, b, r, s, eps, mu, current, d = positive("Q a b r s epsilon mu I d")
    density = sp.symbols("A")

    enclosed = charge + sp.integrate(density / s * 4 * sp.pi * s**2, (s, a, r))
    field = enclosed / (4 * sp.pi * eps * r**2)
    same("em1a", sp.solve(sp.diff(field, r), density)[0], charge / (2 * sp.pi * a**2))

    to_b, to_c = sp.Matrix([1, 0]), sp.Matrix([R(1, 2), sp.sqrt(3) / 2])
    pull = mu * current / (2 * sp.pi * d) * (current * to_b + 2 * current * to_c)
    same("em2a", pull.norm(), sp.sqrt(7) / 2 * mu * current**2 / (sp.pi * d))

    half = positive("R")
    energy = lambda top: sp.integrate(1 / r**2, (r, a, top))
    same("em3a", sp.solve(energy(half) - energy(b) / 2, half)[0], 2 * a * b / (a + b))

    amplitude, c = positive("E_0 c")
    electric = amplitude / 5 * sp.Matrix([3, -4, 0])
    magnetic = sp.Matrix([0, 0, 1]).cross(electric) / c
    same_matrix("em4a field", magnetic, amplitude / (5 * c) * sp.Matrix([4, 3, 0]))
    phase = sp.symbols("phi")
    average = sp.integrate(sp.cos(phase) ** 2, (phase, 0, 2 * sp.pi)) / (2 * sp.pi)
    flux = electric.cross(magnetic)[2] * eps * c**2 * average
    same("em4a intensity", flux, c * eps * amplitude**2 / 2)

    rho, phi = positive("rho phi")
    potential = -amplitude * (rho - a**2 / rho) * sp.cos(phi)
    same("em5a", -eps * sp.diff(potential, rho).subs(rho, a), 2 * eps * amplitude * sp.cos(phi))

    k, plasma = positive("k omega_P")
    omega = sp.sqrt(c**2 * k**2 + plasma**2)
    same("em6a", omega / k * sp.diff(omega, k), c**2)

    t = positive("t")
    q = sp.Function("q")
    decay = sp.dsolve(q(t).diff(t) + q(t), q(t), ics={q(0): 1}).rhs
    same("em7a", decay, sp.exp(-t))

    z, start, w = sp.symbols("z z_0 omega", positive=True)
    linked = sp.series(a**2 / (a**2 + z**2) ** R(3, 2), z, 0, 4).removeO()
    motion = start * sp.cos(w * t)
    same("em8a", -sp.diff(linked.subs(z, motion), t), -3 * w * start**2 / (2 * a**3) * sp.sin(2 * w * t))


def thermal():
    a, b, t0, temperature, gas, v0, volume, cv, energy, n = positive("A B T_0 T R V_0 V C_v U N")

    capacity = a + b * temperature
    body = sp.integrate(sp.expand(capacity / temperature), (temperature, 4 * t0, t0))
    reservoir = sp.integrate(capacity, (temperature, t0, 4 * t0)) / t0
    same("te1a", body + reservoir, a * (3 - sp.log(4)) + R(9, 2) * b * t0)

    isotherm = sp.integrate(gas * t0 / volume, (volume, v0, 3 * v0))
    isobar = gas * t0 / (3 * v0) * (v0 - 3 * v0)
    same("te2a", isotherm + isobar, gas * t0 * (sp.log(3) - R(2, 3)))

    free = cv * temperature * (1 - sp.log(temperature / t0)) - gas * temperature * sp.log(volume / v0)
    same("te3a", sp.integrate(-sp.diff(free, volume), (volume, v0, 5 * v0)), gas * temperature * sp.log(5))

    scale = positive("lambda")
    entropy = (energy * volume * n) ** R(1, 3)
    scaled = entropy.subs({energy: scale * energy, volume: scale * volume, n: scale * n}, simultaneous=True)
    same("te4a extensive", scaled, scale * entropy)
    same("te4a slope", sp.diff(entropy, energy), entropy / (3 * energy))
    same("te4a curvature", sp.diff(entropy, energy, 2), -2 * entropy / (9 * energy**2))


def modern():
    m, a, depth, alpha, r, hbar, c, k, v, n = positive("m a V_0 alpha r hbar c k v n")

    well = depth * ((a / r) ** (2 * alpha) - 2 * (a / r) ** alpha)
    same("fm2a minimum", sp.diff(well, r).subs(r, a), 0)
    rotor = lambda level: hbar**2 * level * (level + 1) / (2 * (m / 2) * a**2)
    same("fm2a", rotor(1) - rotor(0), 2 * hbar**2 / (m * a**2))

    x = positive("x")
    quanta = sp.symbols("j", integer=True, nonnegative=True)
    partition = 1 / (1 - sp.exp(-x))
    same("fm3a mode", -sp.diff(sp.log(partition), x), 1 / (sp.exp(x) - 1))
    planck = sum(sp.exp(-quanta * x).subs({quanta: j, x: 1}) for j in range(60))
    near("fm3a sum", planck, partition.subs(x, 1))

    lorentz = 1 + depth / (m * c**2)
    speed = c * sp.sqrt(1 - 1 / lorentz**2)
    same("fm4a", m * c**2 / sp.sqrt(1 - speed**2 / c**2), m * c**2 + depth)

    level = positive("l")
    same("fm5a", sp.solve(level * (level + 1) - 6, level)[0], 2)

    k1, k2 = positive("k_1 k_2")
    reflected, transmitted = sp.symbols("r_a t_a")
    wave = sp.solve([1 + reflected - transmitted, k1 * (1 - reflected) - k2 * transmitted], [reflected, transmitted])
    same("fm6a", wave[reflected], (k1 - k2) / (k1 + k2))

    orbit = (n * hbar * k / m**2) ** R(1, 3)
    radius = n * hbar / (m * orbit)
    same("fm7a", m * orbit**2 / radius, k)

    boost = R(300, 500)
    gamma = 1 / sp.sqrt(1 - boost**2)
    same("fm8a time", gamma * (300 - boost * 500), 0)
    same("fm8a distance", gamma * (500 - boost * 300), 400)


def quantum():
    first = sp.Matrix([1, 2]) / sp.sqrt(5)
    dephased = sp.diag(first[0] ** 2, first[1] ** 2)
    same("mq1a", (first.T * dephased * first)[0], R(17, 25))

    orbitals = [(i, j, spin) for i, j, spin in product(range(1, 4), range(1, 4), (0, 1))]
    totals = [sum(i**2 + j**2 for i, j, _ in trio) for trio in combinations(orbitals, 3)]
    same("mq2a energy", min(totals), 9)
    same("mq2a states", totals.count(min(totals)), 4)

    e0, small = positive("E_0 lambda")
    hamiltonian = sp.Matrix([[e0, small, 0], [small, 2 * e0, small], [0, small, 3 * e0]])
    shift = sp.symbols("delta")
    characteristic = (hamiltonian - (e0 + shift * small**2) * sp.eye(3)).det()
    leading = sp.expand(characteristic).coeff(small, 2)
    same("mq3a", sp.solve(leading, shift)[0], -1 / e0)

    omega, t, hbar, m = positive("omega t hbar m")
    half = omega * t / 2
    state = (sp.cos(half) * sp.eye(2) - sp.I * sp.sin(half) * sp.Matrix([[0, 1], [1, 0]])) * sp.Matrix([0, 1])
    same("mq4a", (state.H * hbar / 2 * sp.diag(1, -1) * state)[0], -hbar / 2 * sp.cos(omega * t))

    a, b, x, y = positive("a b x y")
    ground = sp.sin(sp.pi * x / a)
    same("mq5a", -hbar**2 / (2 * m) * (sp.diff(ground, x, 2) + sp.diff(ground, y, 2)) / ground, hbar**2 * sp.pi**2 / (2 * m * a**2))

    kx, ky, kz, z = sp.symbols("k_x k_y k_z z")
    well = (kx * x**2 + ky * y**2 + kz * z**2) / 2
    turn = x * sp.diff(well, y) - y * sp.diff(well, x)
    same("mq6a turn", turn, (ky - kx) * x * y)
    same("mq6a push", sp.diff(well, z), kz * z)

    levels = [i + 2 * j for i, j in product(range(6), range(6))]
    lowest = min(level for level in levels if levels.count(level) > 1)
    same("mq7a", lowest + R(3, 2), R(7, 2))

    wave = sp.Function("psi")(x)
    momentum = lambda f: -sp.I * hbar * sp.diff(f, x)
    later = lambda f: x * f + t / m * momentum(f)
    same("mq8a", sp.expand(later(x * wave) - x * later(wave)) / wave, -sp.I * hbar * t / m)

    states = lambda n, q: sp.binomial(q + n - 1, q)
    counts = [states(2, q) * states(3, 3 - q) for q in range(4)]
    same("fe1a", R(counts[1], sum(counts)), R(12, 35))

    gap, boltzmann = positive("epsilon k_B")
    same("fe2a", sp.exp(-gap / (boltzmann * gap / (boltzmann * sp.log(3)))), R(1, 3))

    fill = positive("f")
    uncertainty = -(fill * sp.log(fill) + (1 - fill) * sp.log(1 - fill))
    same("fe3a", sp.diff(uncertainty, fill).subs(fill, R(1, 2)), 0)

    beta, coupling = positive("beta J")
    weights = [sp.exp(beta * coupling * s1 * s2) for s1, s2 in product((1, -1), repeat=2)]
    chances = [weight / sum(weights) for weight in weights]
    entropy = -sum(chance * sp.log(chance) for chance in chances)
    stated = sp.log(4 * sp.cosh(beta * coupling)) - beta * coupling * sp.tanh(beta * coupling)
    near("fe4a", entropy.subs({beta: 1, coupling: R(7, 10)}), stated.subs({beta: 1, coupling: R(7, 10)}), 1e-9)


for area in (mechanics, electromagnetism, thermal, modern, quantum):
    area()
