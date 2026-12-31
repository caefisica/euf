"""Recalculates the 2011-1 solutions."""
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def bullet_in_disc():
    m, M, R, v = positive("m M R v")
    V = m * v / (M + m)
    inertia = M * R**2 / 2 + m * R**2
    w = m * v * R * sp.sin(sp.pi / 6) / inertia
    same("mc1 (b)", w, m * v / ((M + 2 * m) * R))
    change = (M + m) * V**2 / 2 + inertia * w**2 / 2 - m * v**2 / 2
    same("mc1 (c)", change, -m * v**2 / 2 * (1 - m / (M + m) - m / (2 * (M + 2 * m))))


def inside_a_cone():
    m, g, t, r0, spin = positive("m g t r0 p_phi")
    slope = sp.symbols("alpha", positive=True)
    r, turn = sp.Function("r")(t), sp.Function("phi")(t)
    place = sp.Matrix([r * sp.sin(slope) * sp.cos(turn), r * sp.sin(slope) * sp.sin(turn), r * sp.cos(slope)])
    T = m * place.diff(t).dot(place.diff(t)) / 2
    same("mc2 (a)", T, m / 2 * (r.diff(t) ** 2 + r**2 * turn.diff(t) ** 2 * sp.sin(slope) ** 2))
    L = T - m * g * r * sp.cos(slope)
    radial = (L.diff(r.diff(t)).diff(t) - L.diff(r)) / m
    same("mc2 (b)", radial, r.diff(t, 2) - r * turn.diff(t) ** 2 * sp.sin(slope) ** 2 + g * sp.cos(slope))

    x = positive("x")
    pull = spin**2 / (m**2 * x**3 * sp.sin(slope) ** 2) - g * sp.cos(slope)
    balance = sp.solve(pull.subs(x, r0), spin**2)[0]
    stiffness = -pull.diff(x).subs(x, r0).subs(spin**2, balance)
    same("mc2 (e)", stiffness, 3 * g * sp.cos(slope) / r0)
    revolution = balance / (m * r0**2 * sp.sin(slope) ** 2) ** 2
    same("mc2 (e) ratio", stiffness / revolution, 3 * sp.sin(slope) ** 2)


def ground_state_electron():
    a0, r = positive("a0 r")
    density = 4 * sp.pi * r**2 * sp.exp(-2 * r / a0) / (sp.pi * a0**3)
    same("fm1 norm", sp.integrate(density, (r, 0, sp.oo)), 1)
    same("fm1 (c)", sp.solve(density.diff(r), r)[0], a0)
    same("fm1 (d)", sp.integrate(r * density, (r, 0, sp.oo)), sp.Rational(3, 2) * a0)


def merging_particles():
    speed = sp.Rational(4, 5)
    gamma = 1 / sp.sqrt(1 - speed**2)
    p, E = gamma * speed, gamma + 1
    same("fm2 (a) p", p, sp.Rational(4, 3))
    same("fm2 (a) E", E, sp.Rational(8, 3))
    same("fm2 (b)", p / E, sp.Rational(1, 2))
    same("fm2 (c)", sp.sqrt(E**2 - p**2), 4 / sp.sqrt(3))
    near("fm2 (c) number", 4 / 3**0.5, 2.31)


def carnot_cycle():
    n, R, T, V, s0, k, VA, VB = positive("n R T V s0 k V_A V_B")
    hot, cold = positive("T_q T_f")
    S = lambda T, V, n: n * R * (sp.Rational(3, 2) * sp.log(T) + sp.log(V / n)) + n * s0
    same("te1 (a) in T", S(T, V, n).diff(T), sp.Rational(3, 2) * n * R / T)
    same("te1 (a) in V", S(T, V, n).diff(V), n * R / V)
    same("te1 (a) extensive", S(T, k * V, k * n), k * S(T, V, n))

    VC, VD = (volume * (hot / cold) ** sp.Rational(3, 2) for volume in (VB, VA))
    isotherm = lambda T, start, end: sp.integrate(n * R * T / V, (V, start, end))
    first, third = isotherm(hot, VA, VB), isotherm(cold, VC, VD)
    adiabatic = sp.integrate(n * R * hot * (VB / V) ** sp.Rational(2, 3) / V, (V, VB, VC))
    same("te1 (b) 2", adiabatic, sp.Rational(3, 2) * n * R * (hot - cold))
    same("te1 (c)", sp.simplify(sp.expand_log((first + third) / first)), 1 - cold / hot)


