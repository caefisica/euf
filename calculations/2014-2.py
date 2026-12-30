"""Recalculates the 2014-2 solutions."""
from math import sqrt

import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def charged_cylinder():
    rho, a, b, r, v, eps0, mu0 = positive("rho a b r v epsilon0 mu0")
    shell = -rho * a**2 / (2 * b)
    inside, between = rho * r / (2 * eps0), rho * a**2 / (2 * eps0 * r)
    same("em1 (a) inside", (r * inside).diff(r) / r, rho / eps0)
    same("em1 (a) between", (r * between).diff(r), 0)
    same("em1 (a) surface", inside.subs(r, a), between.subs(r, a))
    same("em1 (a) shell", -between.subs(r, b), shell / eps0)

    ring_inside, ring_between = mu0 * rho * v * r / 2, mu0 * rho * v * a**2 / (2 * r)
    same("em1 (b) inside", (r * ring_inside).diff(r) / r, mu0 * rho * v)
    same("em1 (b) shell", -ring_between.subs(r, b), mu0 * shell * v)
    same("em1 (b) from the electric field", ring_between, mu0 * eps0 * v * between)


def plane_wave():
    E1, E2, z, t, k, c, mu0 = positive("E1 E2 z t k c mu0")
    phase = sp.exp(sp.I * (k * z - c * k * t))
    E = sp.Matrix([E1, E2, 0]) * phase
    B = sp.Matrix([-E2, E1, 0]) / c * phase
    curl = sp.Matrix([-E[1].diff(z), E[0].diff(z), 0])
    same_matrix("em2 (a)", (curl + B.diff(t)).applyfunc(sp.simplify), sp.zeros(3, 1))
    same("em2 (b)", E.dot(B), 0)

    wave = sp.cos(k * z - c * k * t)
    flow = (E / phase * wave).cross(B / phase * wave) / mu0
    same("em2 (c)", flow[2], (E1**2 + E2**2) / (mu0 * c) * wave**2)
    period = 2 * sp.pi / (c * k)
    same("em2 (c) mean", sp.integrate(flow[2], (t, 0, period)) / period, (E1**2 + E2**2) / (2 * mu0 * c))


def diatomic_molecule():
    hbar, omega, I, l, kT = positive("hbar omega I l kT")
    level = lambda n, j: hbar * omega * (n + sp.Rational(1, 2)) + hbar**2 * j * (j + 1) / (2 * I)
    same("fm1 (b) up", level(1, l + 1) - level(0, l), hbar * omega + hbar**2 * (l + 1) / I)
    same("fm1 (b) down", level(1, l - 1) - level(0, l), hbar * omega - hbar**2 * l / I)
    same("fm1 (c)", 1 + 8 * I / hbar**2 * (level(0, l) - hbar * omega / 2), sp.expand((2 * l + 1) ** 2))

    population = (2 * l + 1) * sp.exp(-(level(0, l) - hbar * omega / 2) / kT)
    same("fm1 (d)", population.diff(l).subs(l, sp.sqrt(I * kT) / hbar - sp.Rational(1, 2)), 0)


def pair_creation():
    rest = 0.511
    in_final_frame = sp.Symbol("e", positive=True)
    solved = sp.solve(in_final_frame + sp.sqrt(1 + in_final_frame**2) - 3, in_final_frame)
    same("fm2 (b)", solved[0], sp.Rational(4, 3))
    near("fm2 (b) MeV", 4 / 3 * rest, 0.68)

    photon, speed = positive("e u")
    same("fm2 (d) photon", sp.solve((photon + 1) ** 2 - photon**2 - 9, photon)[0], 4)
    gamma = 1 / sp.sqrt(1 - speed**2)
    same("fm2 (a) energy", (3 * gamma).subs(speed, sp.Rational(4, 5)), 5)
    same("fm2 (a) momentum", (3 * gamma * speed).subs(speed, sp.Rational(4, 5)), 4)
    near("fm2 (d) Doppler", 4 * sqrt((1 - 0.8) / (1 + 0.8)), 4 / 3, 1e-9)


def brayton_cycle():
    pA, pC, VA, VB, gamma, V = positive("pA pC VA VB gamma V")
    stretch = (pA / pC) ** (1 / gamma)
    absorbed = gamma / (gamma - 1) * pA * (VB - VA)
    released = -gamma / (gamma - 1) * pC * stretch * (VB - VA)
    ratio = (pC / pA) ** ((gamma - 1) / gamma)
    numbers = {pA: 5.0, pC: 1.3, VA: 0.7, VB: 2.1, gamma: 1.4}
    near("te1 (b) CD", released.subs(numbers), (-absorbed * ratio).subs(numbers), 1e-9)

    under = lambda corner: sp.Integral((pA * corner**gamma / V**gamma).subs(numbers), (V, corner.subs(numbers), (corner * stretch).subs(numbers))).evalf()
    work = (pA * (VB - VA) - pC * stretch * (VB - VA)).subs(numbers) + under(VB) - under(VA)
    near("te1 (c)", work / absorbed.subs(numbers), (1 - ratio).subs(numbers), 1e-9)


