"""Recalculates the 2011-2 solutions."""
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def spinning_spheres():
    M, R, T0 = positive("M R T0")
    inertia = lambda apart: 2 * (sp.Rational(2, 3) * M * R**2 + M * (apart / 2) ** 2)
    start = 2 * sp.pi / T0
    L = inertia(8 * R) * start
    same("mc1 (a)", L, 200 * sp.pi * M * R**2 / (3 * T0))
    end = L / inertia(2 * R)
    same("mc1 (b)", end, 20 * sp.pi / T0)
    same("mc1 (c), (d)", inertia(2 * R) * end**2 / 2 - inertia(8 * R) * start**2 / 2, 600 * sp.pi**2 * M * R**2 / T0**2)


def pendulum():
    g, l, m, t, first, push = positive("g l m t theta0 Omega")
    w = sp.sqrt(g / l)
    force = lambda angle, drag: m * l * angle.diff(t, 2) + m * g * angle + drag * angle.diff(t)

    free = push / w * sp.sin(w * t)
    same("mc2 (b)", force(free, 0), 0)
    same("mc2 (b) start", free.diff(t).subs(t, 0), push)

    damped = first * (1 + w * t) * sp.exp(-w * t)
    same("mc2 (d)", force(damped, 2 * m * sp.sqrt(g * l)), 0)
    same("mc2 (d) start", damped.subs(t, 0) + damped.diff(t).subs(t, 0), first)


def pulses_and_scandium():
    photon = 1240 / 414
    near("fm1 (a)", photon, 3.0)
    near("fm1 (b)", 3 * 300e3 * 1e-3 / photon, 300, 1)

    shells = sorted(((n, l) for n in range(1, 5) for l in range(n)), key=lambda shell: (sum(shell), shell[0]))
    before = shells[: shells.index((3, 2))]
    same("fm1 (c) order", int(before == [(1, 0), (2, 0), (2, 1), (3, 0), (3, 1), (4, 0)]), 1)
    same("fm1 (c) Z", sum(2 * (2 * l + 1) for _, l in before) + 1, 21)


def third_state():
    d, x = positive("d x")
    n = sp.symbols("n", integer=True, positive=True)
    wave = sp.sqrt(2 / d) * sp.sin(n * sp.pi * x / d)
    same("mq1 (b) norm", sp.integrate(wave**2, (x, 0, d)), 1)
    same("mq1 (b) energy", -wave.diff(x, 2) / wave, (n * sp.pi / d) ** 2)
    same("mq1 (d)", sp.integrate(wave.subs(n, 3) ** 2, (x, 0, d / 6)), sp.Rational(1, 6))


def two_boxes():
    k, T, e, D = positive("k T epsilon Delta")
    energies = [D * int(one == two) + e * (one + two) for one in (0, 1) for two in (0, 1)]
    weights = [sp.exp(-energy / (k * T)) for energy in energies]
    Z = sum(weights)
    same("fe1 (b)", Z, sp.exp(-D / (k * T)) + 2 * sp.exp(-e / (k * T)) + sp.exp(-(2 * e + D) / (k * T)))
    mean = sum(energy * weight for energy, weight in zip(energies, weights)) / Z
    same("fe1 (d)", k * T**2 * sp.log(Z).diff(T), mean)
    same("fe1 (e)", (k * T * sp.log(Z)).diff(T), k * sp.log(Z) + mean / T)


def coaxial_cable():
    a, b, i, mu0, r = positive("a b i mu0 r")
    inside, between = mu0 * i * r / (2 * sp.pi * a**2), mu0 * i / (2 * sp.pi * r)
    same("em1 (c) edge", inside.subs(r, a), between.subs(r, a))
    energy = lambda B, start, end: sp.integrate(B**2 / (2 * mu0) * 2 * sp.pi * r, (r, start, end))
    total = energy(inside, 0, a) + energy(between, a, b)
    same("em1 (d)", sp.expand_log(total), sp.expand_log(mu0 * i**2 / (4 * sp.pi) * (sp.Rational(1, 4) + sp.log(b / a))))


def half_filled():
    Q, K, eps0, ra, rb, r = positive("Q K epsilon0 r_a r_b r")
    E = Q / (2 * sp.pi * eps0 * (1 + K) * r**2)
    same("em2 (a)", eps0 * E * 2 * sp.pi * r**2 * (1 + K), Q)
    top, bottom = Q / (2 * sp.pi * (1 + K) * ra**2), K * Q / (2 * sp.pi * (1 + K) * ra**2)
    same("em2 (b)", (top + bottom) * 2 * sp.pi * ra**2, Q)
    bound = -(K - 1) * Q / (2 * sp.pi * (1 + K) * ra**2)
    same("em2 (c)", bottom + bound, eps0 * E.subs(r, ra))
    same("em2 (e)", Q / sp.integrate(E, (r, ra, rb)), 2 * sp.pi * eps0 * (1 + K) * ra * rb / (rb - ra))


def oscillator():
    m, w, hbar, b, V0 = positive("m omega hbar b V0")
    x = sp.symbols("x", real=True)
    ground = (m * w / (sp.pi * hbar)) ** sp.Rational(1, 4) * sp.exp(-m * w * x**2 / (2 * hbar))
    same("mq2 (a)", sp.sqrt(m * w / hbar) * x * ground + sp.sqrt(hbar / (m * w)) * ground.diff(x), 0)
    average = lambda f: sp.integrate(sp.powsimp(sp.expand(ground**2) * f), (x, -sp.oo, sp.oo))
    same("mq2 (b)", average(1), 1)
    same("mq2 (c)", (-(hbar**2) / (2 * m) * ground.diff(x, 2) + m * w**2 * x**2 / 2 * ground) / ground, hbar * w / 2)
    same("mq2 (d)", average(V0 * sp.exp(-(x**2) / b**2)), V0 / sp.sqrt(1 + hbar / (m * w * b**2)))


def turning_spin():
    gamma, hbar, B, t, alpha = sp.symbols("gamma hbar B t alpha", real=True)
    H = -gamma * hbar * B / 2 * sp.Matrix([[1, 0], [0, -1]])
    turn = gamma * B * t / 2
    state = sp.Matrix([sp.exp(sp.I * turn), sp.exp(sp.I * (alpha - turn))]) / sp.sqrt(2)
    same_matrix("mq3 (c)", (sp.I * hbar * state.diff(t)).applyfunc(sp.simplify), (H * state).applyfunc(sp.simplify))
    amplitude = (state[0] + state[1]) / sp.sqrt(2)
    same("mq3 (d)", sp.expand(amplitude * sp.conjugate(amplitude), complex=True), sp.expand(sp.cos((gamma * B * t - alpha) / 2) ** 2, trig=False))


def squeeze_and_release():
    P0, V0, R, V = positive("P0 V0 R V")
    pressure = P0 * (V0 / V) ** sp.Rational(5, 3)
    same("te1 (a)", -sp.integrate(sp.powdenest(pressure, force=True), (V, V0, V0 / 2)), sp.Rational(3, 2) * P0 * V0 * (2 ** sp.Rational(2, 3) - 1))
    near("te1 (a) number", 1.5 * (2 ** (2 / 3) - 1), 0.88)
    same("te1 (d)", sp.integrate(R / V, (V, V0 / 2, V0)), R * sp.log(2))


for problem in (
    spinning_spheres, pendulum, pulses_and_scandium, third_state, two_boxes,
    coaxial_cable, half_filled, oscillator, turning_spin, squeeze_and_release,
):
    problem()
