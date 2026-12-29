---
title: El campo magnético entre placas de área A durante la descarga
topics: [maxwell]
paper: false
---
# pt
Um capacitor de placas paralelas de área $A$ sofre um processo de descarga quando suas placas condutoras são acopladas por um fio. O campo elétrico na região entre as placas é dado por

$$\mathbf E=-\frac{Q(t)}{A\epsilon_0}\hat z,$$

sendo $Q(t)$ a carga sobre as placas no instante $t$. Durante a descarga, o campo magnético $\mathbf B$ na região entre as placas:

- [x] é proporcional a $dQ/dt$ e aponta na direção do vetor unitário $\hat\varphi$.
- [ ] é proporcional a $Q(t)$ e aponta na direção do vetor unitário $\hat\varphi$.
- [ ] é proporcional a $Q(t)$ e aponta na direção do vetor unitário $\hat\rho$.
- [ ] é igual a 0, uma vez que o campo $\mathbf E$ entre as placas não pode variar.
- [ ] é igual a 0, uma vez que o campo $\mathbf B$ entre as placas é inicialmente nulo e não pode variar.

# es
Un capacitor de placas paralelas de área $A$ se descarga cuando sus placas conductoras se conectan con un hilo. El campo eléctrico en la región entre las placas está dado por

$$\mathbf E=-\frac{Q(t)}{A\epsilon_0}\hat z,$$

donde $Q(t)$ es la carga sobre las placas en el instante $t$. Durante la descarga, el campo magnético $\mathbf B$ en la región entre las placas:

- [x] es proporcional a $dQ/dt$ y apunta en la dirección del vector unitario $\hat\varphi$.
- [ ] es proporcional a $Q(t)$ y apunta en la dirección del vector unitario $\hat\varphi$.
- [ ] es proporcional a $Q(t)$ y apunta en la dirección del vector unitario $\hat\rho$.
- [ ] es igual a 0, ya que el campo $\mathbf E$ entre las placas no puede variar.
- [ ] es igual a 0, ya que el campo $\mathbf B$ entre las placas es inicialmente nulo y no puede variar.

# pistas
1. Entre las placas no hay corriente de conducción. ¿Qué otra cosa puede crear un campo magnético?
2. Usa la ley de Ampère con el término de Maxwell: $\nabla\times\mathbf B=\mu_0\epsilon_0\dfrac{\partial\mathbf E}{\partial t}$.
3. $\partial\mathbf E/\partial t$ va a lo largo de $\hat z$, como la corriente de un cable recto. ¿Qué forma tienen las líneas de $\mathbf B$ alrededor de un cable?

# errores

1. La dirección es correcta, pero lo que crea $\mathbf B$ es el cambio de $\mathbf E$. Con $Q$ constante no habría campo magnético.
2. Lo que crea $\mathbf B$ es el cambio de $Q$, no su valor. Además, las líneas de $\mathbf B$ rodean la corriente de desplazamiento: van en $\hat\varphi$, no en $\hat\rho$.
3. $\mathbf E$ sí varía: es proporcional a $Q(t)$, que baja durante la descarga.
4. Que $\mathbf B$ sea cero al principio no impide que cambie. Mientras $\mathbf E$ varía, la corriente de desplazamiento crea un campo magnético.

# solución
Entre las placas no hay cargas en movimiento, pero $\mathbf E$ cambia con el tiempo. Ese cambio equivale a una densidad de corriente, la **corriente de desplazamiento**:

$$\mathbf J_d=\epsilon_0\frac{\partial\mathbf E}{\partial t}=-\frac1A\frac{\dd Q}{\dd t}\,\hat z$$

**La dirección.** $\mathbf J_d$ va a lo largo de $\hat z$, como la corriente de un cable grueso. Con simetría alrededor del eje, $\mathbf B$ forma círculos, en la dirección $\hat\varphi$.

**El módulo.** Tomamos un círculo de radio $\rho$ centrado en el eje. $B$ es constante sobre él, y la corriente de desplazamiento que lo atraviesa es $J_d$ por el área $\pi\rho^2$. La ley de Ampère-Maxwell da

$$B\cdot2\pi\rho=\mu_0J_d\,\pi\rho^2\quad\Rightarrow\quad B=\frac{\mu_0\rho}{2}\,J_d$$

Reemplazamos $J_d=-\frac1A\frac{\dd Q}{\dd t}$:

$$\mathbf B=-\frac{\mu_0\rho}{2A}\,\frac{\dd Q}{\dd t}\,\hat\varphi$$

Es proporcional a $\dd Q/\dd t$ y va en la dirección $\hat\varphi$.

**Comprobación.** La corriente de desplazamiento total es $J_dA$, de módulo $\left\lvert\dd Q/\dd t\right\rvert$. Es la misma corriente que pasa por el hilo.

**Error común.** Decir que $\mathbf B$ es proporcional a $Q(t)$. Una carga quieta crea campo eléctrico, no magnético. Lo que importa es el ritmo al que cambia.
