---
title: Una lámpara en el centro de una nave que se acerca
topics: [relatividad]
paper: true
---
# pt
Uma espaçonave se aproxima da Terra com velocidade constante $v=0{,}60c$ em relação ao planeta. Uma lâmpada é acesa no centro da espaçonave, que tem comprimento $L$ em seu referencial próprio. Para um observador em repouso na Terra, a luz da lâmpada atinge a frente e o fundo da nave:

- [x] com diferença de tempo $\Delta t=0{,}75\dfrac Lc$, chegando primeiro ao fundo da nave.
- [ ] com diferença de tempo $\Delta t=0{,}75\dfrac Lc$, chegando primeiro à frente da nave.
- [ ] com diferença de tempo $\Delta t=1{,}5\dfrac Lc$, chegando primeiro ao fundo da nave.
- [ ] com diferença de tempo $\Delta t=1{,}5\dfrac Lc$, chegando primeiro à frente da nave.
- [ ] simultaneamente.

# es
Una nave espacial se acerca a la Tierra con velocidad constante $v=0{,}60c$ respecto del planeta. Se enciende una lámpara en el centro de la nave, que tiene longitud $L$ en su sistema de referencia propio. Para un observador en reposo en la Tierra, la luz de la lámpara llega al frente y al fondo de la nave:

- [x] con una diferencia de tiempo $\Delta t=0{,}75\dfrac Lc$, y llega primero al fondo de la nave.
- [ ] con una diferencia de tiempo $\Delta t=0{,}75\dfrac Lc$, y llega primero al frente de la nave.
- [ ] con una diferencia de tiempo $\Delta t=1{,}5\dfrac Lc$, y llega primero al fondo de la nave.
- [ ] con una diferencia de tiempo $\Delta t=1{,}5\dfrac Lc$, y llega primero al frente de la nave.
- [ ] al mismo tiempo.

# pistas
1. En el sistema de la Tierra, la luz va a $c$ en los dos sentidos. Mientras viaja, las dos puntas de la nave se mueven.
2. Una punta huye de la luz y la otra va a su encuentro. ¿Cuál es cuál?
3. En el sistema de la Tierra la nave mide $L/\gamma$, y la lámpara está a $L/(2\gamma)$ de cada punta.

# errores

1. El tiempo es correcto, pero el orden no. El fondo avanza hacia la luz y el frente se aleja de ella.
2. El orden es correcto, pero pone la lámpara a una distancia $L$ de cada punta. Está en el centro, a $L/2$.
3. Pone la lámpara a una distancia $L$ de cada punta, y son $L/2$. Además, invierte el orden: el fondo avanza hacia la luz.
4. Es lo que ve el astronauta. Para la Tierra la luz también va a $c$ en los dos sentidos, pero las puntas de la nave se mueven.

# solución
Para el observador en la Tierra la luz viaja a $c$ en los dos sentidos, aunque la nave se mueva. Lo que cambia es el camino, porque las puntas de la nave se mueven mientras la luz avanza.

**La nave contraída.** En la Tierra la nave mide $L/\gamma$, con $\gamma=1/\sqrt{1-v^2/c^2}$. La lámpara está a $\frac L{2\gamma}$ de cada punta.

**Llegada al fondo.** El fondo va al encuentro de la luz. En un tiempo $t$ la luz recorre $ct$ y el fondo $vt$, y entre los dos cubren la distancia:

$$ct+vt=\frac L{2\gamma}\quad\Rightarrow\quad t_{\text{fondo}}=\frac{L}{2\gamma(c+v)}$$

**Llegada al frente.** El frente se aleja. La luz recorre la distancia inicial y además lo que avanzó el frente:

$$ct=\frac L{2\gamma}+vt\quad\Rightarrow\quad t_{\text{frente}}=\frac{L}{2\gamma(c-v)}$$

Como $c+v>c-v$, el fondo recibe la luz **primero**.

**La diferencia.** Restamos los dos tiempos con denominador común:

$$\Delta t=\frac L{2\gamma}\left(\frac1{c-v}-\frac1{c+v}\right)=\frac{L}{2\gamma}\cdot\frac{2v}{c^2-v^2}$$

De la definición de $\gamma$ sale $c^2-v^2=c^2/\gamma^2$. Al reemplazar,

$$\Delta t=\frac{Lv}\gamma\cdot\frac{\gamma^2}{c^2}=\frac{\gamma vL}{c^2}$$

**Los números.** Con $v=0{,}60c$, $\gamma=1/\sqrt{1-0{,}36}=1/0{,}80=1{,}25$, así que

$$\Delta t=1{,}25\cdot0{,}60\,\frac Lc=0{,}75\frac Lc$$

**Comprobación.** En la nave las dos llegadas son simultáneas y están separadas por $\Delta x'=L$. La transformación de Lorentz da lo mismo en una línea:

$$\Delta t=\gamma\left(\Delta t'+\frac{v\,\Delta x'}{c^2}\right)=\frac{\gamma vL}{c^2}$$

**Error común.** Poner la lámpara a una distancia $L$ de cada punta duplica el resultado. Tampoco importa si la nave se acerca a la Tierra o se aleja de ella: el frente siempre va hacia donde se mueve la nave.
