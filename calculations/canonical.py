"""Boltzmann sums over a list of states. A state is a pair: its energy and the quantity to average."""

import sympy as sp


def partition(states, beta):
    return sum(sp.exp(-beta * energy) for energy, _ in states)


def average(states, beta):
    weighted = sum(quantity * sp.exp(-beta * energy) for energy, quantity in states)
    return weighted / partition(states, beta)


def mean_energy(partition_function, beta):
    return -sp.diff(sp.log(partition_function), beta)