def charged_powder():
    rho, eps0, R, r, s = positive("rho epsilon0 R r s")
    E = rho * r / (2 * eps0)
    same("em1 (a)", (r * E).diff(r) / r, rho / eps0)
    same("em1 (b)", sp.integrate(E.subs(r, s), (s, r, R)), rho * (R**2 - r**2) / (4 * eps0))


def wave_in_plasma():
    n, e, m, w, k, eps0, mu0 = positive("n e m omega k epsilon0 mu0")
    E = sp.Matrix([1, 0, 0])
    K = sp.Matrix([0, 0, k])
    J = n * e * (sp.I * e / (m * w)) * E
    B = K.cross(E) / w
    ampere = sp.I * K.cross(B) - mu0 * J + sp.I * mu0 * eps0 * w * E
    allowed = sp.solve(ampere[0], k**2)[0]
    same("em2 (c)", allowed / (mu0 * eps0) + n * e**2 / (m * eps0), w**2)


def probability_current():
    x, t = sp.symbols("x t", real=True)
    m, hbar = positive("m hbar")
    wave, mirror, V = (sp.Function(name) for name in ("Psi", "Psi_star", "V"))
    psi, star = wave(x, t), mirror(x, t)
    rate = (-(hbar**2) / (2 * m) * psi.diff(x, 2) + V(x) * psi) / (sp.I * hbar)
    mirror_rate = (-(hbar**2) / (2 * m) * star.diff(x, 2) + V(x) * star) / (-sp.I * hbar)
    change = sp.expand(star * rate + psi * mirror_rate)
    same("mq1 (a)", change, sp.I * hbar / (2 * m) * (star * psi.diff(x, 2) - psi * star.diff(x, 2)))
    current = hbar / (2 * m * sp.I) * (star * psi.diff(x) - psi * star.diff(x))
    same("mq1 (b)", change + current.diff(x), 0)

    k, width = positive("k width")
    packet = sp.exp(-(x**2) / (2 * width) + sp.I * k * x) / (sp.pi * width) ** sp.Rational(1, 4)
    moving = sp.simplify(current.subs(star, sp.conjugate(packet)).subs(psi, packet).doit())
    same("mq1 (c)", sp.integrate(moving, (x, -sp.oo, sp.oo)), hbar * k / m)


def ladders():
    size = 6
    lower = sp.Matrix(size, size, lambda row, column: sp.sqrt(column) if row == column - 1 else 0)
    number = lower.T * lower
    same_matrix("mq2 (a) lower", number * lower, lower * (number - sp.eye(size)))
    inner = (lower * lower.T - lower.T * lower)[: size - 1, : size - 1]
    same_matrix("mq2 (b)", inner, sp.eye(size - 1))

    fermi = sp.Matrix([[0, 1], [0, 0]])
    count = fermi.T * fermi
    same_matrix("mq2 (c) relation", fermi * fermi.T + count, sp.eye(2))
    same_matrix("mq2 (c) lower", count * fermi, fermi * (sp.eye(2) - count))
    same_matrix("mq2 (c) raise", count * fermi.T, fermi.T * (sp.eye(2) - count))
    same_matrix("mq2 (d)", count, sp.diag(0, 1))


def photon_gas():
    T, V, a, beta, e, x = positive("T V a beta epsilon x")
    u = a * T**4
    s = 4 * u / (3 * T)
    same("fe1 (a) dV", T * s - u / 3, u)
    same("fe1 (a) dT", T * s.diff(T), u.diff(T))
    same("fe1 (b) i", sp.log(1 - sp.exp(-beta * e)).diff(e) / beta, 1 / (sp.exp(beta * e) - 1))
    near("fe1 (b) ii", sp.Integral(x**3 / (sp.exp(x) - 1), (x, 0, 60)).evalf(), sp.N(sp.pi**4 / 15))


for problem in (
    bullet_in_disc, inside_a_cone, ground_state_electron, merging_particles, carnot_cycle,
    charged_powder, wave_in_plasma, probability_current, ladders, photon_gas,
):
    problem()
