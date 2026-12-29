---
title: Radios de Bohr del hidrógeno y del helio ionizado
topics: [atomos]
paper: false
---
# pt
De acordo com o modelo de Bohr, qual é a razão entre os raios da primeira órbita do elétron em um átomo de hidrogênio, $r_{\mathrm H}$, e em um íon de hélio simplesmente ionizado, $r_{\mathrm{He^+}}$, ou seja, $r_{\mathrm H}/r_{\mathrm{He^+}}$? (Observação: o número atômico do hélio é 2.)

- [x] 2
- [ ] 1
- [ ] 4
- [ ] 1/4
- [ ] 3

# es
Según el modelo de Bohr, ¿cuál es la razón entre los radios de la primera órbita del electrón en un átomo de hidrógeno, $r_{\mathrm H}$, y en un ion de helio ionizado una vez, $r_{\mathrm{He^+}}$, es decir, $r_{\mathrm H}/r_{\mathrm{He^+}}$? (Observación: el número atómico del helio es 2.)

# pistas
1. El ion $\mathrm{He^+}$ tiene un solo electrón, como el hidrógeno. Solo cambia la carga del núcleo.
2. En el modelo de Bohr, el momento angular está cuantizado, $mvr=n\hbar$, y la atracción del núcleo hace de fuerza centrípeta.
3. ¿Cómo depende el radio de la carga nuclear $Ze$ cuando $n$ está fijo?

# errores

1. Olvida la carga del núcleo. El helio tiene $Z=2$, atrae más al electrón y su órbita es más pequeña.
2. Es la razón de las energías, que van con $Z^2$. El radio va con $1/Z$.
3. Usa $Z^2$ y además invierte la razón. Un valor menor que 1 diría que la órbita del hidrógeno es la más pequeña.
4. Con $r_1=a_0/Z$ y cargas 1 y 2, la razón solo puede ser 2. Un 3 correspondería al litio, con $Z=3$.

# solución
En el modelo de Bohr, el electrón gira en una órbita circular alrededor de un núcleo de carga $Ze$, y su momento angular solo puede ser un múltiplo de $\hbar$.

**Las dos condiciones.** La atracción de Coulomb es la fuerza centrípeta, y el momento angular está cuantizado:

$$\frac{Ze^2}{4\pi\epsilon_0r^2}=\frac{mv^2}{r},\qquad mvr=n\hbar$$

**El radio.** De la segunda, $v=n\hbar/(mr)$. La reemplazamos en la primera:

$$\frac{Ze^2}{4\pi\epsilon_0r^2}=\frac mr\cdot\frac{n^2\hbar^2}{m^2r^2}=\frac{n^2\hbar^2}{mr^3}$$

Multiplicamos por $r^3$ y despejamos $r$:

$$r_n=\frac{4\pi\epsilon_0\hbar^2}{me^2}\,\frac{n^2}{Z}=a_0\,\frac{n^2}{Z}$$

Aquí $a_0$ es el radio de Bohr, que no depende del núcleo.

**La razón.** En la primera órbita, $n=1$. El hidrógeno tiene $Z=1$ y el helio $Z=2$:

$$\frac{r_{\mathrm H}}{r_{\mathrm{He^+}}}=\frac{a_0}{a_0/2}=2$$

**Comprobación.** El núcleo de helio atrae al electrón con el doble de fuerza a la misma distancia, así que la órbita del hidrógeno debe ser la más grande y la razón mayor que 1.

**Error común.** La razón 4 es la de las energías, que van con $Z^2$. El radio va con $1/Z$.
