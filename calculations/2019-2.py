"""Recalculates the 2019-2 solutions."""

import sympy as sp
from check import near, same, same_matrix

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def blocks():
    m1, m2, mu1, mu2, g, x, x1, x2, alpha, speed = positive("m_1 m_2 mu_1 mu_2 g x x_1 x_2 alpha v")
    push, contact, a = sp.symbols("F C a")
    motion = [push - contact - mu1 * m1 * g - m1 * a, contact - mu2 * m2 * g - m2 * a]
    found = sp.solve(motion, [a, contact])[a]
    rubbing = (mu1 * m1 + mu2 * m2) * g
    same("mc1 (b)", found, (push - rubbing) / (m1 + m2))

    gained = sp.integrate((m1 + m2) * found.subs(push, alpha * x), (x, x1, x2))
    same("mc1 (c)", gained, alpha * (x2**2 - x1**2) / 2 - rubbing * (x2 - x1))

    carried = mu1 * (m1 + m2) * g * speed
    ratio = sp.solve(carried - 2 * rubbing * speed, mu2)[0] / mu1
    same("mc1 (d)", ratio, (m2 - m1) / (2 * m2))


def hanging_pendulum():
    big, m, l, g, t = positive("M m l g t")
    x, angle = sp.Function("x")(t), sp.Function("theta")(t)
    bob = sp.Matrix([x + l * sp.sin(angle), -l * sp.cos(angle)])
    kinetic = big * x.diff(t) ** 2 / 2 + m * bob.diff(t).dot(bob.diff(t)) / 2
    lagrangian = kinetic - m * g * bob[1]

    dx, turn = x.diff(t), angle.diff(t)
    stated = (big + m) * dx**2 / 2 + m * l**2 * turn**2 / 2 + m * l * dx * turn * sp.cos(angle)
    same("mc2 (a) lagrangian", lagrangian, stated + m * g * l * sp.cos(angle))

    motion = lambda q: lagrangian.diff(q.diff(t)).diff(t) - lagrangian.diff(q)
    of_block = (big + m) * dx.diff(t) + m * l * turn.diff(t) * sp.cos(angle) - m * l * turn**2 * sp.sin(angle)
    of_bob = l * turn.diff(t) + dx.diff(t) * sp.cos(angle) + g * sp.sin(angle)
    same("mc2 (a) block", motion(x), of_block)
    same("mc2 (a) bob", motion(angle) / (m * l), of_bob)
    same("mc2 (b)", lagrangian.diff(dx), (big + m) * dx + m * l * turn * sp.cos(angle))

    masses = sp.Matrix([[big + m, m * l], [m * l, m * l**2]])
    springs = sp.diag(0, m * g * l)
    square = (big + m) * g / (big * l)
    mode = sp.Matrix([-m * l / (big + m), 1])
    same_matrix("mc2 (c)", (springs - square * masses) * mode, sp.zeros(2, 1))


def ships():
    c = 3e8
    same("fm1 (a)", 1000 * sp.sqrt(1 - R(24, 25) ** 2), 280)
    near("fm1 (b)", c**2 * 1e-3 / 1e6, 9e7)
    near("fm1 (b) in c", c * 1e-3 / 1e6, 0.3)
    same("fm1 (c)", 1 / sp.sqrt(1 - R(3, 4)), 2)
    near("fm1 (c) value", float(sp.sqrt(3) / 2), 0.87)


def well():
    x, a, m, hbar = positive("x a m hbar")
    n = sp.symbols("n", integer=True, positive=True)
    level = sp.sin(n * sp.pi * x / a)
    energy = (n * sp.pi * hbar / a) ** 2 / (2 * m)
    kinetic = lambda f: -(hbar**2) / (2 * m) * f.diff(x, 2)
    same("mq1 (a)", kinetic(level), energy * level)
    same("mq1 (a) wall", level.subs(x, a), 0)

    start = sp.sqrt(30 / a**5) * (a * x - x**2)
    same("mq1 (c)", sp.integrate(sp.expand(start**2), (x, 0, a)), 1)
    mean = sp.integrate(sp.expand(start * kinetic(start)), (x, 0, a))
    same("mq1 (d)", mean, 5 * hbar**2 / (m * a**2))
    near("mq1 (d) lowest level", float(sp.pi**2 / 2), 4.93)


def compression():
    pressure, volume, gamma = 1.01e5, 1e-3, 1.4
    near("te1 (a)", pressure * 10, 1.01e6)
    near("te1 (b)", pressure * 10**gamma, 2.5e6, 0.02)
    near("te1 (c)", 1 - 330 / 300 / 10, 0.89)

    v = sp.symbols("v", positive=True)
    isothermal = sp.integrate(pressure * volume / v, (v, volume / 10, volume))
    adiabatic = sp.integrate(pressure * volume**gamma * v**-gamma, (v, volume / 10, volume))
    near("te1 (d) isothermal", float(isothermal), 230, 0.02)
    near("te1 (d) adiabatic", float(adiabatic), 380)


