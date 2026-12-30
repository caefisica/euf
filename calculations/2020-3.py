"""Recalculates the 2020-3 solutions. em5, fm3, fm5, mq5 and te4 are arguments, not results to compute."""

import sympy as sp
from check import near, same, same_matrix

R = sp.Rational
HC = 1239.84
PLANCK = 6.62607e-34
LIGHT = 2.998e8
HYDROGEN_REST = 938.783e6


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    a, b, c, g, h, k, m, big, mu, radius, t, w = positive("a b c g h k m M mu R t omega")
    speed = positive("v_m")

    empty = (big * a + m * a / 2) / big
    same("mc1a", empty, (1 + m / (2 * big)) * a)

    together = (2 * m * g - m * g) / (4 * m)
    same("mc2a", m * (g + together), R(5, 4) * m * g)

    joint = m * speed / (big + m)
    fall = sp.sqrt(2 * h / g)
    same("mc3a", joint**2 + (g * fall) ** 2, joint**2 + 2 * g * h)
    same("mc3b", joint * fall, m * speed / (m + big) * sp.sqrt(2 * h / g))

    floor, wall = sp.symbols("N_1 N_2")
    normals = sp.solve([wall - mu * floor, floor + mu * wall - m * g], [floor, wall])
    torque = mu * (normals[floor] + normals[wall]) * radius
    same("mc4a", torque / (m * radius**2 / 2), 2 * mu * (1 + mu) * g / ((1 + mu**2) * radius))

    path = sp.Matrix([a * t**2, b * t**4, c])
    momentum = m * path.cross(path.diff(t))
    same_matrix("mc5a", momentum, m * sp.Matrix([-4 * b * c * t**3, 2 * a * c * t, 2 * a * b * t**5]))

    angle = sp.symbols("theta")
    pull = -(a - b * sp.cos(angle)) * sp.sin(angle)
    same("mc6a I", pull.diff(angle).subs(angle, 0), -(a - b))
    same("mc6a II", pull.diff(angle).subs(angle, sp.pi), a + b)
    same("mc6a III", pull.subs(angle, sp.acos(a / b)), 0)

    r, theta, phi = positive("r theta varphi")
    same("mc7a I", (-a * r**4 / 4).diff(r), -a * r**3)
    along_x = b * r * sp.sin(theta) * sp.cos(phi)
    same("mc7a III", along_x.diff(phi), -b * r * sp.sin(theta) * sp.sin(phi))

    beta, natural = b / (2 * m), sp.sqrt(k / m)
    same("mc8a II", (beta**2 - natural**2).subs(b, sp.sqrt(3 * k * m)), -k / (4 * m))


def electromagnetism():
    area, b0, charge, current, d, eps, lam, length, moment, mu0, r, radius, t, w = positive(
        "A B_0 q I d epsilon_0 lambda L m mu_0 r R t omega"
    )
    y, z = sp.symbols("y z", real=True)

    flux = 2 * radius * lam / eps
    same("em1a", eps * flux / (2 * lam), radius)

    potential = charge / (4 * sp.pi * eps) * sp.exp(-r / length) / r
    density = -eps * (r**2 * potential.diff(r)).diff(r) / r**2
    same("em2a", density, -charge / (4 * sp.pi * length**2 * r) * sp.exp(-r / length))

    same("em3a", -(b0 * sp.cos(w * t) * area).diff(t), b0 * area * w * sp.sin(w * t))

    inside = charge * r / (4 * sp.pi * eps * radius**3)
    surface = charge / (4 * sp.pi * eps * radius)
    same(
        "em4a",
        surface + sp.integrate(inside, (r, r, radius)),
        charge / (8 * sp.pi * eps * radius) * (3 - r**2 / radius**2),
    )

    line = lam / (4 * sp.pi * eps) * sp.log((y**2 + (z + d) ** 2) / (y**2 + (z - d) ** 2))
    field = -line.diff(z).subs(z, 0)
    same("em6b", field, -lam * d / (sp.pi * eps * (d**2 + y**2)))
    same("em6a", eps * field, -lam * d / (sp.pi * (d**2 + y**2)))
    same("em6a whole charge", sp.integrate(eps * field, (y, -sp.oo, sp.oo)), -lam)

    theta = sp.symbols("theta")
    field = mu0 * current / (2 * sp.pi * d)
    work = sp.integrate(moment * field * sp.sin(theta), (theta, 0, sp.pi / 2))
    same("em7a", work, mu0 * moment * current / (2 * sp.pi * d))

    b, g, m, resistance = positive("B g M rho")
    drag = b**2 * d**2 / resistance
    fall = m * g / drag * (1 - sp.exp(-drag * t / m))
    same("em8a", m * fall.diff(t), m * g - drag * fall)


