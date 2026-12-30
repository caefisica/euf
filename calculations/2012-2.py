"""Recalculates the 2012-2 solutions."""
from itertools import product
from math import exp, sqrt

import sympy as sp

from check import near, same

positive = lambda names: sp.symbols(names, positive=True)


def charged_sphere():
    Q, R, eps0, r, angle = positive("Q R epsilon0 r theta")
    density = Q / (sp.Rational(4, 3) * sp.pi * R**3)
    inside = density * sp.Rational(4, 3) * sp.pi * r**3 / (4 * sp.pi * eps0 * r**2)
    same("em1 (a)", inside, Q * r / (4 * sp.pi * eps0 * R**3))
    same("em1 (b)", density * inside, 3 * Q**2 / (16 * sp.pi**2 * eps0 * R**6) * r)
    push = density * inside * sp.cos(angle) * r**2 * sp.sin(angle)
    total = 2 * sp.pi * sp.integrate(push, (r, 0, R), (angle, 0, sp.pi / 2))
    same("em1 (c)", total, 3 * Q**2 / (64 * sp.pi * eps0 * R**2))


def capacitor():
    q0, omega, a, eps0, mu0, r, t = positive("q0 omega a epsilon0 mu0 r t")
    s, c = sp.sin(omega * t), sp.cos(omega * t)
    E = q0 * s / (sp.pi * eps0 * a**2)
    B = mu0 * eps0 * r / 2 * E.diff(t)
    same("em2 (b)", B, mu0 * q0 * omega * r * c / (2 * sp.pi * a**2))

    flow = -E * B / mu0
    same("em2 (c)", flow, -q0**2 * omega * r * s * c / (2 * sp.pi**2 * eps0 * a**4))
    spread = (r * flow).diff(r) / r
    same("em2 (d) divergence", spread, -q0**2 * omega * s * c / (sp.pi**2 * eps0 * a**4))
    electric, magnetic = (eps0 * E**2 / 2).diff(t), (B**2 / (2 * mu0)).diff(t)
    same("em2 (d) balance", spread + electric, 0)
    same("em2 (d) magnetic share", magnetic / electric, -mu0 * eps0 * omega**2 * r**2 / 4)


def well():
    L, m, h, light = positive("L m h c")
    x = sp.symbols("x", real=True)
    psi = sp.sqrt(2 / L) * sp.cos(3 * sp.pi * x / L)
    same("mq1 (a)", sp.integrate(psi**2, (x, -L / 2, L / 2)), 1)
    same("mq1 (b)", sp.integrate(psi**2, (x, -L / 4, L / 4)), sp.Rational(1, 2) - 1 / (3 * sp.pi))
    level = lambda wave: -(h / (2 * sp.pi)) ** 2 / (2 * m) * wave.diff(x, 2) / wave
    same("mq1 (c)", level(psi), 9 * h**2 / (8 * m * L**2))
    same("mq1 (d)", h * light / (level(psi) - level(sp.cos(sp.pi * x / L))), m * light * L**2 / h)


def muons():
    rate, beta = 1 / 2e-6, 0.998
    trip = 9e3 / (beta * 3e8)
    near("fm1 (b)", 1e8 * exp(-rate * trip), 30, 0.5)
    slowing = 1 / sqrt(1 - beta**2)
    near("fm1 (c) gamma", slowing, 15.8, 0.05)
    near("fm1 (c) lifetimes", rate * trip / slowing, 0.95)
    near("fm1 (c) in 1e7", 10 * exp(-rate * trip / slowing), 4, 0.2)
    near("fm1 (c) depth in m", 9000 / slowing, 570, 2)


def gas_in_gravity():
    m, g, L, beta, h, z = positive("m g L beta h z")
    p, x = sp.symbols("p x", real=True)
    momenta = sp.integrate(sp.exp(-beta * p**2 / (2 * m)), (p, -sp.oo, sp.oo)) ** 3
    heights = sp.integrate(sp.exp(-beta * m * g * z), (z, 0, L))
    same("fe1 (a)", momenta * L**2 * heights / h**3, (2 * sp.pi * m / (beta * h**2)) ** sp.Rational(3, 2) * L**2 / (beta * m * g) * (1 - sp.exp(-beta * m * g * L)))
    same("fe1 (b)", -sp.log(momenta).diff(beta), 3 / (2 * beta))

    potential = -sp.log(heights).diff(beta)
    same("fe1 (c)", potential, 1 / beta - m * g * L / (sp.exp(beta * m * g * L) - 1))
    same("fe1 (d)", sp.series(1 - x / (sp.exp(x) - 1), x, 0, 3).removeO(), x / 2 - x**2 / 12)