def solenoid():
    r, radius, t, w, mu, n, current = positive("r R t omega mu_0 n I_0")
    field = mu * n * current * sp.sin(w * t)
    around = lambda flux: -flux.diff(t) / (2 * sp.pi * r)
    inside = -mu * n * current * w * r * sp.cos(w * t) / 2
    outside = -mu * n * current * w * radius**2 * sp.cos(w * t) / (2 * r)
    same("em1 (b)", around(field * sp.pi * r**2), inside)
    same("em1 (c)", around(field * sp.pi * radius**2), outside)
    same("em1 at the wall", inside.subs(r, radius), outside.subs(r, radius))
    same("em1 (b) curl", (r * inside).diff(r) / r, -field.diff(t))


def capacitor():
    t, resistance, volts, a, d, eps, mu = positive("t R V a d epsilon_0 mu_0")
    capacity = eps * sp.pi * a**2 / d
    fading = sp.exp(-t / (resistance * capacity))
    charge = capacity * volts * (1 - fading)
    current = charge.diff(t)
    same("em2 (b) Kirchhoff", resistance * current + charge / capacity, volts)
    same("em2 (b)", current, volts / resistance * fading)

    electric = charge / (eps * sp.pi * a**2)
    magnetic = mu * eps * electric.diff(t) * sp.pi * a**2 / (2 * sp.pi * a)
    same("em2 (c)", magnetic, mu * volts * fading / (2 * sp.pi * a * resistance))
    flow = electric * magnetic / mu
    same("em2 (d) Poynting", flow, volts**2 * fading * (1 - fading) / (2 * sp.pi * a * d * resistance))
    entering = flow * 2 * sp.pi * a * d
    same("em2 (d) power", entering, volts**2 / resistance * fading * (1 - fading))
    same("em2 (d) stored", entering, (charge**2 / (2 * capacity)).diff(t))


def stars():
    same("fm2 (a)", R(3000, 6000), R(1, 2))
    same("fm2 (b)", R(6000, 3000) ** 4, 16)
    same("fm2 (c)", sp.sqrt(4 * 10**4 * 16), 800)


def three_levels():
    t, w = positive("t omega")
    h = sp.Matrix([[0, 1, 0], [1, 0, 0], [0, 0, 2]])
    states = [sp.Matrix([1, -1, 0]) / sp.sqrt(2), sp.Matrix([1, 1, 0]) / sp.sqrt(2), sp.Matrix([0, 0, 1])]
    start = sp.Matrix([R(1, 2), R(1, 2), 1 / sp.sqrt(2)])
    for state, energy, chance in zip(states, [-1, 1, 2], [0, R(1, 2), R(1, 2)]):
        same_matrix(f"mq2 (a) level {energy}", h * state, energy * state)
        same(f"mq2 (b) level {energy}", state.dot(start) ** 2, chance)

    one, two = sp.exp(-sp.I * w * t), sp.exp(-2 * sp.I * w * t)
    later = sp.Matrix([one / 2, one / 2, two / sp.sqrt(2)])
    same_matrix("mq2 (c) equation", sp.I * later.diff(t), w * h * later)
    same_matrix("mq2 (c) start", later.subs(t, 0), start)

    observable = sp.Matrix([[0, 1, 0], [1, 0, 1], [0, 1, 0]])
    same("mq2 (d)", (states[0].T * observable * states[0])[0], -1)


def three_state_atoms():
    # Energies in units of k_B.
    T, beta = positive("T beta")
    gap = sp.symbols("Delta", real=True)
    one = 1 + 2 * sp.exp(-beta * gap)
    energy = -sp.log(one).diff(beta).subs(beta, 1 / T)
    same("fe1 (a)", energy, 2 * gap / (sp.exp(gap / T) + 2))

    entropy = (T * sp.log(one.subs(beta, 1 / T))).diff(T)
    stated = sp.log(1 + 2 * sp.exp(-gap / T)) + 2 * gap / (T * (sp.exp(gap / T) + 2))
    same("fe1 (b)", entropy, stated)

    at = lambda size, heat: float(stated.subs({gap: size, T: heat}))
    near("fe1 (c) cold", 1 + at(1, 0.02), 1)
    near("fe1 (c) hot", at(1, 1e4), float(sp.log(3)))
    near("fe1 (d) cold", at(-1, 0.02), float(sp.log(2)))
    near("fe1 (d) hot", at(-1, 1e4), float(sp.log(3)))


blocks()
hanging_pendulum()
ships()
well()
compression()
solenoid()
capacitor()
stars()
three_levels()
three_state_atoms()
