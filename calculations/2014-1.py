"""Recalculates the 2014-1 solutions."""
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def spherical_capacitor():
    Q, eps0, R1, R2, r = positive("Q epsilon0 R1 R2 r")
    field = Q / (4 * sp.pi * eps0 * r**2)
    density = eps0 * field**2 / 2
    same("em1 (a)", density, Q**2 / (32 * sp.pi**2 * eps0 * r**4))

    capacitance = 4 * sp.pi * eps0 * R1 * R2 / (R2 - R1)
    between = lambda f: sp.integrate(f, r).subs(r, R2) - sp.integrate(f, r).subs(r, R1)
    same("em1 (b)", Q / between(field), capacitance)
    same("em1 (c) shell", density * 4 * sp.pi * r**2, Q**2 / (8 * sp.pi * eps0 * r**2))
    same("em1 (c)", between(density * 4 * sp.pi * r**2), Q**2 / (2 * capacitance))


def helmholtz_coils():
    R, I, mu0, d = positive("R I mu0 d")
    z, u, turn = sp.symbols("z u phi", real=True)
    ring = sp.Matrix([R * sp.cos(turn), R * sp.sin(turn), 0])
    reach = sp.Matrix([0, 0, z]) - ring
    axial = ring.diff(turn).cross(reach)[2] / (R**2 + z**2) ** sp.Rational(3, 2)
    same("em2 (a)", mu0 * I / (4 * sp.pi) * sp.integrate(sp.simplify(axial), (turn, 0, 2 * sp.pi)),
         mu0 * I * R**2 / (2 * (R**2 + z**2) ** sp.Rational(3, 2)))

    f = (R**2 + u**2) ** sp.Rational(-3, 2)
    same("em2 (c) first", f.diff(u), -3 * u * (R**2 + u**2) ** sp.Rational(-5, 2))
    same("em2 (c) second", f.diff(u, 2), 3 * (4 * u**2 - R**2) * (R**2 + u**2) ** sp.Rational(-7, 2))

    pair = f.subs(u, z - d / 2) + f.subs(u, z + d / 2)
    centre = lambda order: pair.diff(z, order).subs({z: 0, d: R})
    same("em2 (c) at P, first", centre(1), 0)
    same("em2 (c) at P, second", centre(2), 0)

    held = lambda spacing: float((pair.subs(z, d / 2) / pair.subs(z, 0)).subs({d: spacing, R: 1}))
    near("em2 (d) two coils", held(1), 0.946, 0.001)
    near("em2 (d) the largest drop with d up to R", min(held(s / 20) for s in range(1, 21)), 0.921, 0.001)
    near("em2 (d) one coil", float((f.subs(u, R / 2) / f.subs(u, 0)).subs(R, 1)), 0.716, 0.001)


def planck_law():
    h, c, k, T, wave, nu, x = positive("h c k T lambda nu x")
    by_frequency = 8 * sp.pi * h * nu**3 / c**3 / (sp.exp(h * nu / (k * T)) - 1)
    by_wave = 8 * sp.pi * h * c / wave**5 / (sp.exp(h * c / (wave * k * T)) - 1)
    same("fm1 (a)", by_frequency.subs(nu, c / wave) * c / wave**2, by_wave)
    same("fm1 (b)", sp.limit(by_wave.subs(wave, 1 / x) / x**4, x, 0), 8 * sp.pi * k * T)

    changed = c / 4 * by_wave.subs(wave, h * c / (x * k * T)) * h * c / (k * T * x**2)
    same("fm1 (c) integrand", changed, 2 * sp.pi * k**4 * T**4 / (h**3 * c**2) * x**3 / (sp.exp(x) - 1))
    near("fm1 (c) integral", float(sp.Integral(x**3 / (sp.exp(x) - 1), (x, 0, 80)).evalf()), float(sp.pi**4 / 15), 1e-6)
    sigma = 2 * sp.pi**5 * k**4 / (15 * h**3 * c**2)
    near("fm1 (c) sigma", float(sigma.subs({k: 1.380649e-23, h: 6.62607015e-34, c: 299792458})), 5.67e-8, 0.001)


def inelastic_collision():
    v = sp.Symbol("v", positive=True)
    gamma = 1 / sp.sqrt(1 - v**2)
    second = -2 * v / (1 + v**2)
    same("fm2 (a)", (-v - v) / (1 + v**2), second)

    factor = gamma**2 * (1 + v**2)
    same("fm2 (c) factor", factor**2, 1 / (1 - second**2))
    same("fm2 (c) energy for B", 1 + factor, gamma * 2 * gamma)
    same("fm2 (c) momentum for B", factor * second, -gamma * 2 * gamma * v)


def expanding_gas():
    R, T, v, a, c, T1, v1, v2 = positive("R T v a c T1 v1 v2")
    p = R * T / v - a / v**2
    u = c * T - a / v
    same("te1 (a)", T * p.diff(T) - p, u.diff(v))
    after = T1 - a / c * (1 / v1 - 1 / v2)
    same("te1 (c)", u.subs({T: after, v: v2}), u.subs({T: T1, v: v1}))


