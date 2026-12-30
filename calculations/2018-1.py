"""Recalculates the 2018-1 solutions."""
from math import log, sqrt

import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def sliding_disc():
    m, R, mu, g, v0, t = positive("m R mu g v0 t")

    friction = mu * m * g
    a, alpha = friction / m, friction * R / (m * R**2 / 2)
    same("mc1 (b) a", a, mu * g)
    same("mc1 (b) alpha", alpha, 2 * mu * g / R)

    rolling = sp.solve(v0 - a * t - alpha * t * R, t)[0]
    same("mc1 (d)", rolling, v0 / (3 * mu * g))


def particle_in_cone():
    m, g, rho0, t = positive("m g rho0 t")
    rho, phi = sp.Function("rho")(t), sp.Function("phi")(t)

    place = sp.Matrix([rho * sp.cos(phi), rho * sp.sin(phi), rho])
    speed = place.diff(t)
    lagrangian = sp.simplify(m * speed.dot(speed) / 2 - m * g * rho)
    same("mc2 (a)", lagrangian, m * rho.diff(t) ** 2 + m * rho**2 * phi.diff(t) ** 2 / 2 - m * g * rho)

    radial = lagrangian.diff(rho.diff(t)).diff(t) - lagrangian.diff(rho)
    same("mc2 (b)", radial, m * (2 * rho.diff(t, 2) - rho * phi.diff(t) ** 2 + g))

    outward = sp.Matrix([sp.cos(phi), sp.sin(phi), 0])
    stated = m * rho * phi.diff(t) * (rho * sp.Matrix([0, 0, 1]) - rho * outward)
    same_matrix("mc2 (c)", m * place.cross(speed), stated)

    circle = radial.subs(phi, sp.sqrt(g / rho0) * t).doit().subs(rho, rho0).doit()
    same("mc2 (d)", circle, 0)


def positronium():
    e, me, eps, R, hbar, n = positive("e m_e epsilon R hbar n")

    v = sp.sqrt(e**2 / (4 * sp.pi * eps * R**2) * (R / 2) / me)
    momentum = 2 * me * v * R / 2
    same("fm1 (a)", momentum, sp.sqrt(me * e**2 * R / (8 * sp.pi * eps)))

    a0 = 4 * sp.pi * eps * hbar**2 / (me * e**2)
    radius = sp.solve(momentum**2 - n**2 * hbar**2, R)[0]
    same("fm1 (b)", radius, 2 * n**2 * a0)

    energy = (me * v**2 - e**2 / (4 * sp.pi * eps * R)).subs(R, radius)
    hydrogen = e**2 / (8 * sp.pi * eps * a0)
    same("fm1 (c)", energy, -hydrogen / (2 * n**2))
    near("fm1 (c) eV", 13.606 / 2, 6.8)

    photon = 13.606 / 2 * 3 / 4
    recoil = photon / (2 * 5.11e5)
    near("fm1 (d) photon", photon, 5.1)
    near("fm1 (d) v", recoil * 2.998e8, 1.5e3)
    near("fm1 (d) recoil energy", 5.11e5 * recoil**2, 1.3e-5, 0.03)


def three_states():
    omega, delta = positive("Omega Delta")
    s = sp.sqrt(omega**2 + delta**2)
    h = sp.Matrix([[omega, 0, omega], [0, omega, delta], [omega, delta, omega]])

    states = {
        omega: sp.Matrix([delta, -omega, 0]) / s,
        omega + s: sp.Matrix([omega, delta, s]) / (sp.sqrt(2) * s),
        omega - s: sp.Matrix([omega, delta, -s]) / (sp.sqrt(2) * s),
    }
    for energy, state in states.items():
        same_matrix(f"mq1 (c) {energy}", h * state, energy * state)
        same(f"mq1 (c) norm {energy}", state.dot(state), 1)


