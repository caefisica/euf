"""Recalculates the 2018-2 solutions."""
from math import e, exp, log, sqrt

import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def collision_and_slope():
    m, k, v0, g, h, theta = positive("m k v0 g h theta")
    v1, v2, mu, xm = sp.symbols("v1 v2 mu xm")

    after = sp.solve([2 * m * v1 + m * v2 + m * v0, 2 * m * v1**2 + m * v2**2 - m * v0**2], [v1, v2])
    moved = next(pair for pair in after if pair[0] != 0)
    same("mc1 (a) v1", moved[0], -2 * v0 / 3)
    same("mc1 (a) v2", moved[1], v0 / 3)

    amplitude = 2 * v0 / 3 * sp.sqrt(2 * m / k)
    same("mc1 (b)", k * amplitude**2 / 2, m * moved[0] ** 2)

    balance = m * moved[1] ** 2 / 2 - m * g * h - mu * m * g * sp.cos(theta) * h / sp.sin(theta)
    same("mc1 (c)", sp.solve(balance, mu)[0], (v0**2 / (18 * g * h) - 1) * sp.tan(theta))


def rotating_bar():
    m, omega, gamma, a, t = positive("m omega gamma a t")
    r = sp.Function("r")(t)

    x, y = r * sp.cos(omega * t), r * sp.sin(omega * t)
    lagrangian = m * (x.diff(t) ** 2 + y.diff(t) ** 2) / 2 + m * gamma * x
    motion = lagrangian.diff(r.diff(t)).diff(t) - lagrangian.diff(r)
    same("mc2 (c)", motion, m * (r.diff(t, 2) - omega**2 * r - gamma * sp.cos(omega * t)))

    path = a * sp.cosh(omega * t)
    same("mc2 (d) equation", path.diff(t, 2), omega**2 * path)
    same("mc2 (d) r", path.subs(t, 0), a)
    same("mc2 (d) speed", path.diff(t).subs(t, 0), 0)


def rectangular_box():
    m, hbar, a, b, x, y = positive("m hbar a b x y")
    wave = lambda nx, ny: 2 / sp.sqrt(a * b) * sp.sin(nx * sp.pi * x / a) * sp.sin(ny * sp.pi * y / b)
    energy = lambda nx, ny: sp.pi**2 * hbar**2 / (2 * m) * (sp.Integer(nx) ** 2 / a**2 + sp.Integer(ny) ** 2 / b**2)

    for nx, ny in ((1, 1), (1, 2), (3, 2)):
        psi = wave(nx, ny)
        same("mq1 (b) equation", -(hbar**2) / (2 * m) * (psi.diff(x, 2) + psi.diff(y, 2)), energy(nx, ny) * psi)
        same("mq1 (b) norm", sp.integrate(psi**2, (x, 0, a), (y, 0, b)), 1)

    same("mq1 (c) overlap", sp.integrate(wave(1, 1) * wave(1, 2), (x, 0, a), (y, 0, b)), 0)
    same("mq1 (d) frequency", (energy(1, 2) - energy(1, 1)) / hbar, 3 * sp.pi**2 * hbar / (2 * m * b**2))


def black_body():
    stefan, wien = 5.67e-8, 2.898e-3
    temperature = wien / 3e-6
    near("fm1 (a)", temperature, 970)
    near("fm1 (b)", 5.7e-8 * 970**4, 5.0e4, 0.02)

    # Planck's law, in the units of the graph: thousands of nm and a maximum of 3.43.
    b = 4.965
    graph = lambda u: 3.43 * u**-5 * (e**b - 1) / (exp(b / u) - 1)
    readings = [0.0, 2.2, 3.4, 2.9, 2.0, 1.4, 1.0, 0.7, 0.5, 0.3]
    for thousands, reading in enumerate(readings, start=1):
        assert abs(graph(thousands / 3) - reading) < 0.06, thousands
    near("fm1 (c) tail", sum(graph(n / 3) for n in range(11, 17)), 0.8, 0.12)

    step = 0.001
    area = lambda start, end: sum(graph((start + (i + 0.5) * step) / 3) * step for i in range(int((end - start) / step)))
    total = area(0.1, 400)
    near("fm1 (c)", area(6, 8) / total * stefan * temperature**4, 6.2e3)