def driven_pendulum():
    m, a, g, x0, w, t = positive("m a g x0 omega t")
    A, B = sp.symbols("A B", real=True)
    x, theta = sp.Function("x")(t), sp.Function("theta")(t)
    turn, slide = theta.diff(t), x.diff(t)
    lagrangian = m / 2 * slide**2 + m / 2 * (a**2 * turn**2 + 2 * a * slide * turn * sp.cos(theta)) + m * g * a * sp.cos(theta)
    motion = lagrangian.diff(turn).diff(t) - lagrangian.diff(theta)
    same("mc1 (a)", motion / (m * a), a * theta.diff(t, 2) + x.diff(t, 2) * sp.cos(theta) + g * sp.sin(theta))

    natural = sp.sqrt(g / a)
    forced = x0 * w**2 / (a * (natural**2 - w**2))
    small = lambda angle: a * angle.diff(t, 2) + (x0 * sp.cos(w * t)).diff(t, 2) + g * angle
    same("mc1 (b)", small(A * sp.cos(natural * t) + B * sp.sin(natural * t) + forced * sp.cos(w * t)), 0)
    resting = forced * (sp.cos(w * t) - sp.cos(natural * t))
    same("mc1 (d) motion", small(resting), 0)
    same("mc1 (d) angle", resting.subs(t, 0), 0)
    same("mc1 (d) speed", resting.diff(t).subs(t, 0), 0)


def tritium_decay():
    K, m, r0, r = positive("K m r0 r")
    kinetic = K / (2 * r0)
    before, after = kinetic - K / r0, kinetic - 2 * K / r0
    same("mc2 (b)", before, -K / (2 * r0))
    same("mc2 (c)", before / after, sp.Rational(1, 3))

    momentum = sp.sqrt(m * K * r0)
    same("mc2 (d) momentum", momentum**2 / (2 * m * r0**2), kinetic)
    turning = sorted(sp.solve(momentum**2 / (2 * m * r**2) - 2 * K / r - after, r), key=lambda root: root / r0)
    same("mc2 (d) nearest", turning[0], r0 / 3)
    same("mc2 (d) farthest", turning[1], r0)


def ammonia():
    E0, E1, t = positive("E0 E1 t")
    H = sp.Matrix([[E0, -E1], [-E1, E0]])
    low, high = sp.Matrix([1, 1]) / sp.sqrt(2), sp.Matrix([1, -1]) / sp.sqrt(2)
    same_matrix("mq1 (b) low", H * low, (E0 - E1) * low)
    same_matrix("mq1 (b) high", H * high, (E0 + E1) * high)

    state = sp.Matrix([1, -2]) / sp.sqrt(5)
    same("mq1 (d)", low.dot(state) ** 2, sp.Rational(1, 10))
    same("mq1 (d) other name", high.dot(state) ** 2, sp.Rational(9, 10))
    stays = (sp.exp(sp.I * E1 * t) + sp.exp(-sp.I * E1 * t)) / 2
    same("mq1 (a) stays in 1", sp.expand((stays * sp.conjugate(stays)).expand(complex=True)), sp.cos(E1 * t) ** 2)


def three_dimensional_oscillator():
    from itertools import product

    counts = [sum(sum(state) == level for state in product(range(4), repeat=3)) for level in range(3)]
    same_matrix("mq2 (b)", sp.Matrix(counts), sp.Matrix([1, 3, 6]))

    hbar, m, omega, r = positive("hbar m omega r")
    wave = sp.exp(-m * omega / (2 * hbar) * r**2)
    energy = (-hbar**2 / (2 * m) * (r**2 * wave.diff(r)).diff(r) / r**2 + m * omega**2 * r**2 / 2 * wave) / wave
    same("mq2 (d)", energy, 3 * hbar * omega / 2)


def ideal_gas():
    m, k, T, h, v, N, V, beta = positive("m k T h v N V beta")
    p = sp.Symbol("p", real=True)
    single = sp.integrate(sp.exp(-p**2 / (2 * m * k * T)), (p, -sp.oo, sp.oo))
    wavelength = h / sp.sqrt(2 * sp.pi * m * k * T)
    same("fe1 (a)", (single / h) ** 3, 1 / wavelength**3)

    F = -N * k * T * (sp.log(V / (N * wavelength**3)) + 1)
    log_Z = (-F / (k * T)).subs(T, 1 / (k * beta))
    same("fe1 (b)", F, -k * T * (N * sp.log(V / wavelength**3) - N * sp.log(N) + N))
    same("fe1 (c) energy", (-log_Z.diff(beta)).subs(beta, 1 / (k * T)), 3 * N * k * T / 2)
    same("fe1 (c) pressure", -F.diff(V), N * k * T / V)

    f = -k * T * (sp.log(v / wavelength**3) + 1)
    same("fe1 (d)", -f.diff(T), k * (sp.log(v / wavelength**3) + sp.Rational(5, 2)))


for problem in (
    spherical_capacitor, helmholtz_coils, planck_law, inelastic_collision, expanding_gas,
    driven_pendulum, tritium_decay, ammonia, three_dimensional_oscillator, ideal_gas,
):
    problem()