def tube():
    p0, area, before, after, column = 1e5, 20e-4, 0.050, 0.045, 0.050

    pressure = p0 * before / after
    near("te1 (a)", pressure, 1.11e5)
    near("te1 (b)", p0 * area * before * log(before / after), 1.05)

    for g, stated in ((9.8, 2.3e4), (10, 2.2e4)):
        density = (pressure - p0 + 1e3 * g * 2 * (before - after)) / (g * column)
        near(f"te1 (d) g={g}", density, stated, 0.02)


def capacitor_and_resistors():
    V, R1, R2, C, t = positive("V R1 R2 C t")

    tau = R1 * R2 * C / (R1 + R2)
    u = R1 * V / (R1 + R2) * (1 - sp.exp(-t / tau))
    same("em1 (c) equation", (V - u) / R2, u / R1 + C * u.diff(t))
    same("em1 (c) start", u.subs(t, 0), 0)
    same("em1 (a)", sp.limit(u, t, sp.oo) / R1, V / (R1 + R2))
    same("em1 (c) R2 end", V - sp.limit(u, t, sp.oo), R2 * V / (R1 + R2))


def coaxial_cable():
    lam, eps, mu, current, r, a, b = positive("lambda epsilon mu I r a b")

    voltage = sp.integrate(lam / (2 * sp.pi * eps * r), (r, a, b))
    same("em2 (a)", sp.expand_log(lam / voltage), sp.expand_log(2 * sp.pi * eps / sp.log(b / a)))

    field = mu * current / (2 * sp.pi * r)
    energy = sp.integrate(field**2 / (2 * mu) * 2 * sp.pi * r, (r, a, b))
    same("em2 (b)", 2 * energy / current**2, sp.expand_log(mu / (2 * sp.pi) * sp.log(b / a)))


def inverse_compton():
    rest, gamma, ei, ef = positive("m gamma E_i E_f")
    beta = sp.sqrt(1 - 1 / gamma**2)
    electron = gamma * rest

    after = (electron + ei - ef) ** 2 - (-beta * electron + ei + ef) ** 2 - rest**2
    stated = electron * (1 + beta) * ei / (electron * (1 - beta) + 2 * ei)
    same("fm2 (c)", after.subs(ef, stated), 0)

    photon = 1239.84 / 1e6
    near("fm2 (b) f", 2.998e8 / 1e-3, 3.0e11)
    near("fm2 (b) E", photon, 1.24e-3)

    g = 250 / 0.511
    b = sqrt(1 - 1 / g**2)
    near("fm2 (d)", g * 5.11e5 * (1 + b) * photon / (g * 5.11e5 * (1 - b) + 2 * photon), 1.2e3, 0.015)


def finite_well():
    k, kappa, a, x = positive("k kappa a x")

    inside = sp.cos(k * x) + kappa / k * sp.sin(k * x)
    same("mq2 (b) value", inside.subs(x, 0), 1)
    same("mq2 (b) slope", inside.diff(x).subs(x, 0), kappa)

    edge = (inside.diff(x) + kappa * inside).subs(x, a) * k
    same("mq2 (d)", edge, 2 * k * kappa * sp.cos(k * a) - (k**2 - kappa**2) * sp.sin(k * a))


def localized_atoms():
    beta, eps, k = positive("beta epsilon k")

    z = 1 + 2 * sp.exp(-2 * beta * eps) + sp.exp(-3 * beta * eps)
    u = eps * (4 * sp.exp(-2 * beta * eps) + 3 * sp.exp(-3 * beta * eps)) / z
    same("fe1 (b)", -sp.log(z).diff(beta), u)

    entropy = k * sp.log(z) + k * beta * u
    free = -sp.log(z) / beta
    same("fe1 (c)", entropy, k * beta**2 * free.diff(beta))
    near("fe1 (d) cold", 1 + entropy.subs({k: 1, eps: 1, beta: 60}).evalf(), 1)
    same("fe1 (d) hot", entropy.subs(beta, 0), k * sp.log(4))


for problem in (
    sliding_disc, particle_in_cone, positronium, three_states, tube,
    capacitor_and_resistors, coaxial_cable, inverse_compton, finite_well, localized_atoms,
):
    problem()
