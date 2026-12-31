"""Recalculates the 2010-1 solutions."""
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def molecule():
    A, b, x, mu = positive("A b x mu")
    V = A * ((b / x) ** 12 - 2 * (b / x) ** 6)
    same("mc1 (a)", V.diff(x).subs(x, b), 0)
    same("mc1 (b)", sp.limit(V, x, sp.oo) - V.subs(x, b), A)
    stiffness = V.diff(x, 2).subs(x, b)
    same("mc1 (c)", stiffness, 72 * A / b**2)
    same("mc1 (c) frequency", sp.sqrt(stiffness / mu), 6 / b * sp.sqrt(2 * A / mu))


def high_jump():
    m, l, v0, g, r, tilt = positive("m l v0 g r theta")
    inertia = sp.integrate(r**2 * m / l, (r, 0, l))
    same("mc2 (a)", inertia, m * l**2 / 3)
    spin = m * v0 * l / 2 * sp.sin(tilt) / inertia
    rise = spin * l / 2 * sp.cos(tilt)
    same("mc2 (c)", rise, sp.Rational(3, 4) * v0 * sp.sin(tilt) * sp.cos(tilt))
    same("mc2 (d)", rise**2 / (2 * g), 9 * v0**2 * sp.sin(tilt) ** 2 * sp.cos(tilt) ** 2 / (32 * g))


def neutron_beam():
    h, k, mass, energy = 6.626e-34, 1.381e-23, 1.675e-27, 0.0133 * 1.602e-19
    p = (2 * mass * energy) ** 0.5
    near("fm1 (a) Å", h / p * 1e10, 2.48)
    near("fm1 (b)", 2 * energy / (3 * k), 100, tolerance=0.05)
    near("fm1 (d)", h / (2 * sp.pi.evalf()) / (2 * 1e-4 * p) * 1e7, 2, tolerance=0.02)

    x = sp.symbols("x", real=True)
    s = positive("s")
    density = sp.exp(-(x**2) / s**2) / (s * sp.sqrt(sp.pi))
    same("fm1 (c)", sp.integrate(density, (x, -sp.oo, sp.oo)), 1)
    same("fm1 (d) spread", sp.integrate(x**2 * density, (x, -sp.oo, sp.oo)), s**2 / 2)


def muonic_hydrogen():
    reduced = 207 * 1836 / (207 + 1836)
    near("fm2 (a)", reduced, 186)
    near("fm2 (b)", 5.292e-11 / reduced * 1e13, 2.8, tolerance=0.02)
    near("fm2 (c)", 4 / (3 * reduced * 1.0974e7) * 1e10, 6.5)
    near("fm2 (d) limit", 1 / (reduced * 1.0974e7) * 1e10, 4.9)


def interacting_gas():
    V, T, N, a, b, k, m, hbar, v = positive("V T N a b k m hbar v")
    log_z = N * sp.log((V - N * b) / N) + 3 * N / 2 * sp.log(m * k * T / (2 * sp.pi * hbar**2)) + N**2 * a / (V * k * T)
    F = -k * T * log_z
    P = -F.diff(V).subs(V, N * v)
    same("fe1 (b)", (P + a / v**2) * (v - b), k * T)
    u = (k * T**2 * log_z.diff(T) / N).subs(V, N * v)
    same("fe1 (c)", u, 3 * k * T / 2 - a / v)
    change = positive("d")
    cooled = sp.solve(u - u.subs({T: T - change, v: 2 * v}, simultaneous=True), change)[0]
    same("fe1 (d)", cooled, a / (3 * k * v))


def coaxial_cable():
    V, R, a, r, mu0, ratio = positive("V R a r mu0 q")
    b = a * (1 + ratio)
    E = V / (r * sp.log(b / a))
    same("em1 (a)", sp.expand_log(sp.integrate(E, (r, a, b))), V)
    B = mu0 * V / (2 * sp.pi * R * r)
    S = E * B / mu0
    same("em1 (c)", S, V**2 / (2 * sp.pi * R * sp.log(b / a) * r**2))
    same("em1 (d)", sp.expand_log(sp.integrate(S * 2 * sp.pi * r, (r, a, b))), V**2 / R)


