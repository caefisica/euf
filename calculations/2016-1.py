"""Recalculates the 2016-1 solutions. fm2 (a) and (b) are arguments, not results to compute."""

import sympy as sp
from check import near, same, same_matrix

R = sp.Rational
BOLTZMANN = 1.380649e-23
HBAR = 1.054572e-34


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    g, h, l, m, r, t, v = positive("g h l m r t v")
    slope = positive("theta")

    spin = R(2, 5) * m * r**2
    rolling = m * v**2 / 2 + spin * (v / r) ** 2 / 2
    same("mc1 (c)", sp.solve(rolling - m * g * h, v)[0], sp.sqrt(R(10, 7) * g * h))

    a, friction = sp.symbols("a f")
    motion = sp.solve(
        [m * g * sp.sin(slope) - friction - m * a, friction * r - spin * a / r], [a, friction]
    )
    same("mc1 (d) acceleration", motion[a], R(5, 7) * g * sp.sin(slope))
    same("mc1 (d) speed", 2 * motion[a] * h / sp.sin(slope), R(10, 7) * g * h)

    angle = sp.Function("theta")(t)
    place = sp.Matrix([l * sp.sin(angle), -l * sp.cos(angle)])
    velocity = place.diff(t)
    lagrangian = m * velocity.dot(velocity) / 2 - m * g * (place[1] + l)
    same("mc2 (a)", lagrangian, m * l**2 * angle.diff(t) ** 2 / 2 - m * g * l * (1 - sp.cos(angle)))

    equation = lagrangian.diff(angle.diff(t)).diff(t) - lagrangian.diff(angle)
    same("mc2 (b)", equation / (m * l**2), angle.diff(t, 2) + g / l * sp.sin(angle))

    x = sp.symbols("x")
    curvature = (m * g * l * (1 - sp.cos(x))).diff(x, 2)
    same("mc2 (c) below", curvature.subs(x, 0), m * g * l)
    same("mc2 (c) above", curvature.subs(x, sp.pi), -m * g * l)
    same("mc2 (d)", sp.sqrt(curvature.subs(x, 0) / (m * l**2)), sp.sqrt(g / l))


def modern():
    before, after, m, c, h, wave = positive("E_0 E m c h lambda_0")
    cosine = sp.symbols("k")
    from_momentum = before**2 + after**2 - 2 * before * after * cosine
    from_energy = (before - after + m * c**2) ** 2 - m**2 * c**4
    scattered = sp.solve(from_momentum - from_energy, after)[0]
    same("fm1 (b)", 1 / scattered - 1 / before, (1 - cosine) / (m * c**2))

    at_right_angle = scattered.subs({cosine: 0, before: h * c / wave})
    compton = h / (m * c)
    same("fm1 (c)", h * c / at_right_angle, wave + compton)
    same("fm1 (d)", h * c / wave - at_right_angle, h * c / wave * compton / (wave + compton))

    speed, time, own, length = positive("V t tau L")
    proper = sp.solve(-(c**2) * own**2 - (speed**2 - c**2) * time**2, own**2)[0]
    same("fm2 (c)", proper, (1 - speed**2 / c**2) * time**2)
    contracted = speed**2 * proper.subs(time, length / speed)
    same("fm2 (d)", contracted, (1 - speed**2 / c**2) * length**2)


def quantum():
    m, omega, hbar, field, gamma, t = positive("m omega hbar B gamma t")

    # A truncated matrix is exact away from its last row and column.
    size, kept = 8, 5
    lower = sp.Matrix(size, size, lambda i, j: sp.sqrt(j) if i == j - 1 else 0)
    x = sp.sqrt(hbar / (2 * m * omega)) * (lower + lower.T)
    p = sp.I * sp.sqrt(hbar * m * omega / 2) * (lower.T - lower)
    delta = sp.KroneckerDelta

    def stated_x(i, j):
        return sp.sqrt(hbar / (2 * m * omega)) * (
            sp.sqrt(j) * delta(i, j - 1) + sp.sqrt(j + 1) * delta(i, j + 1)
        )

    def stated_p(i, j):
        return sp.I * sp.sqrt(hbar * m * omega / 2) * (
            sp.sqrt(j + 1) * delta(i, j + 1) - sp.sqrt(j) * delta(i, j - 1)
        )

    from_ladder = sp.sqrt(m * omega / (2 * hbar)) * x + sp.I * p / sp.sqrt(2 * m * omega * hbar)
    same_matrix("mq1 (a) ladder", from_ladder, lower)
    same_matrix("mq1 (a) x", x, sp.Matrix(size, size, stated_x))
    same_matrix("mq1 (a) p", p, sp.Matrix(size, size, stated_p))

    energy = p * p / (2 * m) + m * omega**2 * x * x / 2
    for n in range(kept):
        same(f"mq1 (b) n={n}", (x * x)[n, n], hbar / (m * omega) * (n + R(1, 2)))
        same(f"mq1 (c) n={n}", energy[n, n] / (m * omega**2 * (x * x)[n, n] / 2), 2)
    commutator = (lower * energy - energy * lower)[:kept, :kept]
    same_matrix("mq1 (d)", commutator, hbar * omega * lower[:kept, :kept])

    # In the basis |+>, |->, from the relations the paper gives.
    spin_x = hbar / 2 * sp.Matrix([[0, 1], [1, 0]])
    spin_y = hbar / 2 * sp.Matrix([[0, -sp.I], [sp.I, 0]])
    spin_z = hbar / 2 * sp.Matrix([[1, 0], [0, -1]])
    start = sp.Matrix([1, -1]) / sp.sqrt(2)
    state = (sp.I * gamma * field * spin_z * t / hbar).exp() * start
    turn = gamma * field * t

    stated = sp.Matrix([sp.exp(sp.I * turn / 2), -sp.exp(-sp.I * turn / 2)]) / sp.sqrt(2)
    same_matrix("mq2 (b)", state, stated)
    mean = lambda spin: (state.H * spin * state)[0].rewrite(sp.cos)
    same("mq2 (c) x", mean(spin_x), -hbar / 2 * sp.cos(turn))
    same("mq2 (c) y", mean(spin_y), hbar / 2 * sp.sin(turn))
    same("mq2 (c) z", mean(spin_z), 0)
    same_matrix("mq2 (d) one turn", state.subs(t, 2 * sp.pi / (gamma * field)), -start)
    same_matrix("mq2 (d) two turns", state.subs(t, 4 * sp.pi / (gamma * field)), start)


