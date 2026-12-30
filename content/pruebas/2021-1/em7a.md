---
title: Barra que baja por rieles en un campo vertical
topics: [induccion]
paper: true
---
# pt
Uma barra metálica de massa $m$, comprimento $d$ e resistência elétrica desprezível desliza com velocidade $v$ por trilhos fixos de fios paralelos e perfeitamente condutores como ilustra a figura abaixo.

![Dois trilhos paralelos descem com inclinação θ e estão ligados em cima por um resistor R. Uma barra de massa m e comprimento d, apoiada nos trilhos, desce com velocidade v. B e g apontam verticalmente para baixo.](em7a-rieles.svg)

O plano dos trilhos faz um ângulo $\theta$ com a horizontal e está numa região onde há um campo magnético constante de magnitude $B$ paralelo ao campo gravitacional de magnitude $g$. Os fios do trilho são conectados por um fio condutor de resistência $R$. O módulo da componente da força magnética sobre a barra ao longo do plano do trilho é

- [x] $B^2d^2v\cos^2(\theta)/R$
- [ ] $B^2d^2v\sen(\theta)\cos(\theta)/R$
- [ ] $Bdv\cos^2(\theta)/R$
- [ ] $Bdv\cos(\theta)\sen(\theta)/R$
- [ ] $B^2d^2v\cos(\theta)/R$

# es
Una barra metálica de masa $m$, longitud $d$ y resistencia eléctrica despreciable se desliza con velocidad $v$ por rieles fijos, hechos de alambres paralelos y perfectamente conductores, como muestra la figura.

![Dos rieles paralelos bajan con inclinación θ y están unidos arriba por un resistor R. Una barra de masa m y longitud d, apoyada en los rieles, baja con velocidad v. B y g apuntan verticalmente hacia abajo.](em7a-rieles.svg)

El plano de los rieles forma un ángulo $\theta$ con la horizontal y está en una región con un campo magnético constante de magnitud $B$, paralelo al campo gravitatorio de magnitud $g$. Los rieles están conectados por un alambre conductor de resistencia $R$. El módulo de la componente de la fuerza magnética sobre la barra a lo largo del plano de los rieles es

# pistas
1. Halla primero la fem inducida. Solo cuenta la componente de $\mathbf B$ perpendicular al plano de los rieles.
2. La fuerza sobre la barra es $\mathbf F=I\,\mathbf d\times\mathbf B$. Con $\mathbf B$ vertical y la barra horizontal, ¿en qué dirección apunta?
3. Proyecta esa fuerza sobre la pendiente. Aparece un segundo factor que depende de $\theta$.

# errores

1. Una de las proyecciones usa el seno. Con $\theta=0$ daría cero, y es justo cuando el campo es perpendicular a los rieles y más frena.
2. Tiene unidades de corriente, no de fuerza. Falta multiplicar por $Bd$, de $F=IdB$.
3. Tiene unidades de corriente, no de fuerza. Además, las dos proyecciones van con el coseno.
4. Olvida una proyección. Hay un $\cos\theta$ en la fem y otro en la componente de la fuerza a lo largo de los rieles.

# solución
**La fem.** La barra se mueve y el área del circuito cambia. En el flujo solo cuenta la componente de $\mathbf B$ perpendicular al plano de los rieles. El campo es vertical y la normal al plano forma un ángulo $\theta$ con la vertical, así que esa componente es $B\cos\theta$. En un tiempo $\dd t$ la barra barre un área $d\,v\,\dd t$. La ley de Faraday da

$$\mathcal E=\left\lvert\frac{\dd\Phi}{\dd t}\right\rvert=Bdv\cos\theta$$

**La corriente.** La única resistencia es $R$:

$$I=\frac{\mathcal E}R=\frac{Bdv\cos\theta}R$$

**La fuerza magnética.** La barra es horizontal y $\mathbf B$ es vertical: son perpendiculares, y $F=IdB$. La fuerza es perpendicular a los dos, es decir, horizontal. Por la ley de Lenz se opone al movimiento. La pendiente forma un ángulo $\theta$ con la horizontal, y la componente de la fuerza a lo largo de ella es

$$F_\parallel=IdB\cos\theta=\frac{B^2d^2v\cos^2\theta}R$$

Un $\cos\theta$ viene de la fem y el otro de proyectar la fuerza.

Ese es el módulo que pide el enunciado.

**Comprobación.** La potencia que quita la fuerza magnética debe ser la que disipa el resistor. $F_\parallel v=\frac{B^2d^2v^2\cos^2\theta}R$, y $RI^2=R\,\frac{B^2d^2v^2\cos^2\theta}{R^2}$. Son iguales.

**Error común.** Olvidar una de las dos proyecciones. Queda un solo $\cos\theta$, que aparece en otras opciones. Las opciones con $Bdv$ en lugar de $B^2d^2v$ tienen unidades de corriente, no de fuerza.
