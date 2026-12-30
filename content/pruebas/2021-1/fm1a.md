---
title: Momento magnético orbital en el segundo estado excitado
topics: [atomos]
paper: false
---
# pt
Considere o modelo de Bohr para o átomo de Hidrogênio. Devido ao movimento circular de um elétron de carga $q$ ao redor do núcleo, o elétron possui um momento magnético $I\cdot A$ associado à corrente elétrica $I$ e à área da espira $A$ formada pelo seu movimento.

Se este elétron estiver no segundo estado excitado de um átomo de hidrogênio, seu momento magnético é:

- [x] $\dfrac{3q\hbar}{2m}$
- [ ] $\dfrac{3q\hbar}{m}$
- [ ] $\dfrac{q\hbar}{2m}$
- [ ] $\dfrac{2q\hbar}{m}$
- [ ] $\dfrac{9q\hbar}{2m}$

# es
Considera el modelo de Bohr para el átomo de hidrógeno. Debido al movimiento circular de un electrón de carga $q$ alrededor del núcleo, el electrón tiene un momento magnético $I\cdot A$ asociado a la corriente eléctrica $I$ y al área $A$ de la espira que forma su movimiento.

Si este electrón está en el segundo estado excitado de un átomo de hidrógeno, su momento magnético es:

# pistas
1. La corriente es la carga que pasa por segundo: $q$ dividida entre el período de la órbita.
2. Escribe $I\cdot A$ en función del momento angular $L=mvr$. El radio y la velocidad desaparecen.
3. Bohr cuantiza $L=n\hbar$. Cuida qué $n$ corresponde al segundo estado excitado: el fundamental es $n=1$.

# errores

1. Es el doble. El momento magnético es $\frac q{2m}L$, y olvida el $2$ del denominador.
2. Es el valor del estado fundamental, con $n=1$. El segundo estado excitado tiene $n=3$.
3. Corresponde a $n=4$, el tercer estado excitado. El segundo tiene $n=3$.
4. Usa $n^2$ en lugar de $n$. El momento magnético es proporcional a $L=n\hbar$.

# solución
**La corriente.** El electrón da vueltas en una órbita de radio $r$ con velocidad $v$. Tarda $\tau=\frac{2\pi r}v$ en cada vuelta, y en ese tiempo pasa una vez la carga $q$ por cada punto de la órbita:

$$I=\frac q\tau=\frac{qv}{2\pi r}$$

**El momento magnético.** El área de la espira es $A=\pi r^2$:

$$\mu=IA=\frac{qv}{2\pi r}\,\pi r^2=\frac{qvr}2$$

**En función del momento angular.** En una órbita circular $L=mvr$, así que $vr=\frac Lm$:

$$\mu=\frac q{2m}L$$

**La cuantización.** El modelo de Bohr pide $L=n\hbar$, con $n=1,2,3,\ldots$ El estado fundamental es $n=1$. El primer estado excitado es $n=2$, y el segundo es $n=3$:

$$\mu=\frac{3q\hbar}{2m}$$

**Comprobación.** Con $n=1$ sale $\frac{q\hbar}{2m}$, el magnetón de Bohr, que es la unidad natural del momento magnético de un electrón. El resultado es tres veces ese valor.

**Error común.** Tomar $n=2$ para el segundo estado excitado, porque dice «segundo». Daría $\frac{q\hbar}m$. Los estados excitados se cuentan después del fundamental.
