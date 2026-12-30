"""Recalculates the 2017-2 solutions."""
from math import sqrt

import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)

PLANCK, LIGHT_SPEED, ELECTRON, CHARGE = 6.626e-34, 2.998e8, 9.109e-31, 1.602e-19
ATOMIC_MASS = 1.661e-27


def projectile():
    m, g, v0, t = positive("m g v0 t")
    theta = sp.Symbol("theta", real=True)

    weight = sp.Matrix([0, 0, -m * g])
    start = sp.Matrix([v0 * sp.cos(theta), 0, v0 * sp.sin(theta)])
    speed = start + (weight / m).integrate((t, 0, t))
    place = speed.integrate(t)
    same("mc1 (b)", speed[2], v0 * sp.sin(theta) - g * t)
    same("mc1 (c)", place[2], v0 * t * sp.sin(theta) - g * t**2 / 2)

    turning = (m * place.cross(speed)).applyfunc(sp.simplify)
    torque = place.cross(weight)
    same_matrix("mc1 (d)", turning, sp.Matrix([0, m * g * v0 * t**2 * sp.cos(theta) / 2, 0]))
    same_matrix("mc1 (e) torque", torque, sp.Matrix([0, m * g * v0 * t * sp.cos(theta), 0]))
    same_matrix("mc1 (e) relation", turning.diff(t), torque)


def plane_oscillator():
    m, k, lam, t = positive("m k lambda t")
    r, theta = sp.Function("r")(t), sp.Function("theta")(t)

    place = sp.Matrix([r * sp.cos(theta), r * sp.sin(theta), 0])
    speed = place.diff(t)
    lagrangian = m * speed.dot(speed) / 2 - lam * place[1] - k * place.dot(place) / 2
    stated = m * (r.diff(t) ** 2 + r**2 * theta.diff(t) ** 2) / 2 - lam * r * sp.sin(theta) - k * r**2 / 2
    same("mc2 (b) lagrangian", lagrangian, stated)

    radial = stated.diff(r.diff(t)).diff(t) - stated.diff(r)
    same("mc2 (b) r", radial, m * r.diff(t, 2) - m * r * theta.diff(t) ** 2 + lam * sp.sin(theta) + k * r)
    angular = stated.diff(theta.diff(t)).diff(t) - stated.diff(theta)
    same("mc2 (b) theta", angular, r * (m * (r * theta.diff(t, 2) + 2 * r.diff(t) * theta.diff(t)) + lam * sp.cos(theta)))

    pr, pt = m * r.diff(t), m * r**2 * theta.diff(t)
    energy = pr * r.diff(t) + pt * theta.diff(t) - stated
    same("mc2 (c)", energy, pr**2 / (2 * m) + pt**2 / (2 * m * r**2) + lam * r * sp.sin(theta) + k * r**2 / 2)
    same_matrix("mc2 (d)", m * place.cross(speed), sp.Matrix([0, 0, pt]))


def step():
    k1, k2, kappa = positive("k1 k2 kappa")
    B, C = sp.symbols("B C")

    above = sp.solve([1 + B - C, k1 * (1 - B) - k2 * C], [B, C])[B]
    same("mq1 (b)", above, (k1 - k2) / (k1 + k2))
    below = sp.solve([1 + B - C, sp.I * k1 * (1 - B) + kappa * C], [B, C])[B]
    same("mq1 (d) amplitude", below, (sp.I * k1 + kappa) / (sp.I * k1 - kappa))
    same("mq1 (d) at half the step", below.subs(kappa, k1), -sp.I)


def fullerene():
    angle = 20e-6 / 1.25
    near("fm1 (a)", angle, 1.6e-5)
    near("fm1 (b)", 100e-9 * angle, 1.6e-12)

    momentum = 60 * 0.012 / 6.022e23 * 220
    near("fm1 (c)", momentum, 2.6e-22, 0.02)
    near("fm1 (d)", PLANCK / momentum, 2.5e-12, 0.02)


def gas_and_spring():
    area, length, moles, stiffness, squeeze = 5e-3, 0.25, 5e-2, 4e4, 0.02

    pressure = 1e5 + stiffness * squeeze / area
    near("te1 (a)", pressure, 2.6e5)
    temperature = 300 * pressure / 1e5 * (length + squeeze) / length
    near("te1 (b)", temperature, 842, 0.001)
    work = 1e5 * area * squeeze + stiffness * squeeze**2 / 2
    near("te1 (c)", work, 18)
    near("te1 (d)", moles * 12.5 * (temperature - 300) + work, 357, 0.001)


