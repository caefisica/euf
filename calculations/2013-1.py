"""Recalculates the 2013-1 solutions."""
import mpmath as mp
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def wire_and_plane():
    lam, eps0, a = positive("lambda epsilon0 a")
    x, y = sp.symbols("x y", real=True)
    unit = lam / (4 * sp.pi * eps0)
    alone = -unit * sp.log(((x - a) ** 2 + y**2) / a**2)
    distance = sp.sqrt((x - a) ** 2 + y**2)
    same("em1 (a) field", -alone.diff(x), lam / (2 * sp.pi * eps0 * distance) * (x - a) / distance)
    same("em1 (a) on the axis", alone.subs({x: 0, y: 0}), 0)

    V = unit * sp.log(((x + a) ** 2 + y**2) / ((x - a) ** 2 + y**2))
    same("em1 (b) on the plane", V.subs(x, 0), 0)
    sigma = -eps0 * V.diff(x).subs(x, 0)
    same("em1 (c)", sigma, -lam * a / (sp.pi * (y**2 + a**2)))
    same("em1 (d)", sp.integrate(sp.simplify(sigma), (y, -sp.oo, sp.oo)), -lam)


def spinning_ring():
    lam, a, b, mu0, inertia, B0 = positive("lambda a b mu0 I B0")
    slope = sp.symbols("slope", real=True)
    field = -sp.pi * b**2 * slope / (2 * sp.pi * a)
    torque = a * field * lam * 2 * sp.pi * a
    same("em2 (a) torque", torque, -sp.pi * lam * a * b**2 * slope)

    momentum = (torque / slope) * (0 - B0)
    current = lam * a * momentum / inertia
    same("em2 (b)", mu0 * current / (2 * a), sp.pi * mu0 * lam**2 * a * b**2 / (2 * inertia) * B0)


def photocell():
    h, c, e = 6.626e-34, 2.998e8, 1.602e-19
    photon = h * c / 480e-9
    near("fm1 (a) in 1e-19 J", photon / 1e-19, 4.1, 0.05)
    near("fm1 (a) in eV", photon / e, 2.6, 0.05)
    rate = 10 * 1e-4 / photon
    near("fm1 (b) in 1e15", rate / 1e15, 2.4, 0.05)
    near("fm1 (c) in 1e-5 A", 0.2 * rate * e / 1e-5, 7.7, 0.05)
    near("fm1 (d) in 100 nm", h * c / (2.2 * e) / 1e-7, 5.6, 0.05)


def oscillator():
    m, omega, hbar = positive("m omega hbar")
    x = sp.symbols("x", real=True)
    b = m * omega / (2 * hbar)
    psi = (m * omega / (sp.pi * hbar)) ** sp.Rational(1, 4) * sp.exp(-b * x**2)
    same("mq1 (b)", (-hbar**2 / (2 * m) * psi.diff(x, 2) + m * omega**2 * x**2 / 2 * psi) / psi, hbar * omega / 2)
    same("mq1 (c)", sp.integrate(psi**2, (x, -sp.oo, sp.oo)), 1)
    near("mq1 (d)", mp.erf(1), 0.84)
    near("mq1 (d) series", 1 - 1 / 3 + 1 / 10 - 1 / 42 + 1 / 216, 0.747, 0.001)


def two_compartments():
    B = sp.Rational(32) ** sp.Rational(-3, 5)
    A = 2 - B
    same("te1 (b) B", B, sp.Rational(1, 8))
    same("te1 (b) A", A, sp.Rational(15, 8))
    same("te1 (c) A", 32 * A, 60)
    same("te1 (c) B", 32 * B, 4)
    entropy = lambda T, V: sp.Rational(3, 2) * sp.log(T) + sp.log(V)
    near("te1 (d) A", float(entropy(60, A)), 6.8, 0.05)
    same("te1 (d) B", entropy(4, B), 0)


def refraction():
    m, v1, rise = positive("m v1 rise")
    angle = positive("theta")
    vx, vy = v1 * sp.sin(angle), v1 * sp.cos(angle)
    vy2 = sp.sqrt(vy**2 - 2 * rise / m)
    v2 = sp.sqrt(v1**2 - 2 * rise / m)
    same("mc1 (b)", vx**2 + vy2**2, v2**2)
    same("mc1 (b) minimum", vy2.subs(v1, sp.sqrt(2 * rise / m) / sp.cos(angle)), 0)
    same("mc1 (c)", (sp.sin(angle) / (vx / v2)) ** 2, 1 - 2 * rise / (m * v1**2))


