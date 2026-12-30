"""Recalculates the 2012-1 solutions."""
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def hollow_cylinder():
    a, b, h, sigma, eps, V0, r = positive("a b h sigma epsilon V0 r")
    V = V0 * sp.log(b / r) / sp.log(b / a)
    same("em1 (b) Laplace", (r * V.diff(r)).diff(r), 0)
    same("em1 (b) contacts", V.subs(r, a) + V.subs(r, b), V0)

    E = -V.diff(r)
    same("em1 (b)", E, V0 / (r * sp.log(b / a)))
    charge = eps * E.subs(r, a) * 2 * sp.pi * a * h
    same("em1 (c)", charge, 2 * sp.pi * eps * h * V0 / sp.log(b / a))
    same("em1 (d)", V0 / (sigma * E * 2 * sp.pi * r * h), sp.log(b / a) / (2 * sp.pi * sigma * h))


def uneven_current():
    a, I, mu0, r, s = positive("a I mu0 r s")
    J = I / (4 * a) / s * sp.sin(sp.pi * s / a)
    inside = sp.integrate(sp.expand(J * 2 * sp.pi * s), (s, 0, r))
    same("em2 (a)", inside.subs(r, a), I)
    B = mu0 * inside / (2 * sp.pi * r)
    same("em2 (c)", B, mu0 * I / (4 * sp.pi * r) * (1 - sp.cos(sp.pi * r / a)))
    same("em2 (d) axis", sp.limit(B / r, r, 0), sp.pi * mu0 * I / (8 * a**2))
    same("em2 (d) edge slope", B.diff(r).subs(r, a), (mu0 * I / (2 * sp.pi * r)).diff(r).subs(r, a))
    x = sp.symbols("x")
    near("em2 (d) maximum", float(sp.nsolve(x * sp.sin(x) - 1 + sp.cos(x), x, 2.3)) / 3.14159265, 0.74)


def bohr():
    m, e, eps0, h, n, Z, r = positive("m e epsilon0 h n Z r")
    pull = Z * e**2 / (4 * sp.pi * eps0)
    momentum = n * h / (2 * sp.pi)
    radius = sp.solve(momentum**2 / (m * r**3) - pull / r**2, r)[0]
    same("fm1 (b) radius", radius.subs(Z, 1), eps0 * h**2 * n**2 / (sp.pi * m * e**2))
    energy = momentum**2 / (2 * m * radius**2) - pull / radius
    same("fm1 (b), (c)", energy, -(Z**2) * m * e**4 / (8 * eps0**2 * h**2 * n**2))
    near("fm1 (c)", 9 * 13.6, 122, 0.5)
    near("fm1 (d)", 1240 / (13.6 * (1 / 4 - 1 / 16)), 486, 0.5)


def sodium():
    points = [(4.39, 0), (5.35, 0.41), (6.86, 1.0), (7.29, 1.12), (8.02, 1.54), (9.42, 2.08), (11.68, 2.79)]
    mean_f, mean_v = (sum(values) / len(points) for values in zip(*points))
    slope = sum((f - mean_f) * (v - mean_v) for f, v in points) / sum((f - mean_f) ** 2 for f, _ in points)
    start = mean_f - mean_v / slope
    near("fm2 (a) in 1e-15 eV s", slope * 10, 4, 0.2)
    near("fm2 (b)", slope * start, 1.8, 0.1)
    near("fm2 (c)", slope * (10 - start), 2.2, 0.1)


def finite_bodies():
    C, T1, T2, T = positive("C T1 T2 T")
    entropy = lambda end: sum(sp.integrate(C / T, (T, start, end)) for start in (T1, T2))
    same("te1 (b)", sp.expand_log(entropy((T1 + T2) / 2), force=True), sp.expand_log(C * sp.log((T1 + T2) ** 2 / (4 * T1 * T2)), force=True))
    end = sp.sqrt(T1 * T2)
    same("te1 (c)", sp.expand_log(entropy(end), force=True), 0)
    same("te1 (d)", C * (T2 - end) - C * (end - T1), C * (sp.sqrt(T2) - sp.sqrt(T1)) ** 2)


