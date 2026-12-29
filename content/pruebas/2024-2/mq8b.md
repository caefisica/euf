---
title: Evolución temporal con un hamiltoniano diagonal
topics: [evolucion]
paper: false
---
# pt
Considere um sistema quântico cujo espaço de estados é tridimensional. Seja $\{\ket a,\ket b,\ket c\}$ uma base ortonormal nesse espaço. O Hamiltoniano do sistema é

$$H=\hbar\omega\left(\ket a\bra a+2\ket b\bra b-2\ket c\bra c\right).$$

Suponha que no tempo $t=0$ o sistema se encontre no seguinte estado

$$\ket{\psi(0)}=\frac1{\sqrt3}\ket a+\frac1{\sqrt3}\ket b+\frac1{\sqrt3}\ket c.$$

O estado do sistema em um tempo $t>0$ será

- [x] $\ket{\psi(t)}=(\ee^{-i\omega t}\ket a+\ee^{-2i\omega t}\ket b\allowbreak+\ee^{2i\omega t}\ket c)/\sqrt3$.
- [ ] $\ket{\psi(t)}=(\ee^{i\omega t}\ket a+\ee^{2i\omega t}\ket b\allowbreak+\ee^{-2i\omega t}\ket c)/\sqrt3$.
- [ ] $\ket{\psi(t)}=(\ee^{-i\omega t}\ket a+\ee^{-2i\omega t}\ket b\allowbreak-\ee^{2i\omega t}\ket c)/\sqrt3$.
- [ ] $\ket{\psi(t)}=(\ee^{i\omega t}\ket a+\ee^{2i\omega t}\ket b\allowbreak-\ee^{-2i\omega t}\ket c)/\sqrt3$.
- [ ] $\ket{\psi(t)}=(\ee^{i\omega t}\ket a+\ee^{2i\omega t}\ket b\allowbreak-\ee^{2i\omega t}\ket c)/\sqrt3$.

# es
Considera un sistema cuántico cuyo espacio de estados es tridimensional. Sea $\{\ket a,\ket b,\ket c\}$ una base ortonormal de ese espacio. El hamiltoniano del sistema es

$$H=\hbar\omega\left(\ket a\bra a+2\ket b\bra b-2\ket c\bra c\right).$$

Supón que en el instante $t=0$ el sistema se encuentra en el estado

$$\ket{\psi(0)}=\frac1{\sqrt3}\ket a+\frac1{\sqrt3}\ket b+\frac1{\sqrt3}\ket c.$$

El estado del sistema en un instante $t>0$ será

# pistas
1. El hamiltoniano ya es diagonal en esta base. Lee la energía de cada estado.
2. Un autoestado de energía $E$ evoluciona con el factor $\ee^{-iEt/\hbar}$.
3. Cuida el signo de la fase en el estado de energía negativa.

# errores

1. Usa $\ee^{+iEt/\hbar}$. La evolución lleva el signo contrario, $\ee^{-iEt/\hbar}$, en las tres fases.
2. Las fases son correctas, pero el signo de la energía de $\ket c$ aparece también delante del término. En $t=0$ no se recupera $\ket{\psi(0)}$.
3. Usa $\ee^{+iEt/\hbar}$ y además pone un signo menos delante de $\ket c$. En $t=0$ no se recupera $\ket{\psi(0)}$.
4. Solo acierta con la fase de $\ket c$. Las de $\ket a$ y $\ket b$ tienen el signo cambiado, y en $t=0$ no se recupera $\ket{\psi(0)}$.

# solución
$H$ es diagonal en la base $\{\ket a,\ket b,\ket c\}$, con energías

$$E_a=\hbar\omega,\quad E_b=2\hbar\omega,\quad E_c=-2\hbar\omega$$

Cada componente se multiplica por $\ee^{-iEt/\hbar}$:

$$\ket a\to\ee^{-i\omega t}\ket a$$

$$\ket b\to\ee^{-2i\omega t}\ket b$$

$$\ket c\to\ee^{2i\omega t}\ket c$$

Entonces

$$\ket{\psi(t)}=\frac{\ee^{-i\omega t}\ket a+\ee^{-2i\omega t}\ket b+\ee^{2i\omega t}\ket c}{\sqrt3}$$

**Comprobación.** En $t=0$ las tres fases valen 1 y se recupera $\ket{\psi(0)}$. Eso descarta las opciones con un signo menos entre términos. Además, $i\hbar\,\partial_t$ aplicado a $\ee^{2i\omega t}\ket c$ da $-2\hbar\omega\,\ee^{2i\omega t}\ket c$, la energía correcta.

**Error común.** Usar $\ee^{+iEt/\hbar}$, que invierte el signo de las tres fases.
