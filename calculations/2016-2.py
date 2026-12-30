"""Recalculates the 2016-2 solutions."""

import sympy as sp
from check import near, same, same_matrix

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    g, k, t, later = positive("g k t s")
    speed = g / k * (1 - sp.exp(-k * t))
    same("mc1 (a) Newton", speed.diff(t), g - k * speed)
    same("mc1 (a) start", speed.subs(t, 0), 0)
    same("mc1 (b)", sp.limit(speed, t, sp.oo), g / k)
    place = sp.integrate(speed.subs(t, later), (later, 0, t))
    same("mc1 (c)", place, g * t / k - g / k**2 * (1 - sp.exp(-k * t)))

    v = positive("v")
    of_speed = -g / k**2 * sp.log(1 - k * v / g) - v / k
    same("mc1 (d) slope", of_speed.diff(v), v / (g - k * v))
    same("mc1 (d) start", of_speed.subs(v, 0), 0)

    double_pendulum(g, t)


def double_pendulum(g, t):
    m1, m2, l1, l2 = positive("m_1 m_2 l_1 l_2")
    one, two = sp.Function("theta_1")(t), sp.Function("theta_2")(t)
    first = sp.Matrix([l1 * sp.sin(one), l1 * sp.cos(one)])
    second = first + sp.Matrix([l2 * sp.sin(two), l2 * sp.cos(two)])
    square = lambda place: place.diff(t).dot(place.diff(t))
    kinetic = m1 * square(first) / 2 + m2 * square(second) / 2
    potential = -m1 * g * first[1] - m2 * g * second[1]

    apart = one - two
    dot1, dot2 = one.diff(t), two.diff(t)
    stated = (m1 + m2) * l1**2 * dot1**2 / 2 + m2 * l2**2 * dot2**2 / 2
    same("mc2 (a)", kinetic, stated + m2 * l1 * l2 * dot1 * dot2 * sp.cos(apart))
    same("mc2 (b)", potential, -(m1 + m2) * g * l1 * sp.cos(one) - m2 * g * l2 * sp.cos(two))

    lagrangian = kinetic - potential
    motion = lambda angle: lagrangian.diff(angle.diff(t)).diff(t) - lagrangian.diff(angle)
    turning = dot2.diff(t) * sp.cos(apart) + dot2**2 * sp.sin(apart)
    of_first = (m1 + m2) * (l1 * dot1.diff(t) + g * sp.sin(one)) + m2 * l2 * turning
    same("mc2 (d) first", motion(one) / l1, of_first)
    swinging = dot1.diff(t) * sp.cos(apart) - dot1**2 * sp.sin(apart)
    of_second = l2 * dot2.diff(t) + g * sp.sin(two) + l1 * swinging
    same("mc2 (d) second", motion(two) / (m2 * l2), of_second)


def quantum():
    levels = range(3)
    triples = [(a, b, c) for a in levels for b in levels for c in levels if a + b + c == 2]
    same("mq1 (b)", len(triples), 6)
    first, second, third = 1 / sp.sqrt(2), R(1, 2), R(1, 2)
    chance = first**2 + second**2
    same("mq1 (c) lower", chance, R(3, 4))
    same("mq1 (c) upper", third**2, R(1, 4))
    left = sp.Matrix([first, second]) / sp.sqrt(chance)
    same_matrix("mq1 (d)", left, sp.Matrix([sp.sqrt(R(2, 3)), 1 / sp.sqrt(3)]))

    m, omega, hbar, field, e = positive("m omega hbar E e")
    size = 6
    lower = sp.Matrix(size, size, lambda i, j: sp.sqrt(j) if i == j - 1 else 0)
    push = e * field * sp.sqrt(hbar / (2 * m * omega)) * (lower + lower.T)
    same("mq2 (b)", push[1, 1], 0)

    # Second order from the sum over states, not from the paper's corrected state.
    by_sum = sum(push[1, n] ** 2 / (hbar * omega * (1 - n)) for n in range(size) if n != 1)
    shift = -(e**2) * field**2 / (2 * m * omega**2)
    same("mq2 (c)", by_sum, shift)
    x = sp.symbols("x")
    whole = m * omega**2 * x**2 / 2 + e * field * x
    centred = m * omega**2 * (x + e * field / (m * omega**2)) ** 2 / 2 + shift
    same("mq2 (d)", whole, centred)


