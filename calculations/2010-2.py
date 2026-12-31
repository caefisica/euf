"""Recalculates the 2010-2 solutions."""
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def rolling_body():
    M, R, I, g, h, tilt, mu, r = positive("M R I g h theta mu r")
    a, f = sp.symbols("a f")
    motion = sp.solve([M * a - M * g * sp.sin(tilt) + f, I * a / R - f * R], [a, f])
    same("mc1 (b)", motion[a], g * sp.sin(tilt) / (1 + I / (M * R**2)))
    speed2 = 2 * motion[a] * h / sp.sin(tilt)
    same("mc1 (c)", M * speed2 / 2 + I * speed2 / R**2 / 2, M * g * h)

    disc = sp.integrate(r**2 * M / (sp.pi * R**2) * 2 * sp.pi * r, (r, 0, R))
    same("mc1 (d) disc", disc, M * R**2 / 2)
    needed = motion[f] / (M * g * sp.cos(tilt)) / sp.tan(tilt)
    same("mc1 (d) ring slips", 1 / needed.subs(I, M * R**2), 2)
    same("mc1 (d) disc slips", 1 / needed.subs(I, disc), 3)


def inverted_pendulum():
    M, I0, l, g, A, w, t = positive("M I0 l g A omega t")
    q = sp.Function("theta")(t)
    X, Y = A * sp.cos(w * t) + l * sp.sin(q), l * sp.cos(q)
    J = I0 + M * l**2
    L = M * (X.diff(t) ** 2 + Y.diff(t) ** 2) / 2 + I0 * q.diff(t) ** 2 / 2 - M * g * Y
    stated = (
        J * q.diff(t) ** 2 / 2 - M * A * w * l * q.diff(t) * sp.cos(q) * sp.sin(w * t)
        + M * A**2 * w**2 * sp.sin(w * t) ** 2 / 2 - M * g * l * sp.cos(q)
    )
    same("mc2 (b)", L, stated)
    motion = L.diff(q.diff(t)).diff(t) - L.diff(q)
    same("mc2 (c)", motion, J * q.diff(t, 2) - M * g * l * sp.sin(q) - M * A * w**2 * l * sp.cos(q) * sp.cos(w * t))

    swing = -M * A * w**2 * l / (J * w**2 + M * g * l) * sp.cos(w * t)
    same("mc2 (d)", J * swing.diff(t, 2) - M * g * l * swing, M * A * w**2 * l * sp.cos(w * t))


def elastic_atom():
    m, k, hbar, n = positive("m k hbar n")
    r = sp.sqrt(n * hbar) / (m * k) ** sp.Rational(1, 4)
    v = r * sp.sqrt(k / m)
    same("fm1 (a)", m * v * r, n * hbar)
    E = m * v**2 / 2 + k * r**2 / 2
    same("fm1 (b)", E, n * hbar * sp.sqrt(k / m))
    wavelength = (2 * sp.pi * hbar / (m * v)).subs(n, 2)
    same("fm1 (c)", wavelength, sp.pi * sp.sqrt(2 * hbar) / (m * k) ** sp.Rational(1, 4))
    near("fm1 (d) first", 2 * sp.sin(0.4 * 3 / 180), 0.0133)
    near("fm1 (d) second", 2 * sp.sin(0.6 * 3 / 180), 0.020)


def light_quanta():
    near("fm2 (a)", 1239.84 / 414 - 2.5, 0.5, tolerance=0.02)
    before, after = sp.Rational(1, 2), sp.Rational(1, 4)
    same("fm2 (c)", 1 - (4 - 2), sp.cos(sp.pi))
    E, p = 1 + before - after, before + after
    same("fm2 (d) E", E, sp.Rational(5, 4))
    same("fm2 (d) p", p, sp.Rational(3, 4))
    same("fm2 (d) mass", E**2 - p**2, 1)


def domain_walls():
    N, n, e, k, T = positive("N n epsilon k T")
    S = k * (N * sp.log(N) - n * sp.log(n) - (N - n) * sp.log(N - n))
    walls = N / (sp.exp(e / (k * T)) + 1)
    slope = (S.diff(n) / e).subs(n, walls)
    values = {N: 1000, e: 0.7, k: 1.3, T: 2.1}
    near("fe1 (c)", slope.subs(values).evalf(), 1 / 2.1)
    same("fe1 (d)", sp.limit(e * walls, T, sp.oo), N * e / 2)
    same("fe1 (d) cold", sp.limit(e * walls, T, 0, "+"), 0)


