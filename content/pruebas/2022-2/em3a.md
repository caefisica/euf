---
title: Carga que viaja paralela a un hilo cargado con corriente
topics: [magnetostatica, electrostatica]
paper: true
---
# pt
Em um certo instante uma partícula com carga $q$ se desloca com uma velocidade $\mathbf v$ cuja direção é paralela a um fio infinito contendo uma distribuição de carga linear $\lambda$ constante. A distância entre o fio e a partícula é igual a $R$. O fio também carrega uma corrente elétrica $I$ de mesmo sentido de $\mathbf v$. Qual deve ser a magnitude de $\mathbf v$ para que a partícula continue se deslocando paralelamente ao fio?

- [x] $v=\dfrac{\lambda}{\epsilon_0\mu_0I}$
- [ ] $v=\dfrac{\lambda}{2\pi\epsilon_0\mu_0I}$
- [ ] $v=\dfrac{\lambda}{4\pi\epsilon_0\mu_0I}$
- [ ] $v=\dfrac{4\pi\lambda}{\epsilon_0\mu_0I}$
- [ ] $v=\dfrac{2\pi\lambda}{\epsilon_0\mu_0I}$

# es
En cierto instante una partícula con carga $q$ se mueve con una velocidad $\mathbf v$ cuya dirección es paralela a un hilo infinito con una distribución lineal de carga $\lambda$ constante. La distancia entre el hilo y la partícula es $R$. El hilo también lleva una corriente eléctrica $I$ en el mismo sentido que $\mathbf v$. ¿Cuál debe ser la magnitud de $\mathbf v$ para que la partícula siga moviéndose paralela al hilo?

# pistas
1. Para que la partícula siga en línea recta, la fuerza total sobre ella debe ser cero.
2. El campo eléctrico del hilo sale de la ley de Gauss y el magnético, de la ley de Ampère. Los dos van como $1/R$.
3. Iguala $qE$ con $qvB$ y mira qué se cancela.

# solución
A la distancia $R$ del hilo, las leyes de Gauss y de Ampère dan

$$E=\frac{\lambda}{2\pi\epsilon_0R},\qquad B=\frac{\mu_0I}{2\pi R}$$

La fuerza eléctrica es radial. Si $q$ y $\lambda$ tienen el mismo signo, por ejemplo positivo, aleja la partícula del hilo. La fuerza magnética sobre una carga positiva que se mueve en el sentido de $I$ apunta hacia el hilo. Las dos se cancelan si

$$qE=qvB$$

$$\frac{\lambda}{2\pi\epsilon_0R}=\frac{\mu_0Iv}{2\pi R}$$

Se cancelan $q$, $R$ y $2\pi$:

$$v=\frac{\lambda}{\epsilon_0\mu_0I}$$

**Comprobación.** Como $\epsilon_0\mu_0=1/c^2$, el resultado equivale a $Iv=\lambda c^2$. $I$ se mide en $\mathrm{C/s}$ y $\lambda$ en $\mathrm{C/m}$, así que los dos lados tienen unidades de $\mathrm{C\,m/s^2}$.

**Error común.** Los factores $2\pi$ o $4\pi$ sobran: los dos campos tienen el mismo $2\pi R$ en el denominador.
