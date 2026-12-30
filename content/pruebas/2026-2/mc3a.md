---
title: Fuerza de un haz de partículas sobre una placa y sobre un cono
topics: [muchas-particulas, newton]
paper: true
---
# pt
**Situação 1:** Um feixe contínuo de partículas não interagentes de massa $m$, viajando com velocidade constante de módulo $v$, incide perpendicularmente sobre uma placa circular plana de raio $R$ (vide a figura). Uma força externa de módulo $F$ é aplicada para manter a placa em repouso sob a ação do feixe.

**Situação 2:** Um cone reto de semiângulo $\alpha$ (vide a figura) é fixado à placa de modo que sua base circular se encaixe perfeitamente sobre ela, com o vértice apontado na direção oposta ao fluxo de partículas. Para manter o conjunto em repouso sob o mesmo feixe, a força externa necessária passa a ser $F'$.

![À esquerda, situação 1: partículas vindas da direita atingem de frente uma placa circular de raio R. À direita, situação 2: as mesmas partículas atingem um cone com a base de raio R na placa e o vértice para a direita. O ângulo alfa está marcado entre o eixo e a superfície do cone, entre a direção de incidência e a superfície, e entre a superfície e a direção de saída.](mc3a-cono.svg)

Supondo que todas as colisões entre as partículas e as superfícies são elásticas, determine a razão $F/F'$.

- [x] $\dfrac{F}{F'}=\dfrac{1}{\sen^2\alpha}$.
- [ ] $\dfrac{F}{F'}=\sen\alpha$.
- [ ] $\dfrac{F}{F'}=\sen^2\alpha$.
- [ ] $\dfrac{F}{F'}=\dfrac{1}{\sen\alpha}$.
- [ ] $\dfrac{F}{F'}=\dfrac{1}{\sqrt{\sen\alpha}}$.

# es
**Situación 1:** Un haz continuo de partículas de masa $m$ que no interactúan entre sí, con velocidad constante de módulo $v$, incide perpendicularmente sobre una placa circular plana de radio $R$ (ver la figura). Se aplica una fuerza externa de módulo $F$ para mantener la placa en reposo bajo la acción del haz.

**Situación 2:** Un cono recto de semiángulo $\alpha$ (ver la figura) se fija a la placa de modo que su base circular encaje perfectamente sobre ella, con el vértice apuntando en contra del flujo de partículas. Para mantener el conjunto en reposo bajo el mismo haz, la fuerza externa necesaria pasa a ser $F'$.

![A la izquierda, situación 1: partículas que vienen de la derecha chocan de frente con una placa circular de radio R. A la derecha, situación 2: las mismas partículas chocan con un cono con la base de radio R en la placa y el vértice hacia la derecha. El ángulo alfa está marcado entre el eje y la superficie del cono, entre la dirección de incidencia y la superficie, y entre la superficie y la dirección de salida.](mc3a-cono.svg)

Si todos los choques entre las partículas y las superficies son elásticos, determina la razón $F/F'$.

# pistas
1. La fuerza es el momento lineal que el haz entrega por segundo: partículas por segundo por cambio de momento de cada una.
2. ¿Cuántas partículas por segundo llegan al cono, comparadas con las que llegan a la placa? Mira el área que ve el haz.
3. En un choque elástico con una pared fija, el ángulo con la superficie es el mismo al entrar y al salir. ¿Cuánto gira entonces la velocidad?

# errores
1. Invierte la razón y además usa un solo factor $\sen\alpha$. El cono desvía menos las partículas, así que $F'<F$ y la razón tiene que ser mayor que 1.
2. Es $F'/F$, la razón invertida. Las partículas rebotan de lleno en la placa y solo se desvían en el cono, de modo que $F>F'$.
3. Proyecta una sola vez. Un $\sen\alpha$ sale de la componente normal de la velocidad y otro de proyectar la fuerza normal sobre el eje.
4. Ningún paso lleva a una raíz. El cambio de momento a lo largo del eje es $mv(1-\cos2\alpha)$, que da $\sen^2\alpha$.

# solución
Por la segunda ley de Newton, la fuerza sobre el blanco es el momento lineal que el haz le entrega por unidad de tiempo. Para mantenerlo en reposo, la fuerza externa tiene ese mismo módulo.

**Partículas por segundo.** Sea $n$ el número de partículas por unidad de volumen del haz. En un tiempo $\dd t$ llegan las que están en un cilindro de base $\pi R^2$ y largo $v\,\dd t$. El cono tapa la misma área $\pi R^2$ vista desde el haz, así que la tasa es igual en las dos situaciones:

$$N=n\,\pi R^2\,v$$

**Placa.** El choque es elástico y de frente: la velocidad pasa de $v$ a $-v$ a lo largo del eje. Cada partícula entrega

$$\Delta p=mv-(-mv)=2mv$$

La fuerza es

$$F=N\,2mv$$

**Cono.** La partícula llega paralela al eje, y su dirección forma un ángulo $\alpha$ con la superficie. Al rebotar sale con ese mismo ángulo respecto a la superficie. La velocidad gira entonces $2\alpha$, y su componente a lo largo del eje pasa de $v$ a $v\cos2\alpha$. Entrega

$$\Delta p'=mv-mv\cos2\alpha=mv(1-\cos2\alpha)$$

Con la identidad $1-\cos2\alpha=2\sen^2\alpha$:

$$\Delta p'=2mv\sen^2\alpha$$

Las componentes perpendiculares al eje se cancelan entre lados opuestos del cono. La fuerza total va a lo largo del eje:

$$F'=N\,2mv\sen^2\alpha$$

**Razón.** El factor $N\,2mv$ se cancela:

$$\frac F{F'}=\frac{1}{\sen^2\alpha}$$

**Comprobación.** Con $\alpha=90^\circ$ el cono se aplana y es la placa: la razón vale 1. Con $\alpha\to0$ el cono es una aguja que casi no desvía las partículas, $F'\to0$ y la razón crece sin límite.