def sphere_in_field():
    r, R, E0, eps0 = positive("r R E0 epsilon0")
    q = sp.symbols("theta")
    V = -E0 * (r - R**3 / r**2) * sp.cos(q)
    laplacian = (r**2 * V.diff(r)).diff(r) / r**2 + (sp.sin(q) * V.diff(q)).diff(q) / (r**2 * sp.sin(q))
    same("em1 (b) Laplace", laplacian, 0)
    same("em1 (b) radial", -V.diff(r), E0 * (1 + 2 * R**3 / r**3) * sp.cos(q))
    same("em1 (b) polar", -V.diff(q) / r, -E0 * (1 - R**3 / r**3) * sp.sin(q))

    density = eps0 * -V.diff(r).subs(r, R)
    charge = sp.integrate(density * 2 * sp.pi * R**2 * sp.sin(q), (q, 0, sp.pi / 2))
    same("em1 (c)", charge, 3 * sp.pi * eps0 * E0 * R**2)
    near("em1 (c) number", charge.subs({eps0: 8.854e-12, E0: 100, R: 0.1}).evalf() * 1e11, 8.3)


def charging_gap():
    I, a, w, t, p, eps0, mu0 = positive("I a w t rho epsilon0 mu0")
    E = I * t / (sp.pi * eps0 * a**2)
    B = mu0 * I * p / (2 * sp.pi * a**2)
    same("em2 (b)", (p * B).diff(p) / p, mu0 * eps0 * E.diff(t))
    density = eps0 * E**2 / 2 + B**2 / (2 * mu0)
    light2 = 1 / (mu0 * eps0)
    same("em2 (c)", density, mu0 * I**2 / (2 * sp.pi**2 * a**4) * (light2 * t**2 + p**2 / 4))
    energy = sp.integrate(density * w * 2 * sp.pi * p, (p, 0, a))
    same("em2 (d)", energy, mu0 * w * I**2 / (2 * sp.pi * a**2) * (light2 * t**2 + a**2 / 8))
    inflow = (E * B / mu0).subs(p, a) * 2 * sp.pi * a * w
    same("em2 (d) power", energy.diff(t), inflow)
    same("em2 (d) rate", inflow, I**2 * w * t / (sp.pi * eps0 * a**2))


def oscillator_mix():
    x = sp.symbols("x", real=True)
    m, w, hbar = positive("m omega hbar")
    b = m * w / hbar
    A = (b / sp.pi) ** sp.Rational(1, 4)
    ground = A * sp.exp(-b * x**2 / 2)
    excited = sp.sqrt(2 * b) * A * x * sp.exp(-b * x**2 / 2)
    total = lambda f: sp.integrate(f, (x, -sp.oo, sp.oo))
    same("mq1 (a) A", total(ground**2), 1)
    same("mq1 (a) B", total(excited**2), 1)
    energy = lambda f: (-(hbar**2) / (2 * m) * f.diff(x, 2) + m * w**2 * x**2 * f / 2) / f
    same("mq1 (b)", energy(ground), hbar * w / 2)
    same("mq1 (d) E1", energy(excited), 3 * hbar * w / 2)
    same("mq1 (c)", total(x * ground * excited), sp.sqrt(hbar / (2 * m * w)))
    mix = positive("beta")
    same("mq1 (c) best", sp.solve((mix**2 * (1 - mix**2)).diff(mix), mix)[0], 1 / sp.sqrt(2))


def spin_one():
    raising = sp.sqrt(2) * sp.Matrix([[0, 1, 0], [0, 0, 1], [0, 0, 0]])
    Lx = (raising + raising.T) / 2
    same_matrix("mq2 (a)", Lx, sp.Matrix([[0, 1, 0], [1, 0, 1], [0, 1, 0]]) / sp.sqrt(2))
    same("mq2 (b)", int(set(Lx.eigenvals()) == {-1, 0, 1}), 1)
    top = sp.Matrix([1, sp.sqrt(2), 1]) / 2
    same_matrix("mq2 (c)", Lx * top, top)
    same_matrix("mq2 (d)", top.multiply_elementwise(top), sp.Matrix([1, 2, 1]) / 4)


def expansions():
    R, T, V, v = positive("R T V v")
    work = sp.integrate(R * T / v, (v, V, 2 * V))
    same("te1 (a)", sp.expand_log(work), R * T * sp.log(2))
    same("te1 (c)", sp.expand_log(work / T), R * sp.log(2))


for problem in (
    rolling_body, inverted_pendulum, elastic_atom, light_quanta, domain_walls,
    sphere_in_field, charging_gap, oscillator_mix, spin_one, expansions,
):
    problem()
