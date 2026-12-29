---
title: Estabilidad y energía libre de Gibbs
topics: [potenciales]
paper: false
---
# pt
Para garantir a estabilidade termodinâmica de um sistema, sua energia livre de Gibbs por partícula, $g(T,p)$, deve satisfazer

$$\left(\frac{\partial^2g}{\partial T^2}\right)_p\le0\quad\text{e}\quad\left(\frac{\partial^2g}{\partial p^2}\right)_T\le0,$$

em que $p$ é a pressão e $T$ é a temperatura. A partir dessas relações, e sendo

$$c_p=T\left(\frac{\partial s}{\partial T}\right)_p\quad\text{e}\quad\kappa_T=-\frac1v\left(\frac{\partial v}{\partial p}\right)_T,$$

com $s$ a entropia por partícula e $v$ o volume molar, é correto afirmar que

- [x] $c_p\ge0$ e $\kappa_T\ge0$.
- [ ] $c_p\le0$ e $\kappa_T\ge0$.
- [ ] $c_p\ge0$ e $\kappa_T\le0$.
- [ ] $c_p\le0$ e $\kappa_T\le0$.
- [ ] $c_p=0$ e $\kappa_T=0$.

# es
Para garantizar la estabilidad termodinámica de un sistema, su energía libre de Gibbs por partícula, $g(T,p)$, debe cumplir

$$\left(\frac{\partial^2g}{\partial T^2}\right)_p\le0\quad\text{y}\quad\left(\frac{\partial^2g}{\partial p^2}\right)_T\le0,$$

donde $p$ es la presión y $T$ es la temperatura. A partir de estas relaciones, y siendo

$$c_p=T\left(\frac{\partial s}{\partial T}\right)_p\quad\text{y}\quad\kappa_T=-\frac1v\left(\frac{\partial v}{\partial p}\right)_T,$$

con $s$ la entropía por partícula y $v$ el volumen molar, es correcto afirmar que

- [x] $c_p\ge0$ y $\kappa_T\ge0$.
- [ ] $c_p\le0$ y $\kappa_T\ge0$.
- [ ] $c_p\ge0$ y $\kappa_T\le0$.
- [ ] $c_p\le0$ y $\kappa_T\le0$.
- [ ] $c_p=0$ y $\kappa_T=0$.

# pistas
1. Escribe la diferencial $\dd g=-s\,\dd T+v\,\dd p$. ¿Qué derivadas de $g$ son $s$ y $v$?
2. Deriva otra vez. Cuida los signos: $s$ lleva un signo menos y $v$ no.
3. En $\kappa_T$, el signo menos ya está en la definición.

# errores

1. Olvida el signo menos de $s=-\left(\frac{\partial g}{\partial T}\right)_p$. Con él, $c_p=-T\,\partial^2g/\partial T^2$ es positivo.
2. Olvida el signo menos de la definición de $\kappa_T$. Con $\kappa_T<0$ el volumen crecería al aumentar la presión, y el sistema sería inestable.
3. Copia los signos de las derivadas segundas de $g$. Tanto $c_p$ como $\kappa_T$ llevan un signo menos delante de esas derivadas.
4. Las condiciones son desigualdades y no obligan a que las dos cantidades sean cero. Un gas ideal es estable y tiene $c_p>0$ y $\kappa_T=1/p$.

# solución
La idea es escribir $c_p$ y $\kappa_T$ con las segundas derivadas de $g$, cuyos signos da el enunciado.

**Diferencial de $g$.** La energía libre es $g=u-Ts+pv$, y la primera ley por partícula es $\dd u=T\dd s-p\dd v$. Entonces

$$\dd g=\dd u-T\dd s-s\dd T+p\dd v+v\dd p$$

Al reemplazar $\dd u$ se cancelan $T\dd s$ y $p\dd v$:

$$\dd g=-s\dd T+v\dd p$$

**Primeras derivadas.** Con $p$ fijo queda el primer término, y con $T$ fijo el segundo:

$$s=-\left(\frac{\partial g}{\partial T}\right)_p,\qquad v=\left(\frac{\partial g}{\partial p}\right)_T$$

**Calor específico.** Se deriva $s$ respecto de $T$, con $p$ fijo, y se multiplica por $T$:

$$c_p=T\left(\frac{\partial s}{\partial T}\right)_p=-T\left(\frac{\partial^2g}{\partial T^2}\right)_p$$

La temperatura absoluta es positiva y la segunda derivada es $\le0$. Con el signo menos, $c_p\ge0$.

**Compresibilidad.** Se deriva $v$ respecto de $p$, con $T$ fijo:

$$\kappa_T=-\frac1v\left(\frac{\partial v}{\partial p}\right)_T=-\frac1v\left(\frac{\partial^2g}{\partial p^2}\right)_T$$

El volumen es positivo y la segunda derivada es $\le0$. Con el signo menos, $\kappa_T\ge0$.

**Comprobación.** En un gas ideal monoatómico $c_p=\frac52R$ y $\kappa_T=1/p$, los dos positivos. Tiene sentido: un cuerpo estable se calienta cuando recibe calor y se encoge cuando se le aprieta.
