"""Recalculates the 2023-1 solutions."""

from itertools import product

import sympy as sp
from canonical import average, mean_energy
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def thermal():
    beta, gap, moment, field, mass, w, x = positive("beta gap moment field mass w x")
    P, V, T, gamma, rho, c = positive("P V T gamma rho c")

    helium = R(5 * 400 * 300, 20000)
    same("te1a", helium / 125 * 1000, 240)
    same("te1b", R(125 * 240, 1000) * 20000 / (400 * 300), 5)

    # One mole in units of P0 V0: isochoric to P0/3, isobaric to 3 V0, isothermal back.
    isochoric = R(3, 2) * (R(1, 3) - 1)
    isobaric = R(5, 2) * (R(1, 3) * 3 - R(1, 3))
    volume = positive("volume")
    isothermal = sp.integrate(1 / volume, (volume, 3, 1))
    same("te2 isochoric", isochoric, -1)
    same("te2 isobaric", isobaric, R(5, 3))
    same("te2 isothermal", isothermal, -sp.log(3))
    same("te2 cycle", isochoric + isobaric + isothermal, R(1, 3) * 2 - sp.log(3))

    same("te3", P * gamma * V * T / (rho * V * c * T), gamma * P / (rho * c))

    for version, ratio in (("a", 4), ("b", 2)):
        temperature = positive("temperature")
        entropy = sp.integrate(R(3, 2) / temperature, (temperature, T, ratio * T))
        same(f"te4{version}", sp.expand_log(entropy), R(3, 2) * sp.expand_log(sp.log(ratio)))

    y = beta * moment * field
    ion = [(0, 0), (gap - moment * field, moment), (gap + moment * field, -moment)]
    magnetization = 2 * moment * sp.sinh(y) / (sp.exp(beta * gap) + 2 * sp.cosh(y))
    same("fe1a", average(ion, beta), magnetization.rewrite(sp.exp))
    boost = 2 * sp.exp(-beta * gap)
    energy = boost * (gap * sp.cosh(y) - moment * field * sp.sinh(y)) / (1 + boost * sp.cosh(y))
    same("fe1b", average([(level, level) for level, _ in ion], beta), energy.rewrite(sp.exp))

    for version, power, step in (("a", 2, 3), ("b", 3, 7)):
        levels = [(n**power, n**power) for n in range(1, 7)]
        excess = (average(levels, beta) - 1) / (step * sp.exp(-step * beta))
        near(f"fe2{version}", excess.subs(beta, 6).evalf(200), 1)

    p, q = sp.symbols("p q", real=True)
    kinetic = sp.integrate(sp.exp(-beta * p**2 / (2 * mass)), (p, -sp.oo, sp.oo))
    spring = sp.integrate(sp.exp(-beta * mass * w**2 * q**2 / 2), (q, -sp.oo, sp.oo))
    same("fe3a", mean_energy(kinetic**3, beta), R(3, 2) / beta)
    same("fe3b", mean_energy((kinetic * spring) ** 3, beta), 3 / beta)

    for name, oscillators, highest, stated in (
        ("fe4a", 2, 3, 1 + 2 * x + 3 * x**2 + 4 * x**3),
        ("fe4b", 3, 2, 1 + 3 * x + 6 * x**2),
    ):
        totals = [sum(levels) for levels in product(range(highest + 1), repeat=oscillators)]
        same(name, sum(x**total for total in totals if total <= highest), stated)


thermal()
