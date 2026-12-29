---
title: Estabilidad y energía libre de Helmholtz
topics: [potenciales]
paper: false
---
# pt
Para garantir a estabilidade termodinâmica de um sistema, sua energia livre de Helmholtz por partícula, $f(T,v)$, deve satisfazer

$$\left(\frac{\partial^2f}{\partial T^2}\right)_v\le0\quad\text{e}\quad\left(\frac{\partial^2f}{\partial v^2}\right)_T\ge0,$$

em que $v$ é o volume molar e $T$ é a temperatura. A partir dessas relações, e sendo

$$c_v=T\left(\frac{\partial s}{\partial T}\right)_v\quad\text{e}\quad\kappa_T=-\frac1v\left(\frac{\partial v}{\partial p}\right)_T,$$

com $s$ a entropia por partícula e $p$ a pressão, é correto afirmar que

- [x] $c_v\ge0$ e $\kappa_T\ge0$.
- [ ] $c_v\le0$ e $\kappa_T\ge0$.
- [ ] $c_v\le0$ e $\kappa_T\le0$.
- [ ] $c_v\ge0$ e $\kappa_T\le0$.
- [ ] $c_v=0$ e $\kappa_T=0$.

# es
Para garantizar la estabilidad termodinámica de un sistema, su energía libre de Helmholtz por partícula, $f(T,v)$, debe cumplir

$$\left(\frac{\partial^2f}{\partial T^2}\right)_v\le0\quad\text{y}\quad\left(\frac{\partial^2f}{\partial v^2}\right)_T\ge0,$$

donde $v$ es el volumen molar y $T$ es la temperatura. A partir de estas relaciones, y siendo

$$c_v=T\left(\frac{\partial s}{\partial T}\right)_v\quad\text{y}\quad\kappa_T=-\frac1v\left(\frac{\partial v}{\partial p}\right)_T,$$

con $s$ la entropía por partícula y $p$ la presión, es correcto afirmar que

- [x] $c_v\ge0$ y $\kappa_T\ge0$.
- [ ] $c_v\le0$ y $\kappa_T\ge0$.
- [ ] $c_v\le0$ y $\kappa_T\le0$.
- [ ] $c_v\ge0$ y $\kappa_T\le0$.
- [ ] $c_v=0$ y $\kappa_T=0$.

# pistas
1. Escribe la diferencial $\dd f=-s\,\dd T-p\,\dd v$. ¿Qué derivadas de $f$ son $s$ y $p$?
2. Deriva otra vez: $\partial s/\partial T$ y $\partial p/\partial v$ son segundas derivadas de $f$ con el signo cambiado.
3. La compresibilidad usa la derivada inversa: $(\partial v/\partial p)_T=1/(\partial p/\partial v)_T$.

# errores

1. Olvida el signo menos de $s=-\left(\frac{\partial f}{\partial T}\right)_v$. Con él, $c_v=-T\,\partial^2f/\partial T^2$ es positivo.
2. Olvida los signos menos de $s=-\left(\frac{\partial f}{\partial T}\right)_v$ y de $p=-\left(\frac{\partial f}{\partial v}\right)_T$. Un sistema así sería inestable.
3. Olvida el signo menos de $p=-\left(\frac{\partial f}{\partial v}\right)_T$. Con $\kappa_T<0$ el volumen crecería al aumentar la presión, y el sistema sería inestable.
4. Las condiciones son desigualdades y no obligan a que las dos cantidades sean cero. Un gas ideal es estable y tiene $c_v>0$ y $\kappa_T=1/p$.

# solución
La idea es escribir $c_v$ y $\kappa_T$ con las segundas derivadas de $f$, cuyos signos da el enunciado.

**Diferencial de $f$.** La energía libre es $f=u-Ts$, y la primera ley por partícula es $\dd u=T\dd s-p\dd v$. Entonces

$$\dd f=\dd u-T\dd s-s\dd T=-s\dd T-p\dd v$$

**Primeras derivadas.** Con $v$ fijo queda el primer término, y con $T$ fijo el segundo:

$$s=-\left(\frac{\partial f}{\partial T}\right)_v,\qquad p=-\left(\frac{\partial f}{\partial v}\right)_T$$

**Calor específico.** Se deriva $s$ respecto de $T$, con $v$ fijo, y se multiplica por $T$:

$$c_v=T\left(\frac{\partial s}{\partial T}\right)_v=-T\left(\frac{\partial^2f}{\partial T^2}\right)_v$$

La temperatura absoluta es positiva y la segunda derivada es $\le0$. Con el signo menos, $c_v\ge0$.

**Compresibilidad.** Con $T$ fijo, $(\partial v/\partial p)_T$ es el inverso de $(\partial p/\partial v)_T$. Conviene mirar $1/\kappa_T$:

$$\frac{1}{\kappa_T}=-v\left(\frac{\partial p}{\partial v}\right)_T$$

Se deriva $p$ respecto de $v$. Los dos signos menos se cancelan:

$$\frac{1}{\kappa_T}=v\left(\frac{\partial^2f}{\partial v^2}\right)_T\ge0$$

porque el volumen es positivo y la segunda derivada es $\ge0$. Un número y su inverso tienen el mismo signo, así que $\kappa_T\ge0$.

**Comprobación.** En un gas ideal monoatómico $c_v=\frac32R$ y $\kappa_T=1/p$, los dos positivos. Tiene sentido: un cuerpo estable se calienta cuando recibe calor y se encoge cuando se le aprieta.
