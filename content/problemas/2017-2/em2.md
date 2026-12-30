---
title: Ondas en un medio conductor
topics: [ondas, maxwell]
---

# pt

Considere a propagação de ondas eletromagnéticas num meio linear, homogêneo e isotrópico com condutividade elétrica $\sigma$, permissividade elétrica $\epsilon$ e permeabilidade magnética $\mu$, na ausência de fontes de cargas elétricas livres ($\rho_F=0$).

(a) Escreva as equações de Maxwell para os campos elétrico $\mathbf E$ e magnético $\mathbf B$ no meio, em termos de $\sigma$, $\epsilon$ e $\mu$.

(b) Encontre a equação diferencial que envolve apenas o campo elétrico $\mathbf E$.

(c) Considere uma solução do tipo onda plana $\mathbf E(x,t)=\mathbf E_0e^{i(kx-\omega t)}$ e obtenha a relação entre $k$ e $\omega$ em termos de $\sigma$, $\epsilon$ e $\mu$.

(d) Com relação ao resultado do item (c), interprete fisicamente a diferença entre os casos $\sigma\neq0$ e $\sigma=0$.

# es

Considera la propagación de ondas electromagnéticas en un medio lineal, homogéneo e isótropo con conductividad eléctrica $\sigma$, permitividad eléctrica $\epsilon$ y permeabilidad magnética $\mu$, sin cargas eléctricas libres ($\rho_F=0$).

(a) Escribe las ecuaciones de Maxwell para los campos eléctrico $\mathbf E$ y magnético $\mathbf B$ en el medio, en términos de $\sigma$, $\epsilon$ y $\mu$.

(b) Encuentra la ecuación diferencial en la que solo aparece el campo eléctrico $\mathbf E$.

(c) Considera una solución del tipo onda plana $\mathbf E(x,t)=\mathbf E_0e^{i(kx-\omega t)}$ y obtén la relación entre $k$ y $\omega$ en términos de $\sigma$, $\epsilon$ y $\mu$.

(d) A partir del resultado de (c), interpreta físicamente la diferencia entre los casos $\sigma\neq0$ y $\sigma=0$.

# pistas

(a) La corriente libre cumple la ley de Ohm, $\mathbf J=\sigma\mathbf E$.

(b) Aplica el rotacional a la ley de Faraday y usa $\nabla\times(\nabla\times\mathbf E)=\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E$.

(c) En la onda plana, $\nabla^2\to-k^2$ y $\partial/\partial t\to-i\omega$.

(d) Fíjate en si $k$ es real o complejo, y en lo que hace su parte imaginaria en $e^{ikx}$.

# resultados

(a) $\nabla\cdot\mathbf E=0$ y $\nabla\cdot\mathbf B=0$

$\nabla\times\mathbf E=-\dfrac{\partial\mathbf B}{\partial t}$

$\nabla\times\mathbf B=\mu\sigma\mathbf E+\mu\epsilon\dfrac{\partial\mathbf E}{\partial t}$

(b) $\nabla^2\mathbf E=\mu\sigma\dfrac{\partial\mathbf E}{\partial t}+\mu\epsilon\dfrac{\partial^2\mathbf E}{\partial t^2}$

(c) $k^2=\mu\epsilon\omega^2+i\mu\sigma\omega$

(d) Tu respuesta debe decir:

- con $\sigma=0$, $k$ es real y la onda avanza sin perder amplitud, con velocidad $1/\sqrt{\mu\epsilon}$;
- con $\sigma\neq0$, $k$ es complejo y la amplitud decae exponencialmente, porque la onda cede energía a las corrientes del medio.

# solución

(a) Con $\rho_F=0$ y la corriente libre $\mathbf J=\sigma\mathbf E$:

$$\nabla\cdot\mathbf E=0$$

$$\nabla\cdot\mathbf B=0$$

$$\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}$$

$$\nabla\times\mathbf B=\mu\sigma\mathbf E+\mu\epsilon\frac{\partial\mathbf E}{\partial t}$$

(b) **Rotacional de la ley de Faraday.**

$$\nabla\times(\nabla\times\mathbf E)=-\frac{\partial}{\partial t}(\nabla\times\mathbf B)$$

**Lado izquierdo.** Como $\nabla\cdot\mathbf E=0$, vale $\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E=-\nabla^2\mathbf E$.

**Lado derecho.** Sustituimos $\nabla\times\mathbf B$ por la ley de Ampère-Maxwell y cambiamos el signo de los dos lados:

$$\nabla^2\mathbf E=\mu\sigma\frac{\partial\mathbf E}{\partial t}+\mu\epsilon\frac{\partial^2\mathbf E}{\partial t^2}$$

(c) En la onda plana cada derivada es un factor:

$$\nabla^2\mathbf E=-k^2\mathbf E$$

$$\frac{\partial\mathbf E}{\partial t}=-i\omega\mathbf E,\qquad\frac{\partial^2\mathbf E}{\partial t^2}=-\omega^2\mathbf E$$

Sustituimos y dividimos entre $-\mathbf E$:

$$k^2=\mu\epsilon\omega^2+i\mu\sigma\omega$$

(d) **Aislante, $\sigma=0$.** $k=\omega\sqrt{\mu\epsilon}$ es real. La onda avanza con velocidad $\omega/k=1/\sqrt{\mu\epsilon}$, la misma para todas las frecuencias, y su amplitud no cambia.

**Conductor, $\sigma\neq0$.** $k$ es complejo. Lo escribimos $k=k_r+ik_i$, con $k_i>0$ para una onda que avanza hacia $+x$:

$$\mathbf E=\mathbf E_0e^{-k_ix}e^{i(k_rx-\omega t)}$$

La amplitud cae en un factor $e$ cada distancia $\delta=1/k_i$, la profundidad de penetración. El campo mueve las cargas libres, y la energía de la onda se convierte en calor por efecto Joule.

**Valor de $k_i$.** Igualamos las partes reales e imaginarias de $k^2$:

$$k_r^2-k_i^2=\mu\epsilon\omega^2,\qquad2k_rk_i=\mu\sigma\omega$$

$$k_i=\omega\sqrt{\frac{\mu\epsilon}2}\left[\sqrt{1+\left(\frac\sigma{\epsilon\omega}\right)^2}-1\right]^{1/2}$$

Si $\sigma=0$, $k_i=0$ y se recupera la onda sin atenuación.