def electromagnetism():
    a, b, c, r, rho, eps, charge = positive("a b c r rho varepsilon_0 Q")
    inside = rho * R(4, 3) * sp.pi * r**3 / (4 * sp.pi * eps * r**2)
    same("em1 (a) inside", inside, rho * r / (3 * eps))
    outside = charge / (4 * sp.pi * eps * r**2)
    whole = R(4, 3) * sp.pi * a**3 * rho
    same("em1 (c) no step at a", inside.subs(r, a), outside.subs({r: a, charge: whole}))
    same("em1 (b) inner", -eps * outside.subs(r, b), -charge / (4 * sp.pi * b**2))
    same("em1 (b) outer", eps * outside.subs(r, c), charge / (4 * sp.pi * c**2))

    z, t = sp.symbols("z t", real=True)
    k, light, top = positive("k c E_0")
    phase = sp.cos(k * z - light * k * t)
    electric, magnetic = top * phase, top / light * phase
    same("em2 (a) wave", electric.diff(z, 2), electric.diff(t, 2) / light**2)
    same("em2 (c) Faraday", electric.diff(z), -magnetic.diff(t))
    same("em2 (c) Ampere", -magnetic.diff(z), electric.diff(t) / light**2)


def thermal():
    hot, cold, gas, moles = positive("T_a T_b R n")
    gamma, ratio, volume = positive("gamma r V")
    given = gas * moles / (gamma - 1) * (hot - cold)
    taken = moles * gas * cold * sp.integrate(1 / volume, (volume, 1, ratio))
    efficiency = (given - taken) / given
    stated = 1 - (gamma - 1) * cold * sp.log(ratio) / (hot - cold)
    same("te1 (c)", efficiency, stated)

    by_adiabat = sp.log(hot / cold) / (gamma - 1)
    of_temperatures = stated.subs(sp.log(ratio), by_adiabat)
    same("te1 (d)", of_temperatures, 1 - cold / (hot - cold) * sp.log(hot / cold))
    near("te1 (d) efficiency", of_temperatures.subs(hot, 2 * cold), 0.31, 0.02)
    near("te1 (d) ratio", 2 * of_temperatures.subs(hot, 2 * cold), 0.61)


def statistical():
    m, omega, heat, h, count = positive("m omega theta h N")
    x, p = sp.symbols("x p", real=True)
    of_momentum = sp.integrate(sp.exp(-(p**2) / (2 * m * heat)), (p, -sp.oo, sp.oo))
    in_place = sp.exp(-m * omega**2 * x**2 / (2 * heat))
    total = of_momentum * sp.integrate(in_place, (x, -sp.oo, sp.oo)) / h
    same("fe1 (a)", total, heat / (h / (2 * sp.pi) * omega))

    chance = of_momentum * in_place / (h * total)
    stated = 3 * count * omega * sp.sqrt(m / (2 * sp.pi * heat)) * in_place
    same("fe1 (b)", 3 * count * chance, stated)
    potential = sp.integrate(m * omega**2 * x**2 / 2 * chance, (x, -sp.oo, sp.oo))
    same("fe1 (c)", potential, heat / 2)

    frequency = 300 * BOLTZMANN / HBAR
    root = (BOLTZMANN * 1400 / 1.0e-25) ** 0.5
    near("fe1 (d) frequency", frequency, 3.9e13)
    near("fe1 (d) root", root, 4.4e2)
    near("fe1 (d) x0", root / frequency, 1.1e-11, 0.02)
    near("fe1 (d) f", root / frequency / (10 / 3 * 1e-10), 0.03, 0.12)


mechanics()
modern()
quantum()
electromagnetism()
thermal()
statistical()
