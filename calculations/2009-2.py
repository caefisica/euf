"""Recalculates the 2009-2 solutions."""
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def struck_bar():
    m, M, l, v0 = positive("m M l v0")
    V = 2 * m * v0 / (M + 4 * m)
    spin = 12 * m * v0 / ((M + 4 * m) * l)
    v = (4 * m - M) * v0 / (4 * m + M)
    inertia = M * l**2 / 12
    same("mc1 momentum", m * v + M * V, m * v0)
    same("mc1 angular momentum", m * v * l / 2 + inertia * spin, m * v0 * l / 2)
    same("mc1 energy", m * v**2 + M * V**2 + inertia * spin**2, m * v0**2)


def spinning_hoop():
    m, R, g, w, t = positive("m R g omega t")
    angle = sp.Function("theta")(t)
    x, y = R * sp.sin(angle) * sp.cos(w * t), R * sp.sin(angle) * sp.sin(w * t)
    z = R * (1 - sp.cos(angle))
    T = m * sum(part.diff(t) ** 2 for part in (x, y, z)) / 2
    same("mc2 (a)", T, m * R**2 * (angle.diff(t) ** 2 + w**2 * sp.sin(angle) ** 2) / 2)
    L = sp.simplify(T) - m * g * z
    motion = L.diff(angle.diff(t)).diff(t) - L.diff(angle)
    stated = (w**2 * sp.cos(angle) - g / R) * sp.sin(angle)
    same("mc2 (c)", motion.subs(angle.diff(t, 2), stated), 0)


def compton_design():
    wavelength = 1239.8 / 1e4
    near("fm1 (b)", wavelength, 0.124)
    thickness = 3 / (3e22 * 4e-20)
    near("fm1 (e)", thickness, 2.5e-3)
    bragg = lambda length: sp.deg(sp.asin(length / (2 * 0.31))).evalf()
    near("fm1 (f)", bragg(wavelength), 11.5)
    near("fm1 (f) at 135°", bragg(wavelength + 0.002426 * (1 - sp.cos(3 * sp.pi / 4).evalf())), 12, tolerance=0.02)


def helium_ion():
    electron, charge, eps0, hbar, joule = 9.109e-31, 1.602e-19, 8.854e-12, 1.0546e-34, 1.602e-19
    level = lambda n: -4 * electron * charge**4 / (2 * (4 * 3.14159265 * eps0 * hbar * n) ** 2) / joule
    for n, stated in enumerate((-54.4, -13.6, -6.04, -3.40, -2.18), start=1):
        near(f"fm2 (a) n={n}", level(n), stated)
    near("fm2 (c)", 1239.8 / (level(4) - level(3)), 470)
    near("fm2 (c) ultraviolet", level(5) - level(3), 3.87)
    near("fm2 (c) infrared", level(5) - level(4), 1.22)
    photon = 1239.8 / 120 * joule
    near("fm2 (d)", (2 * photon / 6.64e-27) ** 0.5, 2.2e4, tolerance=0.02)


def polar_gas():
    u = sp.symbols("u", real=True)
    x = positive("x")
    A = 2 * sp.pi * sp.integrate(sp.exp(x * u), (u, -1, 1))
    same("fe1 (a)", (A - 4 * sp.pi * sp.sinh(x) / x).rewrite(sp.exp), 0)
    mean = 2 * sp.pi * sp.integrate(u * sp.exp(x * u), (u, -1, 1)) / A
    langevin = sp.coth(x) - 1 / x
    same("fe1 (b)", (mean - langevin).rewrite(sp.exp), 0)
    same("fe1 (c) saturation", sp.limit(langevin.rewrite(sp.exp), x, sp.oo), 1)
    same("fe1 (d)", sp.series(langevin, x, 0, 3).removeO().coeff(x, 1), sp.Rational(1, 3))


def moving_wire():
    q, lam, eps0, c, y1, beta = positive("q lambda epsilon0 c y1 beta")
    v = beta * c
    mu0, gamma = 1 / (eps0 * c**2), 1 / sp.sqrt(1 - beta**2)
    rest = sp.Matrix([0, -q * lam / (2 * sp.pi * eps0 * y1), 0])
    current = gamma * lam * v
    E = sp.Matrix([0, -gamma * lam / (2 * sp.pi * eps0 * y1), 0])
    B = sp.Matrix([0, 0, mu0 * current / (2 * sp.pi * y1)])
    force = q * (E + sp.Matrix([-v, 0, 0]).cross(B))
    same_matrix("em1 (c)", force, rest / gamma)