def spectrometer():
    m, q, V, B, r = positive("m q V B r")
    speed = sp.sqrt(2 * q * V / m)
    mass = sp.solve(q * B * r - m * speed, m)[0]
    same("em1 (b)", mass, q * B**2 * r**2 / (2 * V))
    same("em1 (c) error", mass.diff(r) / mass, 2 / r)

    selected = CHARGE * 0.1**2 / (2 * 4e3)
    near("em1 (c) mass", selected, 2.0e-25)
    near("em1 (c) resolution", 2 * 100e-6 / 0.1, 2e-3)
    near("em1 (c) in atomic units", 2e-3 * selected / ATOMIC_MASS, 0.24, 0.02)

    field = lambda atoms: sqrt(2 * atoms * ATOMIC_MASS * 4e3 / CHARGE) / 0.1
    near("em1 (d) carbon 12", field(12), 0.32, 0.02)
    near("em1 (d) carbon 14", field(14), 0.34, 0.01)


def conductor():
    mu, eps, sigma, w, x, t = positive("mu epsilon sigma omega x t")
    k = sp.Symbol("k")

    wave = sp.exp(sp.I * (k * x - w * t))
    equation = wave.diff(x, 2) - mu * sigma * wave.diff(t) - mu * eps * wave.diff(t, 2)
    same("em2 (c)", sp.solve(sp.simplify(equation / wave), k**2)[0], mu * eps * w**2 + sp.I * mu * sigma * w)

    values = {mu: 1.3, eps: 0.7, sigma: 2.1, w: 0.9}
    decay = w * sp.sqrt(mu * eps / 2) * sp.sqrt(sp.sqrt(1 + (sigma / (eps * w)) ** 2) - 1)
    exact = sp.sqrt(mu * eps * w**2 + sp.I * mu * sigma * w)
    near("em2 (d)", float(sp.im(sp.N(exact.subs(values)))), float(decay.subs(values)), 1e-9)


def three_states():
    E0, E, W, t, hbar = positive("E0 E W t hbar")
    H = sp.Matrix([[E0, 0, 0], [0, E, W], [0, W, E]])

    for sign in (1, -1):
        state = sp.Matrix([0, 1, sign]) / sp.sqrt(2)
        same_matrix(f"mq2 (c) {sign:+d}", H * state, (E + sign * W) * state)

    phase = sp.exp(-sp.I * E * t / hbar)
    state = phase * sp.Matrix([0, sp.cos(W * t / hbar), -sp.I * sp.sin(W * t / hbar)])
    same_matrix("mq2 (d) equation", sp.I * hbar * state.diff(t), H * state)
    same_matrix("mq2 (d) start", state.subs(t, 0), sp.Matrix([0, 1, 0]))


def compton():
    incident = PLANCK * LIGHT_SPEED / (23e3 * CHARGE)
    shift = PLANCK / (ELECTRON * LIGHT_SPEED) * 0.5
    near("fm2 (b)", incident, 5.39e-11, 0.001)
    near("fm2 (c)", incident + shift, 5.51e-11, 0.001)
    near("fm2 (d)", 23 * shift / (incident + shift), 0.5, 0.02)


def gas_with_weight():
    m, g, L, T, kB, h, V, N = positive("m g L T k_B h V N")
    p, z = sp.symbols("p z", real=True)

    one_axis = sp.integrate(sp.exp(-(p**2) / (2 * m * kB * T)), (p, -sp.oo, sp.oo))
    height = sp.integrate(sp.exp(-m * g * z / (kB * T)), (z, 0, L))
    same("fe1 (b) momentum", one_axis, sp.sqrt(2 * sp.pi * m * kB * T))
    same("fe1 (b) height", height, kB * T / (m * g) * (1 - sp.exp(-m * g * L / (kB * T))))
    same("fe1 (c)", sp.limit(height, g, 0), L)
    same("fe1 (d)", (kB * T * N * sp.log(V)).diff(V), N * kB * T / V)


for problem in (projectile, plane_oscillator, step, fullerene, gas_and_spring, spectrometer, conductor, three_states, compton, gas_with_weight):
    problem()
