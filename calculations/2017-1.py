"""Recalculates the 2017-1 solutions."""
from math import log, pi, sqrt, tan

import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)

LIGHT_SPEED, ELECTRON, CHARGE, PLANCK = 2.998e8, 9.109e-31, 1.602e-19, 6.626e-34


def pendulum():
    length, period = 4.00, 40.0 / 10
    gravity = 4 * 9.86960 * length / period**2
    relative = sqrt((0.02 / length) ** 2 + (2 * 0.05 / period) ** 2)
    near("mc1 (b) g", gravity, 9.87)
    near("mc1 (b) error", gravity * relative, 0.25, 0.02)
    near("mc1 (b) rounded error", round(gravity * relative, 1), 0.3)
    near("mc1 (b) added errors", 0.02 / length + 2 * 0.05 / period, 0.03)

    near("mc1 (b) sphere", 2 * 0.08**2 / (5 * length**2), 0.0002, 0.25)
    wire = 0.0074 / 10
    period_squared = (1 + wire / 3) / (1 + wire / 2)
    near("mc1 (b) wire", 1 - period_squared, wire / 6)
    near("mc1 (b) wire size", wire / 6, 0.0001, 0.25)
    near("mc1 (b) amplitude", (0.10 / length) ** 2 / 8, 0.00008, 0.03)


def table_and_rope():
    M, m, g, length, t = positive("M m g l t")
    r, theta = sp.Function("r")(t), sp.Function("theta")(t)
    motion = lambda lagrangian, q: lagrangian.diff(q.diff(t)).diff(t) - lagrangian.diff(q)

    a, tension = sp.symbols("a T")
    common = sp.solve([tension - M * a, M * g - tension - M * a], [a, tension])
    same("mc2 (a)", common[a], g / 2)

    hanging = sp.Matrix([r * sp.sin(theta), -r * sp.cos(theta)])
    lagrangian = M * r.diff(t) ** 2 / 2 + M * hanging.diff(t).dot(hanging.diff(t)) / 2 - M * g * hanging[1]
    same("mc2 (b) lagrangian", lagrangian, M * r.diff(t) ** 2 + M * r**2 * theta.diff(t) ** 2 / 2 + M * g * r * sp.cos(theta))
    same("mc2 (b) r", motion(lagrangian, r), M * (2 * r.diff(t, 2) - r * theta.diff(t) ** 2 - g * sp.cos(theta)))
    same("mc2 (b) theta", motion(lagrangian, theta), M * r * (r * theta.diff(t, 2) + 2 * r.diff(t) * theta.diff(t) + g * sp.sin(theta)))

    depth = sp.Symbol("s", positive=True)
    rope_energy = -sp.integrate(m / length * g * depth, (depth, 0, r))
    heavy = (2 * M + m) * r.diff(t) ** 2 / 2 + M * g * r - rope_energy
    same("mc2 (c) lagrangian", heavy, (2 * M + m) * r.diff(t) ** 2 / 2 + M * g * r + m * g * r**2 / (2 * length))
    same("mc2 (c) motion", motion(heavy, r), (2 * M + m) * r.diff(t, 2) - M * g - m * g * r / length)


def inelastic_collision():
    m, c = positive("m c")
    speed = c * sp.sqrt(3) / 2
    gamma = 1 / sp.sqrt(1 - speed**2 / c**2)
    same("fm1 (a)", gamma, 2)

    energy, momentum = gamma * m * c**2 + m * c**2, gamma * m * speed
    final = momentum * c**2 / energy
    mass = sp.sqrt(energy**2 - momentum**2 * c**2) / c**2
    same("fm1 (b) V", final, 2 * speed / 3)
    same("fm1 (b) V/c", final / c, 1 / sp.sqrt(3))
    same("fm1 (b) M", mass, sp.sqrt(6) * m)

    kinetic = (1 / sp.sqrt(1 - final**2 / c**2) - 1) * mass * c**2
    same("fm1 (c)", kinetic, (3 - sp.sqrt(6)) * m * c**2)
    near("fm1 (c) number", 3 - sqrt(6), 0.55)