def coated_sphere():
    Q, eps0, a, r, gap, k = positive("Q epsilon0 a r g k")
    b = a + gap
    inside, outside = Q / (4 * sp.pi * eps0 * k * r**2), Q / (4 * sp.pi * eps0 * r**2)
    V = sp.integrate(inside, (r, a, b)) + sp.integrate(outside, (r, b, sp.oo))
    stated = Q / (4 * sp.pi * eps0) * (1 / b + (1 / a - 1 / b) / k)
    same("em2 (b)", V, stated)
    P = eps0 * (k - 1) * inside
    same("em2 (c) volume", (r**2 * P).diff(r), 0)
    same("em2 (c) surface", P.subs(r, a), (k - 1) / k * Q / (4 * sp.pi * a**2))
    shell = 4 * sp.pi * r**2 * eps0 / 2
    U = sp.integrate(shell * k * inside**2, (r, a, b)) + sp.integrate(shell * outside**2, (r, b, sp.oo))
    same("em2 (d)", U, Q * stated / 2)


def electron_in_sphere():
    r, a, m, hbar, volume = positive("r a m hbar V")
    psi = sp.sin(sp.pi * r / a) / (r * sp.sqrt(2 * sp.pi * a))
    energy = sp.pi**2 * hbar**2 / (2 * m * a**2)
    laplacian = (r**2 * psi.diff(r)).diff(r) / r**2
    same("mq1 (b) equation", -(hbar**2) / (2 * m) * laplacian, energy * psi)
    same("mq1 (b) norm", sp.integrate(sp.expand(4 * sp.pi * r**2 * psi**2), (r, 0, a)), 1)
    by_volume = sp.pi**2 * hbar**2 / (2 * m) * (4 * sp.pi / (3 * volume)) ** sp.Rational(2, 3)
    size = 4 * sp.pi * a**3 / 3
    same("mq1 (c)", by_volume.subs(volume, size), energy)
    same("mq1 (d)", -by_volume.diff(volume).subs(volume, size), sp.pi * hbar**2 / (4 * m * a**5))


def two_spins():
    a0, t = positive("a0 t")
    X, Y, Z = sp.Matrix([[0, 1], [1, 0]]), sp.Matrix([[0, -sp.I], [sp.I, 0]]), sp.Matrix([[1, 0], [0, -1]])
    dot = sp.zeros(4)
    for pauli in (X, Y, Z):
        dot += sp.kronecker_product(pauli, pauli)
    stated = sp.Matrix([[1, 0, 0, 0], [0, -1, 2, 0], [0, 2, -1, 0], [0, 0, 0, 1]])
    same_matrix("mq2 (a)", dot, stated)
    same_matrix("mq2 (b) triplet", stated * sp.Matrix([0, 1, 1, 0]), sp.Matrix([0, 1, 1, 0]))
    same_matrix("mq2 (b) singlet", stated * sp.Matrix([0, 1, -1, 0]), -3 * sp.Matrix([0, 1, -1, 0]))

    state = sp.exp(sp.I * a0 * t) * sp.Matrix([0, sp.cos(2 * a0 * t), -sp.I * sp.sin(2 * a0 * t), 0])
    same_matrix("mq2 (c) start", state.subs(t, 0), sp.Matrix([0, 1, 0, 0]))
    same_matrix("mq2 (c)", sp.I * state.diff(t), a0 * stated * state)


def heat_cycle():
    T, S, C, alpha, r = positive("T S C alpha r")
    enters, leaves = alpha * T * (r * S - S), T * (S - r * S)
    total = enters + leaves
    same("te1 (a)", total, (alpha - 1) * (r - 1) * T * S)
    same("te1 (b)", total / enters, 1 - 1 / alpha)
    squeeze, expand = -C * (alpha * T - T), -C * (T - alpha * T)
    same("te1 (c)", squeeze + enters + expand + leaves, total)


for problem in (
    struck_bar, spinning_hoop, compton_design, helium_ion, polar_gas,
    moving_wire, coated_sphere, electron_in_sphere, two_spins, heat_cycle,
):
    problem()
