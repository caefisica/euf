---
title: Molécula diatómica 2M y 3M con la regla de Bohr
topics: [moleculas, atomos]
paper: true
---
# pt
Uma molécula diatômica constitui-se de um átomo com massa $2M$ e outro de massa $3M$, separados por uma distância $d$. Considere que eles girem ao redor de um eixo que passa pelo centro de massa e é perpendicular à linha que os une. Se o momento angular desta molécula for quantizado como no modelo de Bohr, as velocidades angulares também serão quantizadas como (nas alternativas abaixo, $n=1,2,3,\ldots$)

- [x] $\dfrac{5h}{12\pi Md^2}n$.
- [ ] $\dfrac{h}{\pi Md^2}n$.
- [ ] $\dfrac{5h}{6\pi Md^2}n$.
- [ ] $\dfrac{3h}{5\pi Md^2}n$.
- [ ] $\dfrac{5h}{3\pi Md^2}n$.

# es
Una molécula diatómica está formada por un átomo de masa $2M$ y otro de masa $3M$, separados por una distancia $d$. Considera que giran alrededor de un eje que pasa por el centro de masa y es perpendicular a la línea que los une. Si el momento angular de esta molécula se cuantiza como en el modelo de Bohr, las velocidades angulares también quedan cuantizadas como (en las alternativas, $n=1,2,3,\ldots$)

# pistas
1. La regla de Bohr es $L=n\hbar$, y para un cuerpo que gira $L=I\omega$.
2. Halla el momento de inercia respecto del centro de masa. Se puede escribir como $I=\mu d^2$, con $\mu$ la masa reducida.
3. Cuidado con $\hbar=\dfrac{h}{2\pi}$: las opciones usan $h$.

# errores

1. Necesita un momento de inercia de $\frac12Md^2$. El de esta molécula es $\frac65Md^2$.
2. Es el doble: usa $h/\pi$ en lugar de $\hbar=h/2\pi$.
3. Multiplica por $\frac65$ en vez de dividir. Un momento de inercia mayor tiene que dar una velocidad angular menor.
4. Es 4 veces mayor. Necesita un momento de inercia de $\frac3{10}Md^2$, y el de esta molécula es $\frac65Md^2$.

# solución
La regla de Bohr dice que el momento angular $L$ solo puede ser un múltiplo entero de $\hbar$. Para un cuerpo que gira, $L=I\omega$, así que primero hace falta el momento de inercia $I$.

**El momento de inercia.** Dos masas $m_1$ y $m_2$ que giran alrededor de su centro de masa equivalen a una sola masa, la reducida $\mu$, a la distancia $d$ del eje:

$$\mu=\frac{m_1m_2}{m_1+m_2}=\frac{(2M)(3M)}{2M+3M}=\frac{6}{5}M$$

$$I=\mu d^2=\frac65Md^2$$

**La cuantización.** Igualamos $L$ a $n\hbar$, con $\hbar=h/2\pi$:

$$I\omega_n=n\hbar=\frac{nh}{2\pi}$$

**La velocidad angular.** Dividimos entre $I$:

$$\omega_n=\frac{nh}{2\pi}\cdot\frac{5}{6\,Md^2}=\frac{5h}{12\pi Md^2}\,n$$

**Comprobación.** Por distancias al centro de masa: el átomo $2M$ está a $\frac35d$ y el átomo $3M$ a $\frac25d$. Entonces $I=2M\cdot\frac{9}{25}d^2+3M\cdot\frac{4}{25}d^2=\frac{30}{25}Md^2$, que es $\frac{6}{5}Md^2$.

**Error común.** Usar $h$ en lugar de $\hbar$ agranda el resultado $2\pi$ veces. Invertir la masa reducida da $\frac{3h}{5\pi Md^2}n$.