def comet():
    G, M, m, E, L = positive("G M m E L")
    closest = G * M * m / (2 * E) * (sp.sqrt(1 + 2 * E * L**2 / (G**2 * M**2 * m**3)) - 1)
    same("mc1 (b)", sp.expand(E * closest**2 + G * M * m * closest - L**2 / (2 * m)), 0)
    r = positive("r")
    speed = sp.sqrt(G * M / r)
    same("mc1 (c) energy", m * speed**2 / 2 - G * M * m / r, -G * M * m / (2 * r))
    same("mc1 (c) momentum", m * r * speed, m * sp.sqrt(G * M * r))


def soft_spring():
    k = 2 * 4e-3 / 0.02**2
    near("mc2 (a)", k, 20)
    near("mc2 (b) at -4 cm", 0.04 * k, 0.8)
    near("mc2 (b) at 3 cm", -0.03 * k, -0.6)
    near("mc2 (c)", (2 * 9e-3 / 0.45) ** 0.5, 0.2, 0.001)
    near("mc2 (d) in mJ", 9 - k * 0.02**2 / 2 * 1e3, 5)
    near("mc2 (e)", -((2 * 16e-3 / k) ** 0.5), -0.04, 0.001)


def corrected_well():
    a, x, W0 = positive("a x W0")
    n = sp.symbols("n", integer=True, positive=True)
    wave = sp.sqrt(2 / a) * sp.sin(n * sp.pi * x / a)
    same("mq1 (b) norm", sp.integrate(wave**2, (x, 0, a)), 1)
    same("mq1 (b) energy", -wave.diff(x, 2) / wave, (n * sp.pi / a) ** 2)
    same("mq1 (c)", sp.integrate(wave.subs(n, 1) ** 2 * W0 * sp.sin(sp.pi * x / a), (x, 0, a)), 8 * W0 / (3 * sp.pi))


def tilted_spin():
    angle, turn = sp.symbols("theta phi", real=True)
    pauli = (sp.Matrix([[0, 1], [1, 0]]), sp.Matrix([[0, -sp.I], [sp.I, 0]]), sp.Matrix([[1, 0], [0, -1]]))
    n = (sp.sin(angle) * sp.cos(turn), sp.sin(angle) * sp.sin(turn), sp.cos(angle))
    spin = sum((c * s for c, s in zip(n, pauli)), sp.zeros(2, 2))
    stated = sp.Matrix([[sp.cos(angle), sp.exp(-sp.I * turn) * sp.sin(angle)], [sp.exp(sp.I * turn) * sp.sin(angle), -sp.cos(angle)]])
    plain = lambda matrix: matrix.applyfunc(lambda entry: sp.expand(entry, complex=True))
    same_matrix("mq2 (a)", plain(spin), plain(stated))
    same_matrix("mq2 (b)", (spin * spin).applyfunc(sp.simplify), sp.eye(2))

    up = sp.Matrix([sp.cos(angle / 2), sp.exp(sp.I * turn) * sp.sin(angle / 2)])
    same_matrix("mq2 (c)", plain(stated * up).applyfunc(sp.trigsimp), plain(up))
    same("mq2 (d)", (up[0] ** 2).subs(angle, sp.pi / 3), sp.Rational(3, 4))


def fast_gas():
    N, V, T, h, c, k, p = positive("N V T h c k p")
    single = V / h**3 * sp.integrate(4 * sp.pi * p**2 * sp.exp(-c * p / (k * T)), (p, 0, sp.oo))
    same("fe1 (a)", single, 8 * sp.pi * V * (k * T / (h * c)) ** 3)
    F = -N * k * T * (sp.log(single / N) + 1)
    same("fe1 (b)", -F.diff(V), N * k * T / V)
    entropy = N * k * (sp.log(8 * sp.pi * V / N * (k * T / (h * c)) ** 3) + 4)
    same("fe1 (c)", -F.diff(T), entropy)
    same("fe1 (d)", F + T * entropy, 3 * N * k * T)


for problem in (hollow_cylinder, uneven_current, bohr, sodium, finite_bodies, comet, soft_spring, corrected_well, tilted_spin, fast_gas):
    problem()
