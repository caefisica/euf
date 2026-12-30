---
title: Latidos de una astronauta vistos desde la Tierra
topics: [relatividad]
paper: false
---
# pt
Uma astronauta a bordo de uma nave viaja com velocidade constante em relação à Terra. A astronauta mede a frequência de seus batimentos cardíacos, obtendo $f_0$ batimentos por minuto. A frequência dos batimentos da astronauta em relação a um observador em repouso na Terra é $f=(4/5)f_0$. Qual é a velocidade da nave em relação à Terra? Expresse o resultado em termos da velocidade da luz, $c$.

- [x] $0{,}60c$
- [ ] $0{,}20c$
- [ ] $0{,}50c$
- [ ] $0{,}70c$
- [ ] $0{,}90c$

# es
Una astronauta a bordo de una nave viaja con velocidad constante respecto a la Tierra. La astronauta mide la frecuencia de los latidos de su corazón y obtiene $f_0$ latidos por minuto. La frecuencia de los latidos de la astronauta respecto a un observador en reposo en la Tierra es $f=(4/5)f_0$. ¿Cuál es la velocidad de la nave respecto a la Tierra? Expresa el resultado en términos de la velocidad de la luz, $c$.

# pistas
1. Los latidos son un reloj que viaja con la nave. ¿Cómo se ve desde la Tierra un reloj en movimiento?
2. El tiempo entre dos latidos es $1/f$. En la Tierra es $\gamma$ veces mayor que en la nave.
3. Halla $\gamma$ y despeja $v/c$.

# errores

1. Resta directamente, $1-\frac45=0{,}20$. La velocidad entra al cuadrado y dentro de una raíz.
2. A $0{,}50c$ la frecuencia solo bajaría a $0{,}87f_0$. Hace falta más velocidad para llegar a $0{,}80f_0$.
3. A $0{,}70c$ la frecuencia bajaría hasta $0{,}71f_0$, por debajo de $0{,}80f_0$.
4. A $0{,}90c$ la frecuencia bajaría hasta $0{,}44f_0$, mucho menos que $0{,}80f_0$.

# solución
El corazón de la astronauta es un reloj en reposo en la nave. Visto desde la Tierra se mueve, y un reloj en movimiento marca más lento: es la dilatación del tiempo.

**El tiempo entre latidos.** Para la astronauta, dos latidos seguidos ocurren en el mismo lugar. El tiempo que mide es el tiempo propio:

$$\Delta t_0=\frac{1}{f_0}$$

En el marco de la Tierra, el tiempo entre los mismos dos latidos es mayor:

$$\Delta t=\gamma\,\Delta t_0,\qquad \gamma=\frac{1}{\sqrt{1-v^2/c^2}}$$

**La frecuencia.** Es el inverso de ese tiempo:

$$f=\frac{1}{\Delta t}=\frac{f_0}{\gamma}$$

Con $f=\frac45f_0$,

$$\frac1\gamma=\sqrt{1-\frac{v^2}{c^2}}=\frac45$$

**La velocidad.** Se eleva al cuadrado:

$$1-\frac{v^2}{c^2}=\frac{16}{25}\quad\Rightarrow\quad\frac{v^2}{c^2}=\frac{9}{25}$$

$$v=0{,}60c$$

**Comprobación.** Con $v=0{,}60c$, $\gamma=1/\sqrt{1-0{,}36}=1/0{,}8=1{,}25$. Un corazón que late 70 veces por minuto en la nave late 56 veces por minuto en el marco de la Tierra.

**Error común.** Restar directamente, $1-\frac45=0{,}20$. La velocidad entra al cuadrado y dentro de una raíz.

**Un detalle del enunciado.** La frecuencia $f$ es la del marco de la Tierra, con relojes sincronizados. Lo que un telescopio vería incluye además el tiempo que tarda la luz en llegar, que es el efecto Doppler, y dependería de si la nave se acerca o se aleja.
