---
title: El campo magnético dentro de un capacitor que se descarga
topics: [maxwell]
paper: false
---
# pt
Um capacitor de placas paralelas sofre um processo de descarga quando suas placas condutoras são acopladas por um fio. O campo elétrico na região entre as placas é dado por

$$\mathbf E=-\frac{\sigma(t)}{\epsilon_0}\hat z,$$

sendo $\sigma(t)$ a densidade superficial de carga no instante $t$. Durante a descarga, o campo magnético $\mathbf B$ na região entre as placas:

- [x] é proporcional a $d\sigma/dt$ e aponta na direção do vetor unitário $\hat\varphi$.
- [ ] é proporcional a $\sigma(t)$ e aponta na direção do vetor unitário $\hat\varphi$.
- [ ] é proporcional a $\sigma(t)$ e aponta na direção do vetor unitário $\hat\rho$.
- [ ] é igual a 0, uma vez que o campo $\mathbf E$ entre as placas não pode variar.
- [ ] é igual a 0, uma vez que o campo $\mathbf B$ entre as placas é inicialmente nulo e não pode variar.

# es
Un capacitor de placas paralelas se descarga cuando sus placas conductoras se conectan con un hilo. El campo eléctrico en la región entre las placas está dado por

$$\mathbf E=-\frac{\sigma(t)}{\epsilon_0}\hat z,$$

donde $\sigma(t)$ es la densidad superficial de carga en el instante $t$. Durante la descarga, el campo magnético $\mathbf B$ en la región entre las placas:

- [x] es proporcional a $d\sigma/dt$ y apunta en la dirección del vector unitario $\hat\varphi$.
- [ ] es proporcional a $\sigma(t)$ y apunta en la dirección del vector unitario $\hat\varphi$.
- [ ] es proporcional a $\sigma(t)$ y apunta en la dirección del vector unitario $\hat\rho$.
- [ ] es igual a 0, ya que el campo $\mathbf E$ entre las placas no puede variar.
- [ ] es igual a 0, ya que el campo $\mathbf B$ entre las placas es inicialmente nulo y no puede variar.

# pistas
1. Entre las placas no hay corriente de conducción. ¿Qué otra cosa puede crear un campo magnético?
2. Usa la ley de Ampère con el término de Maxwell: $\nabla\times\mathbf B=\mu_0\epsilon_0\dfrac{\partial\mathbf E}{\partial t}$.
3. $\partial\mathbf E/\partial t$ va a lo largo de $\hat z$, como la corriente de un cable recto. ¿Qué forma tienen las líneas de $\mathbf B$ alrededor de un cable?

# errores

1. La dirección es correcta, pero lo que crea $\mathbf B$ es el cambio de $\mathbf E$. Con $\sigma$ constante no habría campo magnético.
2. Lo que crea $\mathbf B$ es el cambio de $\sigma$, no su valor. Además, las líneas de $\mathbf B$ rodean la corriente de desplazamiento: van en $\hat\varphi$, no en $\hat\rho$.
3. $\mathbf E$ sí varía: es proporcional a $\sigma(t)$, que baja durante la descarga.
4. Que $\mathbf B$ sea cero al principio no impide que cambie. Mientras $\mathbf E$ varía, la corriente de desplazamiento crea un campo magnético.

# solución
Entre las placas no hay cargas en movimiento, pero $\mathbf E$ cambia con el tiempo. La ley de Ampère-Maxwell queda

$$\oint\mathbf B\cdot\dd\boldsymbol\ell=\mu_0\epsilon_0\frac{\dd}{\dd t}\int\mathbf E\cdot\dd\mathbf A$$

**La dirección.** El campo eléctrico va a lo largo de $\hat z$, y su cambio hace el papel de una corriente en esa dirección. Con simetría alrededor del eje, $\mathbf B$ forma círculos, en la dirección $\hat\varphi$, como alrededor de un cable.

**El módulo.** Tomamos un círculo de radio $\rho$ centrado en el eje. A la izquierda, $B$ es constante sobre el círculo y la circulación es $B\cdot2\pi\rho$. A la derecha, $\mathbf E$ es uniforme y el flujo es $E_z\,\pi\rho^2$, con $E_z=-\sigma/\epsilon_0$:

$$B\cdot2\pi\rho=\mu_0\epsilon_0\cdot\pi\rho^2\left(-\frac{1}{\epsilon_0}\frac{\dd\sigma}{\dd t}\right)$$

Se cancela $\epsilon_0$. Dividimos entre $2\pi\rho$:

$$\mathbf B=-\frac{\mu_0\rho}{2}\,\frac{\dd\sigma}{\dd t}\,\hat\varphi$$

Es proporcional a $\dd\sigma/\dd t$ y va en la dirección $\hat\varphi$.

**Comprobación.** Cuando la descarga termina, $\sigma$ deja de cambiar y $\mathbf B=0$. Un capacitor con carga fija no tiene campo magnético.

**Error común.** Decir que $\mathbf B=0$ porque no pasa corriente entre las placas. Falta la corriente de desplazamiento, $\epsilon_0\,\partial\mathbf E/\partial t$.