def modern():
    # Powers of length, mass and time in G, hbar and c.
    powers = sp.Matrix([[3, 2, 1], [-1, 1, 0], [-2, -1, -1]])
    half = R(1, 2)
    made_of = lambda length, mass, time: powers.solve(sp.Matrix([length, mass, time]))
    same_matrix("fm1 (c) time", made_of(0, 0, 1), sp.Matrix([half, half, -5 * half]))
    same_matrix("fm1 (c) length", made_of(1, 0, 0), sp.Matrix([half, half, -3 * half]))
    same_matrix("fm1 (c) mass", made_of(0, 1, 0), sp.Matrix([-half, half, half]))

    gravity, hbar, c, boltzmann = 6.6743e-11, 1.054572e-34, 2.99792458e8, 1.380649e-23
    time = (hbar * gravity / c**5) ** 0.5
    mass = (hbar * c / gravity) ** 0.5
    near("fm1 (c) time value", time, 5e-44, 0.1)
    near("fm1 (c) length value", c * time, 1.6e-35, 0.02)
    near("fm1 (c) mass value", mass, 2e-8, 0.1)
    near("fm1 (c) temperature value", mass * c**2 / boltzmann, 1.4e32, 0.02)

    beta = positive("beta")
    ship = sp.solve(R(3, 4) - sp.sqrt(1 - beta**2) / beta, beta)[0]
    gamma = 1 / sp.sqrt(1 - ship**2)
    same("fm2 (a)", ship, R(4, 5))
    same("fm2 (b)", 1 / gamma, R(3, 5))
    same("fm2 (c)", gamma * (1 + ship), 3)
    back = (-R(5, 6) + ship) / (1 - R(5, 6) * ship)
    same("fm2 (d) speed", back, -R(1, 10))
    same("fm2 (d) time", R(1, 2) / ship + R(1, 2) / -back, R(45, 8))


def thermal():
    measured = (30.0 + 50.0) * (27.8 - 25.0) / (200 * (37.8 - 27.8))
    near("te1 (b) value", measured, 0.112, 0.001)
    relative = (2 * 0.1**2 / 2.8**2 + 0.1**2 / 10.0**2) ** 0.5
    near("te1 (b) error", relative * measured, 0.0058)

    water, room, hot = sp.symbols("T_eq T_amb T_x")
    heat = R(2, 5) * (water - room) / (hot - water)
    at = {water: R(278, 10), room: 25, hot: R(378, 10)}
    slopes = [heat.diff(name).subs(at) for name in (water, room)]
    near("te1 (b) error by derivatives", 0.1 * sp.sqrt(sum(s**2 for s in slopes)), 0.0065)


def electromagnetism():
    radius, charge, eps, m, q = positive("R Q varepsilon_0 m q")
    z = sp.symbols("z", real=True)
    potential = charge / (4 * sp.pi * eps * sp.sqrt(radius**2 + z**2))
    field = charge * z / (4 * sp.pi * eps * (radius**2 + z**2) ** R(3, 2))
    same("em1 (a)", -potential.diff(z), field)
    fall = q * potential.subs(z, 0) - q * sp.limit(potential, z, sp.oo)
    same("em1 (c)", 2 * fall / m, q * charge / (2 * sp.pi * eps * m * radius))

    strength, inside, speed, resistance = positive("B s v R")
    flux = strength * sp.integrate(2 * z, (z, 0, inside))
    same("em2 (a)", flux, strength * inside**2)
    current = flux.diff(inside) * speed / resistance
    same("em2 (b)", current, 2 * strength * inside * speed / resistance)

    up = sp.Matrix([0, 0, strength])
    upper = sp.Matrix([-inside, -inside, 0])
    lower = sp.Matrix([inside, -inside, 0])
    force = current * (upper.cross(up) + lower.cross(up))
    pull = 4 * strength**2 * inside**2 * speed / resistance
    same_matrix("em2 (c)", force, sp.Matrix([-pull, 0, 0]))
    same("em2 (c) power", pull * speed, resistance * current**2)


def statistical():
    # Energies in units of hbar omega_0, temperature in hbar omega_0 / k_B.
    b, heat = positive("beta T")
    log_sum = -R(3, 2) * b - sp.log(1 - sp.exp(-2 * b))
    direct = sum(sp.exp(-R(3, 10) * (n + R(1, 2))) for n in range(1, 400, 2))
    near("fe1 (a) sum", direct, sp.exp(log_sum.subs(b, R(3, 10))).evalf(), 1e-6)

    energy = R(3, 2) + 2 / (sp.exp(2 * b) - 1)
    same("fe1 (a)", -log_sum.diff(b), energy)
    same("fe1 (a) classical", sp.series(energy, b, 0, 1).removeO(), 1 / b + R(1, 2))

    entropy = 2 / heat / (sp.exp(2 / heat) - 1) - sp.log(1 - sp.exp(-2 / heat))
    of_heat = energy.subs(b, 1 / heat)
    same("fe1 (b)", of_heat / heat + log_sum.subs(b, 1 / heat), entropy)
    same("fe1 (b) slope", entropy.diff(heat), of_heat.diff(heat) / heat)
    near("fe1 (b) classical", entropy.subs(heat, 200).evalf(), (1 + sp.log(100)).evalf(), 1e-3)


mechanics()
quantum()
modern()
thermal()
electromagnetism()
statistical()
