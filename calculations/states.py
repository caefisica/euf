"""Finite matrices for the quantum mechanics solutions, in units where hbar is 1."""

import sympy as sp


def mean(operator, state):
    value = (state.H * operator * state)[0] / (state.H * state)[0]
    return sp.simplify(value.rewrite(sp.cos))


def projector(operator, value):
    """Projects on the states where the Hermitian operator has this value."""
    result = sp.eye(operator.rows)
    for other in operator.eigenvals():
        if sp.simplify(other - value) != 0:
            result = result * (operator - other * sp.eye(operator.rows)) / (value - other)
    return result


def probability(operator, value, state):
    return sp.simplify(mean(projector(operator, value), state))


def spin(j):
    """The x, y and z components, with the largest projection first."""
    size = int(2 * j + 1)
    raising = sp.zeros(size)
    for row in range(size - 1):
        m = j - row - 1
        raising[row, row + 1] = sp.sqrt(j * (j + 1) - m * (m + 1))

    x = (raising + raising.H) / 2
    y = (raising - raising.H) / (2 * sp.I)
    z = sp.diag(*[j - row for row in range(size)])
    return x, y, z


def lowering(size):
    """The oscillator's lowering operator on its first levels."""
    return sp.Matrix(size, size, lambda row, column: sp.sqrt(column) if column == row + 1 else 0)