def image_charge():
    x, y, D, Q, eps0 = positive("x y D Q epsilon0")
    r1, r2 = sp.sqrt(x**2 + y**2), sp.sqrt((2 * D - x) ** 2 + y**2)
    V = Q / (4 * sp.pi * eps0) * (1 / r1 - 1 / r2)
    same("em2 (b) plate", V.subs(x, D), 0)
    same("em2 (b) x", -V.diff(x), Q / (4 * sp.pi * eps0) * (x / r1**3 + (2 * D - x) / r2**3))
    same("em2 (b) y", -V.diff(y), Q * y / (4 * sp.pi * eps0) * (1 / r1**3 - 1 / r2**3))
    density = eps0 * V.diff(x).subs(x, D)
    same("em2 (c)", density, -Q * D / (2 * sp.pi * (D**2 + y**2) ** sp.Rational(3, 2)))
    same("em2 (c) total", sp.integrate(sp.simplify(density * 2 * sp.pi * y), (y, 0, sp.oo)), -Q)


def expanding_well():
    x = sp.symbols("x", real=True)
    L = positive("L")
    before = lambda f: sp.integrate(f, (x, -L / 2, L / 2))
    ground, excited = sp.sqrt(2 / L) * sp.cos(sp.pi * x / L), sp.sqrt(2 / L) * sp.sin(2 * sp.pi * x / L)
    same("mq1 (a) ground", before(ground**2), 1)
    same("mq1 (a) excited", before(excited**2), 1)
    wide, wide_excited = sp.cos(sp.pi * x / (2 * L)) / sp.sqrt(L), sp.sin(sp.pi * x / L) / sp.sqrt(L)
    same("mq1 (b)", before(ground * wide_excited), 0)
    same("mq1 (c)", before(ground * wide) ** 2, 64 / (9 * sp.pi**2))
    near("mq1 (c) number", (64 / (9 * sp.pi**2)).evalf(), 0.72)
    same("mq1 (d)", 1 - before(wide**2), sp.Rational(1, 2) - 1 / sp.pi)
    near("mq1 (d) number", (sp.Rational(1, 2) - 1 / sp.pi).evalf(), 0.18, tolerance=0.02)


def pauli_matrices():
    a, b = sp.symbols("a b")
    turn, slide = sp.symbols("alpha beta", real=True)
    X, Y, Z = sp.Matrix([[0, 1], [1, 0]]), sp.Matrix([[0, -sp.I], [sp.I, 0]]), sp.Matrix([[1, 0], [0, -1]])
    same_matrix("mq2 (a)", Y * X - X * Y, -2 * sp.I * Z)
    for sign in (1, -1):
        same_matrix("mq2 (a) x", X * sp.Matrix([1, sign]), sign * sp.Matrix([1, sign]))
        same_matrix("mq2 (a) y", Y * sp.Matrix([1, sign * sp.I]), sign * sp.Matrix([1, sign * sp.I]))

    state = sp.Matrix([b, a])
    same_matrix("mq2 (b) x", X * state, sp.Matrix([a, b]))
    same_matrix("mq2 (b) y", Y * state, sp.Matrix([-sp.I * a, sp.I * b]))
    same_matrix("mq2 (b) z", Z * state, sp.Matrix([b, -a]))

    U = lambda angle: sp.cos(angle) * sp.eye(2) + sp.I * sp.sin(angle) * X
    same_matrix("mq2 (c)", U(turn).diff(turn), sp.I * X * U(turn))
    same_matrix("mq2 (d) unitary", U(turn).H * U(turn), sp.eye(2))
    free = U(3 * sp.pi + sp.I * slide).applyfunc(lambda entry: sp.expand(entry, complex=True))
    same_matrix("mq2 (d) hermitian", free, free.H)


def heated_body():
    C, T, T1, T2 = positive("C T T1 T2")
    x = T1 / T2
    body = sp.integrate(C / T, (T, T1, T2))
    store = -C * (T2 - T1) / T2
    same("te1 (a)", sp.expand_log(body), sp.expand_log(-C * sp.log(x)))
    same("te1 (b)", store, -C * (1 - x))
    same("te1 (c)", sp.expand_log(body + store), sp.expand_log(C * (x - 1 - sp.log(x))))


for problem in (
    molecule, high_jump, neutron_beam, muonic_hydrogen, interacting_gas,
    coaxial_cable, image_charge, expanding_well, pauli_matrices, heated_body,
):
    problem()