def ground_level(width, depth):
    """The lowest energy of a square well, with hbar = m = 1, from the even condition k tan(kL/2) = kappa."""
    low, high = 0.0, min(depth, (pi / width) ** 2 / 2)
    for _ in range(200):
        middle = (low + high) / 2
        k, kappa = sqrt(2 * middle), sqrt(2 * (depth - middle))
        if k * tan(k * width / 2) < kappa:
            low = middle
        else:
            high = middle
    return low


def finite_well():
    k, kappa, length = positive("k kappa L")
    B, C = kappa / k, 1
    mismatch = k * (B * sp.cos(k * length) - C * sp.sin(k * length)) + kappa * (B * sp.sin(k * length) + C * sp.cos(k * length))
    same("mq1 (c)", mismatch, 2 * kappa * sp.cos(k * length) - (k**2 - kappa**2) / k * sp.sin(k * length))

    level = ground_level(2.0, 3.0)
    near("mq1 (c) in E", tan(sqrt(2 * level) * 2.0), 2 * sqrt(level * (3 - level)) / (2 * level - 3), 1e-6)

    width, depth = 0.001, 3.0
    near("mq1 (d)", depth - ground_level(width, depth), depth**2 * width**2 / 2)


def stirling():
    R, T0, V0, V = positive("R T0 V0 V")
    work = lambda temperature, start, end: sp.integrate(R * temperature / V, (V, start, end))
    compression, expansion = work(T0, V0, V0 / 3), work(2 * T0, V0 / 3, V0)
    same("te1 (c)", sp.expand_log(expansion), 2 * R * T0 * sp.log(3))

    heating = sp.Rational(3, 2) * R * T0
    efficiency = (compression + expansion) / (heating + expansion)
    same("te1 (d)", sp.expand_log(efficiency), sp.log(3) / (sp.Rational(3, 2) + 2 * sp.log(3)))
    near("te1 (d) number", log(3) / (1.5 + 2 * log(3)), 0.30, 0.02)
    same("te1 (d) regenerator", sp.expand_log((compression + expansion) / expansion), sp.Rational(1, 2))


def two_rings():
    lam, b, eps, q, m = positive("lambda b epsilon q m")
    z = sp.Symbol("z", real=True)
    ring = lambda density, radius: density * 2 * sp.pi * radius / (4 * sp.pi * eps * sp.sqrt(z**2 + radius**2))

    potential = ring(-lam, b) + ring(2 * lam, 2 * b)
    same("em1 (a)", sp.expand(potential), sp.expand(lam * b / (2 * eps) * (4 / sp.sqrt(z**2 + 4 * b**2) - 1 / sp.sqrt(z**2 + b**2))))
    three_halves = sp.Rational(3, 2)
    field = lam * b * z / (2 * eps) * (4 / (z**2 + 4 * b**2) ** three_halves - 1 / (z**2 + b**2) ** three_halves)
    same("em1 (b)", sp.expand(-potential.diff(z)), sp.expand(field))

    stiffness = -q * field.diff(z).subs(z, 0)
    same("em1 (d)", stiffness / m, q * lam / (4 * eps * m * b**2))


def circular_wave():
    E0, k, c, eps, rho = positive("E0 k c epsilon rho")
    x, y, z, t, angle = sp.symbols("x y z t phi", real=True)
    phase = k * z - c * k * t

    electric = (E0 * sp.exp(sp.I * phase) * sp.Matrix([1, sp.I, 0])).applyfunc(lambda part: sp.re(sp.expand_complex(part)))
    same_matrix("em2 (a)", electric, E0 * sp.Matrix([sp.cos(phase), -sp.sin(phase), 0]))
    magnetic = E0 / c * sp.Matrix([sp.sin(phase), sp.cos(phase), 0])
    curl = sp.Matrix([-electric[1].diff(z), electric[0].diff(z), 0])
    same_matrix("em2 (b)", curl, -magnetic.diff(t))

    momentum = eps * electric.cross(magnetic)
    same_matrix("em2 (c)", momentum, sp.Matrix([0, 0, eps * E0**2 / c]))
    place = sp.Matrix([rho * sp.cos(angle), rho * sp.sin(angle), z])
    around = sp.Matrix([-sp.sin(angle), sp.cos(angle), 0])
    same_matrix("em2 (d)", place.cross(momentum), -eps * E0**2 * rho / c * around)