def statistics():
    beta, d, field, k, temperature, mu, n, v, j = positive("beta D h k_B T mu N V J")

    entropy = k * (v * sp.log(v) - (v - n) * sp.log(v - n) - n * sp.log(n))
    pressure = temperature * entropy.diff(v)
    same("est1a", sp.expand_log(pressure + k * temperature * sp.log((v - n) / v), force=True), 0)

    def ising(one, two):
        return -j * one * two - mu * field * (one + two)

    weights = sum(sp.exp(-beta * ising(one, two)) for one in (1, -1) for two in (1, -1))
    stated = sp.exp(-2 * beta * mu * field) / (2 * sp.cosh(2 * beta * mu * field) + 2 * sp.exp(-2 * beta * j))
    same("est2a", (sp.exp(-beta * ising(-1, -1)) / weights - stated).rewrite(sp.exp), 0)

    single = sum(sp.exp(-beta * (d * spin**2 - mu * field * spin)) for spin in (-1, 0, 1))
    pairs = 2 * sp.exp(-beta * d) * sp.cosh(beta * mu * field)
    moment = -n * sp.log(single).diff(d) / beta
    same("est3a", (moment - n * pairs / (pairs + 1)).rewrite(sp.exp), 0)

    near("est4a", 1 + 2 * sp.exp(-1) + 4 * sp.exp(-3), 1.94, tolerance=0.005)


def modern():
    ratio = R(4, 3)
    same("fm1a", ratio / sp.sqrt(1 + ratio**2), R(4, 5))
    near("fm2a", 1.7e15 + 2.0e-19 / PLANCK, 2.0e15)
    near("fm4a", LIGHT * (2 * HC / 1000 / HYDROGEN_REST) ** 0.5, 1.5e4, tolerance=0.03)

    h, c, mass, wave, width = positive("h c m lambda L")
    gap = (2**2 - 1) * h**2 / (8 * mass * width**2)
    thickness = sp.solve(gap - h * c / wave, width)[0]
    same("fm6a", thickness**2, 3 * h * wave / (8 * mass * c))

    def scattered(energy, cosine):
        return energy / (1 + energy * (1 - cosine))

    same("fm7a photon", scattered(sp.Integer(2), -R(1, 2)), R(1, 2))
    same("fm7a electron", 2 - scattered(sp.Integer(2), -R(1, 2)), R(3, 2))
    same("fm7b photon", scattered(R(2, 3), R(1, 2)), R(1, 2))
    same("fm7b electron", R(2, 3) - scattered(R(2, 3), R(1, 2)), R(1, 6))

    near("fm8a", 65e-5 * LIGHT**2 / (5.7e6 / 0.23), 2.4e6, tolerance=0.02)


