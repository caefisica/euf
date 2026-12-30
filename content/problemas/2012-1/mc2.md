---
title: Bola en un resorte que deja de ser lineal
topics: [oscilaciones, newton]
---

# pt

Uma bola de massa $m=450$ g está presa a uma mola cuja energia potencial em função da elongação $x$ está mostrada na figura abaixo (linha sólida). Expresse as respostas no SI.

![Energia potencial U em mJ em função de x em cm. A linha sólida é uma parábola de 16 mJ em menos 4 cm a 9 mJ em 3 cm, com mínimo zero em 0. Depois fica abaixo da parábola tracejada: 14 mJ em 4 cm e 16 mJ em 5 cm, onde é horizontal](mc2-energia.svg)

(a) Determine a constante elástica da mola, para pequenos deslocamentos.

(b) Esboce um gráfico da força que atua sobre essa bola em função da elongação da mola.

(c) Sabendo que o movimento da bola é unidimensional e sua elongação máxima é de 3 cm, determine sua velocidade máxima;

(d) determine a energia cinética da bola nesse movimento para a elongação da mola $x=-2$ cm;

(e) Determine a posição ($x<0$) em que a bola deve ser solta a partir do repouso para atingir o ponto $x=5$ cm com velocidade nula.

# es

Una bola de masa $m=450$ g está sujeta a un resorte cuya energía potencial en función de la elongación $x$ se muestra en la figura (línea continua). Expresa las respuestas en el SI.

![Energía potencial U en mJ en función de x en cm. La línea continua es una parábola de 16 mJ en menos 4 cm a 9 mJ en 3 cm, con mínimo cero en 0. Después queda por debajo de la parábola punteada: 14 mJ en 4 cm y 16 mJ en 5 cm, donde es horizontal](mc2-energia.svg)

(a) Determina la constante elástica del resorte, para pequeños desplazamientos.

(b) Esboza un gráfico de la fuerza que actúa sobre esa bola en función de la elongación del resorte.

(c) Si el movimiento de la bola es unidimensional y su elongación máxima es de 3 cm, determina su velocidad máxima;

(d) determina la energía cinética de la bola en ese movimiento para la elongación del resorte $x=-2$ cm;

(e) Determina la posición ($x<0$) en que se debe soltar la bola desde el reposo para llegar al punto $x=5$ cm con velocidad nula.

# pistas

(a) Lee un punto de la parábola, por ejemplo $x=2$ cm, y usa $U=\frac12kx^2$.

(b) $F=-dU/dx$. ¿Cómo es la pendiente de la curva en $x=5$ cm?

(c) En $x=3$ cm toda la energía es potencial. ¿Dónde es máxima la cinética?

(d) La energía total es la de (c).

(e) Busca el punto con $x<0$ que tenga la misma energía potencial que $x=5$ cm.

# resultados

(a) $k=20$ N/m

(b) Tu esquema debe mostrar:

- la recta $F=-20x$ hasta unos 3 cm: $0{,}8$ N en $-4$ cm y $-0{,}6$ N en $3$ cm
- desde ahí, una fuerza cada vez más débil, nula en $5$ cm

(c) $v_{max}=0{,}2$ m/s

(d) $K=5\times10^{-3}$ J

(e) $x=-0{,}04$ m

# solución

(a) **Lectura.** Cerca del mínimo la curva es una parábola. En $x=2$ cm, $U=4$ mJ:

$$k=\frac{2U}{x^2}=\frac{2\cdot4\times10^{-3}}{(2\times10^{-2})^2}=20\text{ N/m}$$

(b) **Fuerza.** Es la pendiente de la curva con el signo cambiado:

$$F=-\frac{dU}{dx}$$

**Hasta unos 3 cm.** $F=-20x$: vale $+0{,}8$ N en $x=-0{,}04$ m y $-0{,}6$ N en $x=0{,}03$ m.

**Desde 3 cm.** La curva se separa de la parábola y se aplana. La fuerza sigue siendo negativa, pero se debilita hasta anularse en $x=5$ cm, donde la curva es horizontal.

![Fuerza en newtons en función de x en cm: recta que baja de 0,8 en menos 4 a menos 0,6 en 3, y curva que vuelve a cero en 5](mc2-fuerza.svg)

(c) **Energía total.** En $x=3$ cm la bola se detiene, así que $E=U(3\text{ cm})=9$ mJ.

**Velocidad máxima.** Está en $x=0$, donde $U=0$:

$$\frac{mv_{max}^2}2=9\times10^{-3}\text{ J}$$

$$v_{max}=\sqrt{\frac{2\cdot9\times10^{-3}}{0{,}45}}=\sqrt{0{,}04}=0{,}2\text{ m/s}$$

(d) En $x=-2$ cm, $U=4$ mJ:

$$K=E-U=9-4=5\text{ mJ}=5\times10^{-3}\text{ J}$$

(e) **Misma energía potencial.** La velocidad es nula al inicio y al final, así que $U(x)=U(5\text{ cm})=16$ mJ. En el lado negativo:

$$\frac12\cdot20\,x^2=16\times10^{-3}\;\Rightarrow\;x^2=1{,}6\times10^{-3}$$

$$x=-0{,}04\text{ m}=-4\text{ cm}$$

La bola se estira más de lo que se comprimió, porque el resorte se ablanda después de 3 cm.
