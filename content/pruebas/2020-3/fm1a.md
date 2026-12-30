---
title: Nave que llega a una estrella en tres años propios
topics: [relatividad]
paper: false
---
# en
A spaceship travels from Earth to a neighboring star, located at a distance $D$, as measured by an observer at rest with respect to the Sun. The spaceship covers the distance $D$ in a proper time $\Delta t$, with a constant speed $v$ as measured with respect to the Sun. If $c$ is the speed of light in a vacuum, indicate among the values below the one which most closely approximates, within one significant figure, the ratio $v/c$ when $D$ equals 4 light-years and $\Delta t$ equals 3 Earth years.

- [x] $0.8$
- [ ] $0.5$
- [ ] $0.6$
- [ ] $0.7$
- [ ] $0.9$

# es
Una nave viaja desde la Tierra hasta una estrella vecina, situada a una distancia $D$ medida por un observador en reposo respecto del Sol. La nave recorre la distancia $D$ en un tiempo propio $\Delta t$, con velocidad constante $v$ medida respecto del Sol. Si $c$ es la velocidad de la luz en el vacío, indica cuál de estos valores se acerca más, con una cifra significativa, al cociente $v/c$ cuando $D$ es 4 años luz y $\Delta t$ es 3 años terrestres.

- [x] $0{,}8$
- [ ] $0{,}5$
- [ ] $0{,}6$
- [ ] $0{,}7$
- [ ] $0{,}9$

# pistas
1. El tiempo propio es el que marca el reloj de la nave. En el sistema del Sol, el viaje dura $\gamma\Delta t$.
2. Escribe $D=v\gamma\Delta t$ y despeja $\beta=v/c$.
3. $\gamma\beta=4/3$. Piensa en un triángulo de lados 3, 4 y 5.

# errores
1. Con $\beta=0{,}5$, $\gamma\beta\approx0{,}58$ y la nave recorre solo 1,7 años luz en 3 años propios.
2. $0{,}6$ es $1/\gamma=3/5$, no $\beta$. Con $\beta=0{,}6$, la nave recorre 2,25 años luz.
3. Con $\beta=0{,}7$, $\gamma\beta\approx0{,}98$ y la nave recorre unos 2,9 años luz, no 4.
4. Con $\beta=0{,}9$, $\gamma\beta\approx2{,}06$ y la nave recorre unos 6,2 años luz, más de los 4 pedidos.

# solución
La distancia está medida en el sistema del Sol y el tiempo en el de la nave. Pasamos los dos al mismo sistema.

**Tiempo en el sistema del Sol.** El reloj de la nave marca el tiempo propio $\Delta t$. Desde el Sol, el viaje dura más:

$$\Delta t_\text{Sol}=\gamma\Delta t,\quad\gamma=\frac{1}{\sqrt{1-\beta^2}}$$

**Distancia recorrida.**

$$D=v\,\gamma\Delta t\quad\Rightarrow\quad\gamma\beta=\frac{D}{c\Delta t}=\frac43$$

**Despejamos $\beta$.** Elevamos al cuadrado:

$$\frac{\beta^2}{1-\beta^2}=\frac{16}{9}\quad\Rightarrow\quad9\beta^2=16-16\beta^2\quad\Rightarrow\quad\beta^2=\frac{16}{25}$$

$$\frac vc=\frac45=0{,}8$$

**Comprobación.** Con $\beta=0{,}8$, $\gamma=5/3$. Desde el Sol, el viaje dura $4/0{,}8=5$ años, y $5/\gamma=3$ años en la nave. Desde la nave, la distancia se contrae a $4/\gamma=2{,}4$ años luz, que a $0{,}8c$ también toman 3 años.