def quantum():
    hbar, m, t, w = positive("hbar m t omega")
    x, a = sp.symbols("x a", real=True)

    same("mq1a", R(3**2 + 2**2, 4**2 + 3**2 + 2**2 + 1), R(13, 30))

    spread = 1 + (2 * hbar * t / m) ** 2
    phase = t / hbar * 2 * m * hbar**2 * (x - a) ** 2 / (m**2 + 4 * hbar**2 * t**2)
    packet = (
        (2 / sp.pi) ** R(1, 4)
        / sp.sqrt(1 + 2 * sp.I * hbar * t / m)
        * sp.exp(-((x - a) ** 2) / spread + sp.I * phase)
    )
    left = sp.I * hbar * packet.diff(t) + hbar**2 / (2 * m) * packet.diff(x, 2)
    same("mq2a is a free packet", left / packet, 0)
    real = packet.subs(t, 0)
    same("mq2a III", sp.integrate(real * real.diff(x), (x, -sp.oo, sp.oo)), 0)

    up = sp.Matrix([sp.I, 1]) / sp.sqrt(2)
    down = sp.Matrix([sp.I, -1]) / sp.sqrt(2)
    state = (up + down) / sp.sqrt(2)
    spin_z = hbar / 2 * sp.diag(1, -1)
    same("mq3a", (state.H * spin_z * state)[0], hbar / 2)

    energy = sp.diag(1, -1, -2)
    first = sp.Matrix([[0, 1, 0], [1, 0, 0], [0, 0, -1]])
    second = sp.Matrix([[0, 0, 0], [0, 0, 1], [0, 1, 0]])
    third = sp.Matrix([0, 0, 1])
    same("mq4a I", (energy * first - first * energy)[0, 1], 2)
    same_matrix("mq4a II energy", energy * third, -2 * third)
    same_matrix("mq4a II A", first * third, -third)
    same_matrix("mq4a III", sp.Matrix(second.diagonal()), sp.zeros(1, 3))

    wave_in, decay, edge = positive("k kappa x_0")
    inside, outside = sp.sin(wave_in * x), sp.exp(-decay * (x - edge))
    matching = inside.diff(x) / inside - outside.diff(x) / outside
    same("mq6a II", matching.subs(x, edge), wave_in * sp.cot(wave_in * edge) + decay)

    levels = sp.Matrix([[1, -1], [-1, 1]]).eigenvals()
    same("mq7a sum", sum(levels), 2)
    same("mq7a product", sp.prod(levels), 0)

    ground = (m * w / (sp.pi * hbar)) ** R(1, 4) * sp.exp(-m * w * x**2 / (2 * hbar))
    excited = ground * sp.sqrt(2 * m * w / hbar) * x
    everywhere = (x, -sp.oo, sp.oo)
    crossed = sp.integrate(ground * x * excited, everywhere)
    same("mq8a II", crossed, sp.sqrt(hbar / (2 * m * w)))
    place = sp.integrate(x**2 * excited**2, everywhere)
    motion = hbar**2 * sp.integrate(excited.diff(x) ** 2, everywhere)
    same("mq8a III", sp.sqrt(place * motion), 3 * hbar / 2)


def heat():
    constant, gas, start, end, t0 = positive("C R V_i V_f T_0")
    volume = positive("V")

    # A number for gamma keeps the integral to one case.
    gamma = R(5, 3)
    pressure = constant / volume**gamma
    work = sp.integrate(pressure, (volume, start, end))
    ends = pressure.subs(volume, end) * end - pressure.subs(volume, start) * start
    same("te1a", work, ends / (1 - gamma))

    expansion = sp.integrate(gas * 2 * t0 / volume, (volume, start / 3, start))
    compression = sp.integrate(gas * t0 / volume, (volume, start, start / 3))
    heating = R(3, 2) * gas * t0
    same("te2a work", expansion, 2 * gas * t0 * sp.log(3))
    same("te2a heat", R(3, 2) * gas * (t0 - 2 * t0), -3 * gas * t0 / 2)
    same(
        "te2a efficiency",
        (expansion + compression) / (heating + expansion),
        sp.log(3) / (R(3, 2) + 2 * sp.log(3)),
    )

    near("te3a", 1.0 * 0.1 * (100 - 0) / 2, 5)


mechanics()
electromagnetism()
statistics()
modern()
quantum()
heat()
