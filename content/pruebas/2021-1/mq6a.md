---
title: "Dos estados de una caja: momento lineal medio"
topics: [potenciales-1d, evolucion]
paper: true
---
# pt
Uma partícula de massa $m$ está confinada a uma região unidimensional delimitada por $0\le x\le L$. Esse sistema se encontra em um estado descrito pela função de onda

$$\Psi(x,t)=A\sen\left(\frac{2\pi}Lx\right)\exp\left(-i\frac{2\pi^2\hbar}{mL^2}t\right)\allowbreak+B\sen\left(\frac{4\pi}Lx\right)\exp\left(-i\frac{8\pi^2\hbar}{mL^2}t\right)$$

onde A e B são constantes reais que satisfazem a condição de normalização.

Indique a afirmativa correta com relação à situação descrita acima.

- [x] O valor esperado do *momentum* linear é nulo.
- [ ] Como se trata de uma combinação de estados estacionários, a densidade de probabilidade da posição da partícula não varia no tempo.
- [ ] A densidade de probabilidade da posição da partícula não é nula em nenhum ponto do intervalo $0\le x\le L$.
- [ ] O valor médio da energia do sistema é $\langle E\rangle=\frac{5\pi^2\hbar^2}{mL^2}$.
- [ ] Esse é um estado com energia bem definida, dada por $E=\frac{10\pi^2\hbar^2}{mL^2}$.

# es
Una partícula de masa $m$ está confinada a una región unidimensional $0\le x\le L$. El sistema está en un estado descrito por la función de onda

$$\Psi(x,t)=A\sen\left(\frac{2\pi}Lx\right)\exp\left(-i\frac{2\pi^2\hbar}{mL^2}t\right)\allowbreak+B\sen\left(\frac{4\pi}Lx\right)\exp\left(-i\frac{8\pi^2\hbar}{mL^2}t\right)$$

donde A y B son constantes reales que cumplen la condición de normalización.

Indica la afirmación correcta sobre la situación descrita.

- [x] El valor esperado del momento lineal es nulo.
- [ ] Como se trata de una combinación de estados estacionarios, la densidad de probabilidad de la posición de la partícula no varía en el tiempo.
- [ ] La densidad de probabilidad de la posición de la partícula no es nula en ningún punto del intervalo $0\le x\le L$.
- [ ] El valor medio de la energía del sistema es $\langle E\rangle=\frac{5\pi^2\hbar^2}{mL^2}$.
- [ ] Es un estado con energía bien definida, dada por $E=\frac{10\pi^2\hbar^2}{mL^2}$.

# pistas
1. Compara cada seno con $\sen\frac{n\pi x}L$: ¿qué niveles de la caja aparecen? ¿Qué energía tiene cada uno?
2. Los dos estados tienen un nodo en el centro y son impares respecto de $x=\frac L2$. ¿Qué simetría tiene $\lvert\Psi\rvert^2$?
3. El momento lineal medio es $m\,\frac{\dd\langle x\rangle}{\dd t}$.

# errores

1. Eso vale para un solo estado estacionario. Al combinar dos con energías distintas, el término cruzado oscila en el tiempo.
2. Los dos senos se anulan en las paredes y también en $x=\frac L2$. Ahí la densidad es siempre cero.
3. Es el promedio de las dos energías, y solo vale si $A^2=B^2$. El enunciado no dice que los pesos sean iguales.
4. Suma las energías de los dos estados. Una medida da una u otra, $\frac{2\pi^2\hbar^2}{mL^2}$ u $\frac{8\pi^2\hbar^2}{mL^2}$, así que la energía no está bien definida.

# solución
**Qué estado es.** Los estados estacionarios de la caja son $\sen\frac{n\pi x}L$, con energías $E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}$. Aquí aparecen $n=2$ y $n=4$:

$$E_2=\frac{2\pi^2\hbar^2}{mL^2},\qquad E_4=\frac{8\pi^2\hbar^2}{mL^2}$$

Las fases del enunciado son justo $e^{-iE_2t/\hbar}$ y $e^{-iE_4t/\hbar}$. Se escribe $s_2=\sen\frac{2\pi x}L$ y $s_4=\sen\frac{4\pi x}L$.

**El momento lineal medio.** Los dos estados son impares respecto del centro de la caja. Con $x\to L-x$:

$$\sen\frac{2\pi(L-x)}L=-\sen\frac{2\pi x}L$$

$$\sen\frac{4\pi(L-x)}L=-\sen\frac{4\pi x}L$$

Toda la función $\Psi$ solo cambia de signo, así que $\lvert\Psi\rvert^2$ es simétrica respecto de $\frac L2$ en todo instante. La posición media está siempre en el centro, $\langle x\rangle=\frac L2$. Por el teorema de Ehrenfest:

$$\langle p\rangle=m\frac{\dd\langle x\rangle}{\dd t}=0$$

Esta es la afirmación correcta.

**La densidad de probabilidad.** Al multiplicar $\Psi$ por su conjugada, el término cruzado conserva la diferencia de las fases:

$$\lvert\Psi\rvert^2=A^2s_2^2+B^2s_4^2+2AB\,s_2s_4\cos\left(\frac{6\pi^2\hbar}{mL^2}t\right)$$

Varía en el tiempo. Cada estado estacionario por separado tiene densidad fija, pero una combinación de energías distintas no.

**La energía.** Una medida puede dar $E_2$ o $E_4$. La energía no está bien definida, y $\frac{10\pi^2\hbar^2}{mL^2}$ es la suma de las dos, que no es un resultado posible.

**La energía media.** La normalización pide $\frac L2(A^2+B^2)=1$. Las probabilidades son $\frac{LA^2}2$ y $\frac{LB^2}2$. El valor $\frac{5\pi^2\hbar^2}{mL^2}$ es el promedio de $E_2$ y $E_4$ con partes iguales. Solo sale si $A^2=B^2$, y el enunciado no lo dice.

**Los puntos con densidad nula.** En $x=0$, $x=\frac L2$ y $x=L$ los dos senos se anulan, así que $\lvert\Psi\rvert^2=0$ en esos puntos, en todo instante.

**Comprobación.** Con la integral directa: los términos de un mismo estado dan $\int_0^Ls_n\,s_n'\,\dd x=\frac12\big[s_n^2\big]_0^L=0$. Los términos cruzados contienen

$$\int_0^L\sen\frac{2\pi x}L\cos\frac{4\pi x}L\,\dd x\allowbreak=\frac12\int_0^L\left(\sen\frac{6\pi x}L-\sen\frac{2\pi x}L\right)\dd x=0$$

y otra igual con los papeles cambiados. Son integrales de senos sobre períodos completos.

**Error común.** Creer que en toda combinación de estados de la caja el momento lineal medio es nulo. Con $n=1$ y $n=2$, uno par y otro impar respecto del centro, $\langle x\rangle$ oscila y $\langle p\rangle$ también.