def free_expansion():
    near("te1 (b)", 2 * 8.314 * log(5), 27, 0.02)
    gamma = sp.symbols("gamma")
    same("te1 (c)", sp.solve(sp.Eq((gamma - 1) * sp.log(5), sp.log(5) * sp.Rational(2, 5)), gamma)[0], sp.Rational(7, 5))
    near("te1 (d)", 5**0.4, 1.9)


def rotating_loop():
    b, omega, a, resistance, r = positive("B omega a R r")
    current = b * omega * a**2 / (2 * resistance)
    same("em1 (a)", current, sp.integrate(omega * r * b, (r, 0, a)) / resistance)

    period = 2 * sp.pi / omega
    same("em1 (c)", current**2 * resistance * period / 4, sp.pi * b**2 * omega * a**4 / (8 * resistance))

    torque = sp.integrate(r * current * b, (r, 0, a))
    same("em1 (d)", torque, b**2 * omega * a**4 / (4 * resistance))
    same("em1 (d) power", torque * omega, current**2 * resistance)

    # The front side at angle 0, with the current towards the centre and B into the plane.
    push = sp.Matrix([-1, 0, 0]).cross(sp.Matrix([0, 0, -1]))
    assert sp.Matrix([1, 0, 0]).cross(push)[2] < 0


def sphere_between_dielectrics():
    a, r = positive("A r")
    same("em2 (b)", -(a / r).diff(r), a / r**2)


def three_states():
    e1, e2, w = sp.symbols("E1 E2 W", real=True)
    unperturbed = sp.diag(e1, e2, e1)
    full = sp.Matrix([[e1, 0, w], [0, e2, 0], [w, 0, e1]])
    base = sp.Matrix([[1, 0, 1], [0, sp.sqrt(2), 0], [1, 0, -1]]) / sp.sqrt(2)

    same_matrix("mq2 (b)", base.T * full * base, sp.diag(e1 + w, e2, e1 - w))
    same_matrix("mq2 (c)", base.T * unperturbed * base, unperturbed)


def proton_collisions():
    near("fm2 (a)", 1 - sqrt(1 - 1 / 5000**2), 2.0e-8)
    near("fm2 (a) m/s", 2.0e-8 * 3e8, 6)

    gamma, m0 = positive("gamma m0")
    squared = m0**2 * ((gamma + 1) ** 2 - (gamma**2 - 1))
    same("fm2 (c)", squared, 2 * m0**2 * (gamma + 1))
    near("fm2 (c) fixed target", sqrt(2 * 5001), 100)


def ion_pairs():
    beta, j, mu, h = positive("beta J mu h")
    n = positive("N")
    states = [(s1, s2) for s1 in (1, -1) for s2 in (1, -1)]
    z = sum(sp.exp(beta * (j * s1 * s2 + mu * h * (s1 + s2))) for s1, s2 in states)
    same("fe1 (a)", (z - 2 * sp.exp(beta * j) * sp.cosh(2 * beta * mu * h) - 2 * sp.exp(-beta * j)).rewrite(sp.exp), 0)

    moment = n / (2 * beta) * sp.log(z).diff(h)
    printed = n * mu * sp.sinh(2 * beta * mu * h) / (sp.cosh(2 * beta * mu * h) + sp.exp(-2 * beta * j))
    same("fe1 (c)", (moment - printed).rewrite(sp.exp), 0)
    same("fe1 (d)", printed.subs(h, 0), 0)
    near("fe1 (c) free ions", float((printed / (n * mu)).subs({j: 0, beta: 1, mu: 1, h: 0.7})), float(sp.tanh(0.7)))


collision_and_slope()
rotating_bar()
rectangular_box()
black_body()
free_expansion()
rotating_loop()
sphere_between_dielectrics()
three_states()
proton_collisions()
ion_pairs()