def trapped_ions():
    m, omega, e = positive("m omega e")
    x1, x2 = sp.symbols("x1 x2", real=True)
    place = (e**2 / (4 * m * omega**2)) ** sp.Rational(1, 3)
    energy = m * omega**2 * (x1**2 + x2**2) / 2 + e**2 / (x2 - x1)
    resting = {x1: -place, x2: place}
    same("mc1 (a)", energy.diff(x2).subs(resting), 0)

    stiffness = sp.hessian(energy, (x1, x2)).subs(resting).applyfunc(sp.simplify) / m
    same_matrix("mc1 (b)", stiffness * sp.Matrix([1, 1]), omega**2 * sp.Matrix([1, 1]))
    same_matrix("mc1 (c)", (stiffness * sp.Matrix([-1, 1])).applyfunc(sp.simplify), 3 * omega**2 * sp.Matrix([-1, 1]))


def struck_satellite():
    G, M, m, m0, d, D = positive("G M m m0 d D")
    fast = sp.sqrt(2 * G * M * D / (d * (d + D)))
    slow = fast * d / D
    same("mc2 (c)", fast**2 / 2 - G * M / d, slow**2 / 2 - G * M / D)

    after = (m - m0) / (m + m0) * fast
    momentum = (m + m0) * after * d
    same("mc2 (d) momentum", momentum**2, (m - m0) ** 2 * 2 * G * M * d * D / (d + D))
    energy = (m + m0) * after**2 / 2 - G * M * (m + m0) / d
    same("mc2 (d) energy", energy, G * M / d * ((m - m0) ** 2 / (m + m0) * D / (d + D) - (m + m0)))


def tilted_spin():
    state = sp.sqrt(sp.Rational(2, 3)) * sp.Matrix([1, -sp.sqrt(2) / 2])
    pauli_x, pauli_z = sp.Matrix([[0, 1], [1, 0]]), sp.Matrix([[1, 0], [0, -1]])
    mean = lambda matrix: (state.T * matrix * state)[0]
    same("mq1 (a)", state.dot(state), 1)
    same("mq1 (b)", state[1] ** 2, sp.Rational(1, 3))
    same("mq1 (c)", ((state[0] + state[1]) / sp.sqrt(2)) ** 2, sp.Rational(1, 2) - sp.sqrt(2) / 3)
    same("mq1 (d) x", mean(pauli_x) / 2, -sp.sqrt(2) / 3)
    same("mq1 (d)", mean(pauli_x + pauli_z) / (2 * sp.sqrt(2)), (sp.sqrt(2) - 4) / 12)
    near("mq1 (d) number", (sqrt(2) - 4) / 12, -0.2155)


def changing_observable():
    plus, minus = sp.symbols("a_+ a_-", real=True)
    first, second = sp.Matrix([1, 1]) / sp.sqrt(2), sp.Matrix([1, -1]) / sp.sqrt(2)
    observable = plus * first * first.T + minus * second * second.T
    evolved = sp.Matrix([sp.exp(-sp.I * sp.pi / 3), 1]) / sp.sqrt(2)
    mean = (evolved.H * observable * evolved)[0]
    same("mq2 (d)", sp.expand(mean.expand(complex=True)), (3 * plus + minus) / 4)


def classical_oscillators():
    beta, m, omega, hbar, N, T, k = positive("beta m omega hbar N T k")
    p, x = sp.symbols("p x", real=True)
    momenta = sp.integrate(sp.exp(-beta * p**2 / (2 * m)), (p, -sp.oo, sp.oo))
    places = sp.integrate(sp.exp(-beta * m * omega**2 * x**2 / 2), (x, -sp.oo, sp.oo))
    single = momenta * places / (2 * sp.pi * hbar)
    same("fe1 (a)", single, 1 / (beta * hbar * omega))

    energy = -(3 * N * sp.log(single)).diff(beta)
    same("fe1 (b)", energy, 3 * N / beta)
    same("fe1 (b) capacity", energy.subs(beta, 1 / (k * T)).diff(T), 3 * N * k)


for problem in (
    charged_cylinder, plane_wave, diatomic_molecule, pair_creation, brayton_cycle,
    trapped_ions, struck_satellite, tilted_spin, changing_observable, classical_oscillators,
):
    problem()
