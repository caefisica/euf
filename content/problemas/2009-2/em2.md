---
title: Esfera conductora cubierta por un dieléctrico
topics: [materiales, electrostatica]
---

# pt

Um condutor esférico maciço, de raio $a$ e carregado com carga $Q>0$, está envolto por um material dielétrico esférico, de constante dielétrica $\epsilon_r=\epsilon/\epsilon_0$ e raio externo $b$, conforme mostra a figura abaixo.

![Esfera condutora de raio a e carga Q dentro de uma camada dielétrica de raio externo b](em2-esferas.svg)

(a) Determine o campo elétrico em todo o espaço e esboce um gráfico de seu módulo $E(r)$.

(b) Determine o potencial no centro das esferas, tomando-se como zero o potencial no infinito.

(c) Encontre as distribuições das cargas livre e ligada (de polarização) nas esferas condutora e dielétrica. Faça uma figura mostrando onde as densidades de cargas se localizam, indicando se são positivas ou negativas.

(d) Calcule a energia eletrostática do sistema.

# es

Un conductor esférico macizo, de radio $a$ y con carga $Q>0$, está rodeado por un material dieléctrico esférico, de constante dieléctrica $\epsilon_r=\epsilon/\epsilon_0$ y radio externo $b$, como muestra la figura.

![Esfera conductora de radio a y carga Q dentro de una capa dieléctrica de radio externo b](em2-esferas.svg)

(a) Determina el campo eléctrico en todo el espacio y esboza una gráfica de su módulo $E(r)$.

(b) Determina el potencial en el centro de las esferas, con potencial cero en el infinito.

(c) Halla las distribuciones de carga libre y ligada (de polarización) en las esferas conductora y dieléctrica. Haz una figura que muestre dónde están las densidades de carga e indica si son positivas o negativas.

(d) Calcula la energía electrostática del sistema.

# pistas

(a) La ley de Gauss para $\vec D$ solo ve la carga libre. Después, $\vec E=\vec D/\epsilon$.

(b) Integra $E$ desde el infinito hasta el centro, región por región.

(c) $\vec P=(\epsilon-\epsilon_0)\vec E$ y $\sigma_P=\vec P\cdot\hat n$, con $\hat n$ hacia fuera del dieléctrico.

(d) Toda la carga libre está al mismo potencial: $U=\frac12QV$.

# resultados

(a) El campo es radial, hacia fuera:

- $E=0$ para $r<a$
- $E=\dfrac Q{4\pi\epsilon_0\epsilon_rr^2}$ para $a<r<b$
- $E=\dfrac Q{4\pi\epsilon_0r^2}$ para $r>b$

Tu gráfica debe mostrar caídas como $1/r^2$, un salto desde cero en $a$ y otro salto hacia arriba en $b$, por un factor $\epsilon_r$.

(b) $V(0)=\dfrac Q{4\pi\epsilon_0}\bigg[\dfrac1b+\dfrac1{\epsilon_r}\bigg(\dfrac1a-\dfrac1b\bigg)\bigg]$

(c) Todas las cargas están en superficies:

- libre, en $r=a$: $\sigma=\dfrac Q{4\pi a^2}$
- ligada, en $r=a$: $\sigma_P=-\dfrac{\epsilon_r-1}{\epsilon_r}\dfrac Q{4\pi a^2}$
- ligada, en $r=b$: $\sigma_P=+\dfrac{\epsilon_r-1}{\epsilon_r}\dfrac Q{4\pi b^2}$

(d) $U=\dfrac{Q^2}{8\pi\epsilon_0}\bigg[\dfrac1b+\dfrac1{\epsilon_r}\bigg(\dfrac1a-\dfrac1b\bigg)\bigg]$

# solución

(a) **Dentro del conductor.** En equilibrio, $E=0$ y la carga $Q$ está en la superficie $r=a$.

**Ley de Gauss para $\vec D$.** En una esfera de radio $r>a$:

$$D\cdot4\pi r^2=Q\;\Rightarrow\;D=\frac Q{4\pi r^2}$$

**Campo eléctrico.** $E=D/\epsilon_0\epsilon_r$ en el dieléctrico y $E=D/\epsilon_0$ fuera:

$$E=\frac Q{4\pi\epsilon_0\epsilon_rr^2}\qquad(a<r<b)$$

$$E=\frac Q{4\pi\epsilon_0r^2}\qquad(r>b)$$

![E es cero hasta a, salta y cae como uno sobre r al cuadrado hasta b, vuelve a saltar hacia arriba y sigue cayendo](em2-campo.svg)

(b) **Integral desde el infinito.** Dentro del conductor $E=0$, así que el potencial del centro es el de la superficie:

$$V(0)=\int_a^b\frac{Q\,dr}{4\pi\epsilon_0\epsilon_rr^2}+\int_b^\infty\frac{Q\,dr}{4\pi\epsilon_0r^2}$$

$$V(0)=\frac Q{4\pi\epsilon_0}\bigg[\frac1{\epsilon_r}\bigg(\frac1a-\frac1b\bigg)+\frac1b\bigg]$$

(c) **Carga libre.** Está toda en la superficie del conductor:

$$\sigma(a)=\frac Q{4\pi a^2}>0$$

**Polarización.** En el dieléctrico:

$$P=\epsilon_0(\epsilon_r-1)E=\frac{\epsilon_r-1}{\epsilon_r}\,\frac Q{4\pi r^2}$$

**Carga ligada en volumen.** $r^2P$ es constante, así que:

$$\rho_P=-\nabla\cdot\vec P=-\frac1{r^2}\frac{d(r^2P)}{dr}=0$$

**Carga ligada en las superficies.** La normal hacia fuera del dieléctrico es $-\hat r$ en $a$ y $+\hat r$ en $b$:

$$\sigma_P(a)=-\frac{\epsilon_r-1}{\epsilon_r}\,\frac Q{4\pi a^2}<0$$

$$\sigma_P(b)=+\frac{\epsilon_r-1}{\epsilon_r}\,\frac Q{4\pi b^2}>0$$

![Signos más en la superficie del conductor, signos menos en la cara interna del dieléctrico y signos más en su cara externa](em2-cargas.svg)

La carga ligada total es cero: la de $a$ y la de $b$ son iguales y opuestas.

(d) **Energía.** La carga libre $Q$ está toda al potencial $V(0)$:

$$U=\frac12QV(0)$$

$$U=\frac{Q^2}{8\pi\epsilon_0}\bigg[\frac1b+\frac1{\epsilon_r}\bigg(\frac1a-\frac1b\bigg)\bigg]$$

**Comprobación.** Integrar la densidad de energía $\frac12ED$ en las dos regiones da lo mismo:

$$U=\int_a^b\frac{D^2}{2\epsilon_0\epsilon_r}4\pi r^2dr+\int_b^\infty\frac{D^2}{2\epsilon_0}4\pi r^2dr$$
