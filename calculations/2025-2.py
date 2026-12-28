"""Recalculates the 2025-2 solutions."""

from itertools import product

import sympy as sp
from canonical import average
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def thermal():
    V, T, v, t, T0, final, beta, A, J, D = positive("V T v t T0 final beta A J D")

    for version, first, second, stated in (("a", (12, 8), (2, 6), 2), ("b", (16, 8), (2, 10), R(5, 2))):
        work = sum(sp.integrate(1 / V, (V, start, end)) for start, end in (first, second))
        same(f"te1{version}", sp.expand_log(work), sp.expand_log(sp.log(stated)))

    # The signs of te2, on an ideal gas: f and g have the curvatures the statement gives.
    free = -T * sp.log(v) - R(3, 2) * T * sp.log(T)
    pressure = -sp.diff(free, v)
    same("te2a heat", -T * sp.diff(free, T, 2), R(3, 2))
    same("te2a compressibility", v * sp.diff(free, v, 2), -v * sp.diff(pressure, v))
    p = positive("p")
    gibbs = T * sp.log(p) - R(5, 2) * T * sp.log(T)
    same("te2b heat", -T * sp.diff(gibbs, T, 2), R(5, 2))
    same("te2b compressibility", -sp.diff(gibbs, p, 2) / sp.diff(gibbs, p), 1 / p)

    def shares(total, second_factor):
        temperature = R(total) / (R(3, 2) * 2 + second_factor * 3)
        return R(3, 2) * 2 * temperature, second_factor * 3 * temperature

    same("te3a first", shares(2100, R(5, 2))[0], 600)
    same("te3a second", shares(2100, R(5, 2))[1], 1500)
    near("te3b printed first", shares(1800, R(5, 2))[0], 514)
    near("te3b printed second", shares(1800, R(5, 2))[1], 1286)
    same("te3b official first", shares(1800, R(7, 2))[0], 400)
    same("te3b official second", shares(1800, R(7, 2))[1], 1400)

    for version, hot, stated in (("a", 2, R(9, 8)), ("b", 4, R(25, 16))):
        balance = sp.solve((final - T0) + (final - hot * T0), final)[0]
        entropy = sum(sp.integrate(1 / t, (t, start, balance)) for start in (T0, hot * T0))
        near(f"te4{version}", entropy.subs(T0, 1), float(sp.log(stated)), tolerance=1e-12)

    for version, copies in (("a", 3), ("b", 2)):
        states = [(0, 0)] + [(1, 1)] * copies
        same(f"fe1{version}", average(states, beta), copies * sp.exp(-beta) / (1 + copies * sp.exp(-beta)))

    same("fe2a", sp.Integer(10**3 * 10**2), 10**5)
    same("fe2b", sp.Integer(10**2 * 10**5), 10**7)

    phase, time = sp.symbols("phase time", real=True)
    place = A * sp.cos(time + phase)
    mean = sp.integrate(place, (phase, 0, 2 * sp.pi)) / (2 * sp.pi)
    square = sp.integrate(sp.expand_trig(place) ** 2, (phase, 0, 2 * sp.pi)) / (2 * sp.pi)
    same("fe3a", square - mean**2, A**2 / 2)
    same("fe3b", sp.sqrt(sp.simplify(square - mean**2)), A / sp.sqrt(2))

    def ground(anisotropy):
        energies = {pair: -pair[0] * pair[1] + anisotropy * (pair[0] ** 2 + pair[1] ** 2) for pair in product((1, 0, -1), repeat=2)}
        lowest = min(energies.values())
        return sorted(pair for pair, energy in energies.items() if energy == lowest)

    same("fe4a", sp.Integer(ground(R(2, 5)) == [(-1, -1), (1, 1)]), 1)
    same("fe4b", sp.Integer(ground(R(3, 5)) == [(0, 0)]), 1)


thermal()
