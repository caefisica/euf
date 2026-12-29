---
title: Dirección de un fotón visto desde otro sistema (v = 0,5c)
topics: [relatividad]
paper: false
---
# pt
Considere um referencial inercial $S$ associado aos eixos $x$ e $y$ e um outro referencial inercial $S'$ associado aos eixos $x'$ e $y'$, com $x$ paralelo a $x'$ e $y$ paralelo a $y'$. O referencial $S'$ move-se ao longo da direção $x$ crescente com velocidade $v=0{,}5c$, onde $c$ é a velocidade da luz. Em um dado instante, um observador em repouso no referencial $S'$ emite um fóton na direção $y'$ crescente. Qual é o valor do cosseno do ângulo $\theta$ entre a direção de propagação do fóton e a direção $x$ crescente, medido por um observador em repouso no referencial $S$?

- [x] $0{,}5$
- [ ] $0$
- [ ] $\sqrt{1-0{,}5^2}$
- [ ] $1$
- [ ] $0{,}5/\sqrt{1+0{,}5^2}$

# es
Considera un sistema de referencia inercial $S$ asociado a los ejes $x$ e $y$ y otro sistema de referencia inercial $S'$ asociado a los ejes $x'$ e $y'$, con $x$ paralelo a $x'$ e $y$ paralelo a $y'$. El sistema $S'$ se mueve a lo largo de la dirección $x$ creciente con velocidad $v=0{,}5c$, donde $c$ es la velocidad de la luz. En cierto instante, un observador en reposo en $S'$ emite un fotón en la dirección $y'$ creciente. ¿Cuánto vale el coseno del ángulo $\theta$ entre la dirección de propagación del fotón y la dirección $x$ creciente, medido por un observador en reposo en $S$?

# pistas
1. El fotón viaja con rapidez $c$ en los dos sistemas. Entonces $\cos\theta=u_x/c$.
2. En $S'$ la componente $u_x'$ del fotón es cero. Transfórmala a $S$.
3. $u_x=\dfrac{u_x'+v}{1+u_x'v/c^2}$.

# errores
1. Es el coseno en $S'$. Visto desde $S$, el fotón también avanza en $x$ con la velocidad del emisor, $u_x=v$.
2. Es el seno del ángulo, $u_y/c$, no el coseno.
3. Significaría que el fotón va justo a lo largo de $x$. En $S$ conserva una componente en $y$, $u_y=\sqrt{1-0{,}5^2}\,c$.
4. Suma velocidades como Galileo y deja $u_y=c$. Ese fotón iría más rápido que $c$.

# solución
El coseno del ángulo es la componente $x$ de la velocidad del fotón dividida entre su rapidez, las dos medidas en $S$.

**La componente $x$.** En $S'$ el fotón va por el eje $y'$, así que $u_x'=0$ y $u_y'=c$. La transformación relativista de velocidades da

$$u_x=\frac{u_x'+v}{1+u_x'v/c^2}=\frac{0+v}{1+0}=v$$

**La rapidez.** La luz viaja a $c$ en todos los sistemas inerciales. La rapidez del fotón en $S$ también es $c$, así que

$$\cos\theta=\frac{u_x}{c}=\frac vc=0{,}5$$

**Comprobación.** La otra componente es $u_y=\dfrac{u_y'}{\gamma\,(1+u_x'v/c^2)}=c\sqrt{1-0{,}5^2}$. Entonces $u_x^2+u_y^2=c^2$, como debe ser para la luz.

**Error común.** Sumar velocidades como Galileo deja $u_y=c$, y entonces $\cos\theta=0{,}5/\sqrt{1+0{,}5^2}$. Ese fotón iría más rápido que $c$.