def excited_hydrogen():
    kinetic, rest = 22.0, ELECTRON * LIGHT_SPEED**2 / CHARGE
    momentum = sqrt(2 * ELECTRON * kinetic * CHARGE)
    near("fm2 (a) nm", PLANCK / momentum * 1e9, 0.26)
    near("fm2 (a) pc", momentum * LIGHT_SPEED / CHARGE, 4.74e3)
    near("fm2 (b)", 13.6 * (1 - 1 / 2**2), 10.2)

    hbar = PLANCK / (2 * pi) / CHARGE
    near("fm2 (c)", hbar / 2e-8, 3.3e-8)
    near("fm2 (c) estimate", hbar / 1e-8, 7e-8, 0.07)
    near("fm2 (c) share", hbar / 2e-8 / 10.2, 3e-9, 0.1)

    near("fm2 (d) energies", kinetic / rest, 4e-5, 0.1)
    near("fm2 (d) speed", momentum / ELECTRON / LIGHT_SPEED, 0.009, 0.05)
    near("fm2 (d) wavelength change", 1 - 1 / sqrt(1 + kinetic / (2 * rest)), 1e-5, 0.1)


def three_states():
    E1, E2, E3 = sp.symbols("E1 E2 E3", real=True)
    M23, t, hbar = sp.Symbol("M23"), *positive("t hbar")
    energy = sp.Matrix([[E1, 0, 0], [0, E2, M23], [0, sp.conjugate(M23), E3]])
    observable = sp.diag(2, 2, 1)
    commutator = energy * observable - observable * energy
    same_matrix("mq2 (b)", commutator, sp.Matrix([[0, 0, 0], [0, 0, -M23], [0, sp.conjugate(M23), 0]]))

    level = (E2 + E3) / 2 + sp.sqrt(((E2 - E3) / 2) ** 2 + M23 * sp.conjugate(M23))
    same("mq2 (c)", sp.expand((energy[1:, 1:] - level * sp.eye(2)).det()), 0)

    given = sp.Matrix([[1, 0, 0], [0, 3, 1], [0, 1, 3]])
    state = sp.exp(-3 * sp.I * t / hbar) * sp.Matrix([0, sp.cos(t / hbar), -sp.I * sp.sin(t / hbar)])
    same_matrix("mq2 (d) start", state.subs(t, 0), sp.Matrix([0, 1, 0]))
    same_matrix("mq2 (d) evolution", sp.I * hbar * state.diff(t), given * state)


def spin_one_ions():
    D, h, k, T, beta = positive("D h k T beta")
    one = sum(sp.exp(-beta * (D * s**2 - h * s)) for s in (-1, 0, 1))
    closed = 1 + 2 * sp.exp(-beta * D) * sp.cosh(beta * h)
    same("fe1 (a)", one.rewrite(sp.exp), closed.rewrite(sp.exp))

    energy = 2 * sp.exp(-beta * D) * (D * sp.cosh(beta * h) - h * sp.sinh(beta * h)) / closed
    same("fe1 (c)", -sp.log(closed).diff(beta), energy)

    without_field = energy.subs(h, 0).subs(beta, 1 / (k * T))
    boltzmann = sp.exp(D / (k * T))
    same("fe1 (d)", without_field.diff(T), k * (D / (k * T)) ** 2 * 2 * boltzmann / (boltzmann + 2) ** 2)


for problem in (
    pendulum, table_and_rope, inelastic_collision, finite_well, stirling,
    two_rings, circular_wave, excited_hydrogen, three_states, spin_one_ions,
):
    problem()