def quartic_well():
    c, E, x = sp.symbols("c E x", real=True)
    U = x**4 / 2 - c * x**2
    for sign in (1, -1):
        same(f"mc2 (b) {sign}", sp.expand(U.subs(x, sp.sqrt(c + sign * sp.sqrt(c**2 + 2 * E)))), E)
    same("mc2 (a) minimum", U.subs(x, sp.sqrt(c)), -c**2 / 2)

    number = mp.quad(lambda s: 1 / mp.sqrt(1 - s**4), [0, 1])
    near("mc2 (c) integral", number, 1.31)
    for energy in (0.7, 5):
        reach = (2 * energy) ** 0.25
        period = 4 * mp.quad(lambda s: 1 / mp.sqrt(2 * (energy - s**4 / 2)), [0, reach])
        near(f"mc2 (c) period at E = {energy}", period, 4 * number / (2 * energy) ** 0.25, 1e-4)


def momentum_space():
    a, m, width = positive("a m w")
    x, p = sp.symbols("x p", real=True)
    wave = p * sp.exp(-width * p**2)
    back = lambda f: sp.integrate(f * sp.exp(sp.I * p * x), (p, -sp.oo, sp.oo)) / sp.sqrt(2 * sp.pi)
    psi = back(wave)
    same("mq2 (a) potential", back(sp.expand(-a * wave.diff(p, 2))), a * x**2 * psi)
    same("mq2 (a) kinetic", back(p**2 / (2 * m) * wave), -psi.diff(x, 2) / (2 * m))


def spin_one():
    hbar = positive("hbar")
    i = sp.I
    Sx = hbar / sp.sqrt(2) * sp.Matrix([[0, 1, 0], [1, 0, 1], [0, 1, 0]])
    Sy = hbar / sp.sqrt(2) * sp.Matrix([[0, -i, 0], [i, 0, -i], [0, i, 0]])
    Sz = hbar * sp.diag(1, 0, -1)
    for name, A, B, C in (("xy", Sx, Sy, Sz), ("yz", Sy, Sz, Sx), ("zx", Sz, Sx, Sy)):
        same_matrix(f"mq3 (a) {name}", A * B - B * A, i * hbar * C)

    same_matrix("mq3 (a) SxSy", Sx * Sy, hbar**2 / 2 * sp.Matrix([[i, 0, -i], [0, 0, 0], [i, 0, -i]]))
    same_matrix("mq3 (a) SySx", Sy * Sx, hbar**2 / 2 * sp.Matrix([[-i, 0, -i], [0, 0, 0], [i, 0, i]]))
    same_matrix("mq3 (a) SySz", Sy * Sz, hbar**2 / sp.sqrt(2) * sp.Matrix([[0, 0, 0], [i, 0, i], [0, 0, 0]]))
    same_matrix("mq3 (a) SzSy", Sz * Sy, hbar**2 / sp.sqrt(2) * sp.Matrix([[0, -i, 0], [0, 0, 0], [0, -i, 0]]))
    same_matrix("mq3 (a) SzSx", Sz * Sx, hbar**2 / sp.sqrt(2) * sp.Matrix([[0, 1, 0], [0, 0, 0], [0, -1, 0]]))
    same_matrix("mq3 (a) SxSz", Sx * Sz, hbar**2 / sp.sqrt(2) * sp.Matrix([[0, 0, 0], [1, 0, -1], [0, 0, 0]]))

    phi = sp.Matrix([1, i, -2])
    weights = [sp.Abs(part) ** 2 / (phi.H * phi)[0] for part in phi]
    same_matrix("mq3 (c)", sp.Matrix(weights), sp.Matrix([sp.Rational(1, 6), sp.Rational(1, 6), sp.Rational(2, 3)]))


def half_oscillator():
    beta, quantum, m, omega, hbar = positive("beta q m omega hbar")
    x, p = sp.symbols("x p", real=True)
    z = sp.exp(-3 * beta * quantum / 2) / (1 - sp.exp(-2 * beta * quantum))
    terms = sum(mp.exp(-0.4 * (2 * step + 1.5)) for step in range(200))
    near("fe1 (b)", terms, float(z.subs({beta: 0.4, quantum: 1})), 1e-9)
    same("fe1 (c)", -sp.log(z).diff(beta), 3 * quantum / 2 + 2 * quantum / (sp.exp(2 * beta * quantum) - 1))

    momenta = sp.integrate(sp.exp(-beta * p**2 / (2 * m)), (p, -sp.oo, sp.oo))
    places = sp.integrate(sp.exp(-beta * m * omega**2 * x**2 / 2), (x, 0, sp.oo))
    classical = momenta * places / (2 * sp.pi * hbar)
    same("fe1 (e)", classical, 1 / (2 * beta * hbar * omega))
    same("fe1 (e) energy", -sp.log(classical).diff(beta), 1 / beta)


for problem in (wire_and_plane, spinning_ring, photocell, oscillator, two_compartments, refraction, quartic_well, momentum_space, spin_one, half_oscillator):
    problem()
