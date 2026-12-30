---
title: Velocidad terminal en rieles inclinados
topics: [induccion]
paper: true
---
# pt
Uma barra metálica de massa $m$, comprimento $d$ e resistência elétrica desprezível desliza sem atrito por trilhos fixos de fios paralelos e perfeitamente condutores como ilustra a figura abaixo.

![Dois trilhos paralelos descem com inclinação θ e estão ligados em cima por um resistor R. Uma barra de massa m e comprimento d, apoiada nos trilhos, desce com velocidade v. B e g apontam verticalmente para baixo.](em7a-rieles.svg)

O plano dos trilhos faz um ângulo $\theta$ com a horizontal e está numa região onde há um campo magnético constante de magnitude $B$ paralelo ao campo gravitacional de magnitude $g$. Os fios do trilho são conectados por um fio condutor de resistência $R$. A velocidade terminal $v$ com que a barra desliza ao longo do plano do trilho é

- [x] $mgR\sen(\theta)/(B^2d^2\cos^2(\theta))$
- [ ] $mgR/(B^2d^2\cos(\theta))$
- [ ] $mgR\sen(\theta)/(Bd\cos^2(\theta))$
- [ ] $mgR/(Bd\cos(\theta))$
- [ ] $mgR\sen(\theta)/(B^2d^2\cos(\theta))$

# es
Una barra metálica de masa $m$, longitud $d$ y resistencia eléctrica despreciable se desliza sin fricción por rieles fijos, hechos de alambres paralelos y perfectamente conductores, como muestra la figura.

![Dos rieles paralelos bajan con inclinación θ y están unidos arriba por un resistor R. Una barra de masa m y longitud d, apoyada en los rieles, baja con velocidad v. B y g apuntan verticalmente hacia abajo.](em7a-rieles.svg)

El plano de los rieles forma un ángulo $\theta$ con la horizontal y está en una región con un campo magnético constante de magnitud $B$, paralelo al campo gravitatorio de magnitud $g$. Los rieles están conectados por un alambre conductor de resistencia $R$. La velocidad terminal $v$ con que la barra se desliza a lo largo del plano de los rieles es

# pistas
1. A la velocidad terminal, las fuerzas a lo largo de la pendiente se equilibran: el peso proyectado y la fuerza magnética proyectada.
2. En la fem solo cuenta la componente de $\mathbf B$ perpendicular al plano de los rieles.
3. Con $\mathbf B$ vertical y la barra horizontal, la fuerza magnética es horizontal. Hay que proyectarla sobre la pendiente.

# errores

1. Con $\theta=0$ daría una velocidad distinta de cero. En horizontal nada empuja la barra: falta el $\sen\theta$ de la componente del peso.
2. No tiene unidades de velocidad. Hay un $Bd$ en la fem y otro en la fuerza, así que el denominador lleva $B^2d^2$.
3. No tiene unidades de velocidad, porque falta un $Bd$ en el denominador. Además, falta el $\sen\theta$ de la componente del peso.
4. Olvida una proyección. Hay un $\cos\theta$ en la fem y otro en la componente de la fuerza a lo largo de los rieles.

# solución
**La fem.** La barra se mueve y el área del circuito cambia. En el flujo solo cuenta la componente de $\mathbf B$ perpendicular al plano de los rieles. El campo es vertical y la normal al plano forma un ángulo $\theta$ con la vertical, así que esa componente es $B\cos\theta$. En un tiempo $\dd t$ la barra barre un área $d\,v\,\dd t$. La ley de Faraday da

$$\mathcal E=\left\lvert\frac{\dd\Phi}{\dd t}\right\rvert=Bdv\cos\theta$$

**La corriente.** La única resistencia es $R$:

$$I=\frac{\mathcal E}R=\frac{Bdv\cos\theta}R$$

**La fuerza magnética.** La barra es horizontal y $\mathbf B$ es vertical: son perpendiculares, y $F=IdB$. La fuerza es perpendicular a los dos, es decir, horizontal. Por la ley de Lenz se opone al movimiento. La pendiente forma un ángulo $\theta$ con la horizontal, y la componente de la fuerza a lo largo de ella es

$$F_\parallel=IdB\cos\theta=\frac{B^2d^2v\cos^2\theta}R$$

Un $\cos\theta$ viene de la fem y el otro de proyectar la fuerza.

**La velocidad terminal.** A lo largo de la pendiente actúan el peso proyectado, $mg\sen\theta$, hacia abajo, y $F_\parallel$, hacia arriba. No hay fricción. $F_\parallel$ crece con $v$ hasta que iguala al peso proyectado. Desde ahí la velocidad ya no cambia:

$$mg\sen\theta=\frac{B^2d^2v\cos^2\theta}R$$

$$v=\frac{mgR\sen\theta}{B^2d^2\cos^2\theta}$$

**Comprobación.** Con $\theta=0$ nada empuja la barra y $v=0$. Con $\theta\to90^\circ$ el campo queda paralelo al plano de los rieles, no hay fem ni freno, y $v\to\infty$. Las opciones sin $\sen\theta$ fallan en el primer caso.

**Error común.** Olvidar una de las dos proyecciones. Queda un solo $\cos\theta$, que aparece en otras opciones. Las opciones con $Bd$ en lugar de $B^2d^2$ no tienen unidades de velocidad.
