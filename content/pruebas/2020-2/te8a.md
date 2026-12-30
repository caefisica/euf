---
title: Potencia media de una batería vieja
topics: [probabilidad]
paper: true
---
# pt
Uma bateria é composta por $N$ células individuais. Por ser uma bateria velha, nem todas as células estão em boas condições. Para cada célula, há uma probabilidade $p$ de que sua força eletromotriz (fem) tenha o valor $v$ e probabilidade $1-p$ de que tenha o valor 0, situação em que a célula está em curto. A fem da bateria é

$$V=\varepsilon_1+\dots+\varepsilon_N$$

onde $\varepsilon_i$ é a fem da i-ésima célula. Quando a bateria é conectada a um resistor de resistência $R$, a potência dissipada no resistor é $P=V^2/R$.

Supondo que as células sejam estatisticamente independentes, a potência média dissipada no resistor é:

- [x] $\left[Np+N(N-1)p^2\right]\dfrac{v^2}{R}$
- [ ] $0$
- [ ] $N(N-1)p^2\dfrac{v^2}{R}$
- [ ] $Np\dfrac{v^2}{R}\ee^{-v/R}$
- [ ] $Np^2\dfrac{v^2}{R}$

# es
Una batería está formada por $N$ celdas individuales. Como la batería es vieja, no todas las celdas están en buenas condiciones. Para cada celda hay una probabilidad $p$ de que su fuerza electromotriz (fem) tenga el valor $v$ y una probabilidad $1-p$ de que valga 0, caso en que la celda está en cortocircuito. La fem de la batería es

$$V=\varepsilon_1+\dots+\varepsilon_N$$

donde $\varepsilon_i$ es la fem de la i-ésima celda. Cuando la batería se conecta a un resistor de resistencia $R$, la potencia disipada en el resistor es $P=V^2/R$.

Si las celdas son estadísticamente independientes, la potencia media disipada en el resistor es:

# pistas
1. La potencia media pide $\mean{V^2}$, que no es lo mismo que $\mean V^2$.
2. Desarrolla el cuadrado de la suma. Separa los términos con la misma celda, $\varepsilon_i^2$, de los términos con celdas distintas, $\varepsilon_i\varepsilon_j$.
3. Para celdas distintas e independientes, el promedio del producto es el producto de los promedios. ¿Cuántos pares ordenados hay?

# errores

1. $V^2$ nunca es negativo, y su promedio solo es cero si ninguna celda funciona.
2. Olvida los términos de una celda consigo misma, $\mean{\varepsilon_i^2}=pv^2$. Con una sola celda daría cero.
3. El exponente $\frac vR$ es una corriente, y un exponente no puede tener unidades. Tampoco aparecen los productos entre celdas distintas.
4. Con una sola celda da $p^2\frac{v^2}R$ y debe dar $p\frac{v^2}R$. Además, faltan los productos entre celdas distintas.

# solución
**Una celda.** Vale $v$ con probabilidad $p$ y 0 con probabilidad $1-p$. Sus promedios son

$$\mean{\varepsilon_i}=p\,v+(1-p)\cdot0=pv$$

$$\mean{\varepsilon_i^2}=p\,v^2+(1-p)\cdot0=pv^2$$

**El cuadrado de la suma.** La potencia necesita $\mean{V^2}$:

$$V^2=\left(\sum_i\varepsilon_i\right)^2=\sum_i\varepsilon_i^2+\sum_{i\ne j}\varepsilon_i\varepsilon_j$$

La primera suma tiene $N$ términos. La segunda tiene $N(N-1)$: para cada celda $i$ hay $N-1$ celdas $j$ distintas.

**Los pares.** Las celdas son independientes, y el promedio de un producto es el producto de los promedios:

$$\mean{\varepsilon_i\varepsilon_j}=\mean{\varepsilon_i}\mean{\varepsilon_j}=p^2v^2\qquad(i\ne j)$$

**La potencia media.** Se juntan los dos tipos de términos:

$$\mean{V^2}=Np\,v^2+N(N-1)p^2v^2$$

$$\mean P=\frac{\mean{V^2}}R=\left[Np+N(N-1)p^2\right]\frac{v^2}R$$

**Comprobación.** Si $p=1$, todas las celdas funcionan y queda $\dfrac{N^2v^2}R$, la potencia con $V=Nv$. Si $N=1$, queda $\dfrac{pv^2}R$: la potencia $v^2/R$ con probabilidad $p$.

**Error común.** Usar $\mean V^2/R$, que da $\dfrac{N^2p^2v^2}R$. El promedio del cuadrado no es el cuadrado del promedio. La diferencia es la varianza, $Np(1-p)v^2$.
