---
title: Molécula diatómica 3M y 4M con la regla de Bohr
topics: [moleculas, atomos]
paper: true
---
# pt
Uma molécula diatômica constitui-se de um átomo com massa $3M$ e outro de massa $4M$, separados por uma distância $d$. Considere que eles girem ao redor de um eixo que passa pelo centro de massa e é perpendicular à linha que os une. Se o momento angular desta molécula for quantizado como no modelo de Bohr, as velocidades angulares também serão quantizadas como (nas alternativas abaixo, $n=1,2,3,\ldots$)

- [x] $\dfrac{7h}{24\pi Md^2}n$.
- [ ] $\dfrac{h}{\pi Md^2}n$.
- [ ] $\dfrac{7h}{12\pi Md^2}n$.
- [ ] $\dfrac{6h}{7\pi Md^2}n$.
- [ ] $\dfrac{7h}{6\pi Md^2}n$.

# es
Una molécula diatómica está formada por un átomo de masa $3M$ y otro de masa $4M$, separados por una distancia $d$. Considera que giran alrededor de un eje que pasa por el centro de masa y es perpendicular a la línea que los une. Si el momento angular de esta molécula se cuantiza como en el modelo de Bohr, las velocidades angulares también quedan cuantizadas como (en las alternativas, $n=1,2,3,\ldots$)

# pistas
1. La regla de Bohr es $L=n\hbar$, y para un cuerpo que gira $L=I\omega$.
2. Halla el momento de inercia respecto del centro de masa. Se puede escribir como $I=\mu d^2$, con $\mu$ la masa reducida.
3. Cuidado con $\hbar=\dfrac{h}{2\pi}$: las opciones usan $h$.

# errores

1. Necesita un momento de inercia de $\frac12Md^2$. El de esta molécula es $\frac{12}7Md^2$.
2. Es el doble: usa $h/\pi$ en lugar de $\hbar=h/2\pi$.
3. Multiplica por $\frac{12}7$ en vez de dividir. Un momento de inercia mayor tiene que dar una velocidad angular menor.
4. Es 4 veces mayor. Necesita un momento de inercia de $\frac37Md^2$, y el de esta molécula es $\frac{12}7Md^2$.

# solución
La regla de Bohr dice que el momento angular $L$ solo puede ser un múltiplo entero de $\hbar$. Para un cuerpo que gira, $L=I\omega$, así que primero hace falta el momento de inercia $I$.

**El momento de inercia.** Dos masas $m_1$ y $m_2$ que giran alrededor de su centro de masa equivalen a una sola masa, la reducida $\mu$, a la distancia $d$ del eje:

$$\mu=\frac{m_1m_2}{m_1+m_2}=\frac{(3M)(4M)}{3M+4M}=\frac{12}{7}M$$

$$I=\mu d^2=\frac{12}7Md^2$$

**La cuantización.** Igualamos $L$ a $n\hbar$, con $\hbar=h/2\pi$:

$$I\omega_n=n\hbar=\frac{nh}{2\pi}$$

**La velocidad angular.** Dividimos entre $I$:

$$\omega_n=\frac{nh}{2\pi}\cdot\frac{7}{12\,Md^2}=\frac{7h}{24\pi Md^2}\,n$$

**Comprobación.** Por distancias al centro de masa: el átomo $3M$ está a $\frac47d$ y el átomo $4M$ a $\frac37d$. Entonces $I=3M\cdot\frac{16}{49}d^2+4M\cdot\frac{9}{49}d^2=\frac{84}{49}Md^2$, que es $\frac{12}{7}Md^2$.

**Error común.** Usar $h$ en lugar de $\hbar$ agranda el resultado $2\pi$ veces. Invertir la masa reducida da $\frac{6h}{7\pi Md^2}n$.