def walker():
    m, D, T0, v, r = positive("m D T0 v r")
    inertia = lambda place: 3 * m * D**2 / 12 + m * place**2
    start = 2 * sp.pi / T0
    L = inertia(D / 2) * start
    same("mc1 (b) momentum", L, sp.pi * m * D**2 / T0)

    own = m * r**2 * L / inertia(r)
    same("mc1 (a)", own.diff(r) * -v, -8 * sp.pi * m * D**4 * v * r / (T0 * (D**2 + 4 * r**2) ** 2))
    end = L / inertia(0)
    same("mc1 (b) period", 2 * sp.pi / end, T0 / 2)
    same("mc1 (c) start", inertia(D / 2) * start**2 / 2, sp.pi**2 * m * D**2 / T0**2)
    same("mc1 (c) end", inertia(0) * end**2 / 2, 2 * sp.pi**2 * m * D**2 / T0**2)


def pipe():
    m, omega, v0, t = positive("m omega v0 t")
    r = v0 / omega * sp.sinh(omega * t)
    same("mc2 (c)", r.diff(t, 2), omega**2 * r)
    same("mc2 (c) launch", r.diff(t).subs(t, 0), v0)
    H = m * r.diff(t) ** 2 / 2 - m * omega**2 * r**2 / 2
    E = m * r.diff(t) ** 2 / 2 + m * omega**2 * r**2 / 2
    same("mc2 (e) H", H, m * v0**2 / 2)
    same("mc2 (e) E", E.diff(t), 2 * m * omega * r.diff(t) * omega * r)


def oscillator_states():
    t = sp.symbols("t", real=True)
    omega = positive("omega")
    X = sp.Matrix([[0, 1], [1, 0]])
    for angle in (sp.pi / 4, -sp.pi / 4):
        state = sp.Matrix([sp.exp(-sp.I * omega * t / 2), sp.exp(sp.I * angle - 3 * sp.I * omega * t / 2)]) / sp.sqrt(2)
        mean = (state.H * X * state)[0]
        same("mq2 (d)", mean.expand(complex=True), sp.cos(omega * t - angle).expand(trig=True))
        same("mq2 (c)", mean.subs(t, 0).expand(complex=True) / sp.sqrt(2), sp.Rational(1, 2))

    half = sp.Rational(1, 2)
    same("mq2 (b)", half * half + half * sp.Rational(3, 2), 1)


def angular_momentum():
    hbar = positive("hbar")
    places = sp.symbols("x y z", real=True)
    wave = sp.Function("f")(*places)
    P = lambda k, f: -sp.I * hbar * f.diff(places[k])
    epsilon = sp.LeviCivita
    L = lambda i, f: sum(epsilon(i, j, k) * places[j] * P(k, f) for j, k in product(range(3), repeat=2))
    swapped = lambda i, f: sum(epsilon(i, j, k) * P(k, places[j] * f) for j, k in product(range(3), repeat=2))

    for k in range(3):
        cross = sum(epsilon(i, j, k) * L(i, L(j, wave)) for i, j in product(range(3), repeat=2))
        same(f"mq3 (a) {k}", sp.expand(cross.doit()), sp.expand((sp.I * hbar * L(k, wave)).doit()))
        same(f"mq3 (c) {k}", sp.expand(swapped(k, wave).doit()), sp.expand(L(k, wave)))
    for i, j in product(range(3), repeat=2):
        bracket = L(i, places[j] * wave) - places[j] * L(i, wave)
        same(f"mq3 (b) {i}{j}", sp.expand(bracket.doit()), sp.expand(sp.I * hbar * sum(epsilon(i, j, k) * places[k] for k in range(3)) * wave))


def photon_gas():
    a, T, V, T0, V0 = positive("a T V T0 V0")
    P, U = a * T**4 / 3, a * T**4 * V
    work = sp.integrate(P.subs(T, T0), (V, V0, 2 * V0))
    same("te1 (a)", work, a * T0**4 * V0 / 3)
    energy = lambda heat, room: U.subs({T: heat, V: room})
    same("te1 (b)", energy(T0, 2 * V0) - energy(T0, V0) + work, sp.Rational(4, 3) * a * T0**4 * V0)

    cooling = T0 * (V0 / V) ** sp.Rational(1, 3)
    same("te1 (c)", (U.diff(T) * cooling.diff(V) + U.diff(V) + P).subs(T, cooling), 0)
    adiabatic = sp.integrate(P.subs(T, cooling), (V, V0, 2 * V0))
    same("te1 (d)", adiabatic, a * T0**4 * V0 * (1 - sp.Rational(2) ** sp.Rational(-1, 3)))
    near("te1 (d) value", 1 - 2 ** (-1 / 3), 0.21, 0.02)


for problem in (charged_sphere, capacitor, well, muons, gas_in_gravity, walker, pipe, oscillator_states, angular_momentum, photon_gas):
    problem()
