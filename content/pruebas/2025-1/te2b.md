---
title: Equilibrio con capacidad térmica proporcional a T
topics: [procesos]
paper: false
---
# pt
Considere um sistema isolado formado por dois corpos idênticos, com mesma capacidade térmica a volume constante, que depende linearmente da temperatura $T$ segundo a forma $C_v=BT$ (sendo $B>0$ uma quantidade constante). As temperaturas iniciais dos corpos são $T_0$ e $3T_0$. Eles são colocados em contato e, após certo tempo, atingem o estado de equilíbrio térmico. Desprezando variações de volume durante o processo, a temperatura de equilíbrio $T_{\mathrm{eq}}$ neste caso é dada por

- [x] $T_{\mathrm{eq}}=\sqrt5\,T_0$
- [ ] $T_{\mathrm{eq}}=5T_0$
- [ ] $T_{\mathrm{eq}}=\dfrac{\sqrt5\,T_0}{2}$
- [ ] $T_{\mathrm{eq}}=2T_0$
- [ ] $T_{\mathrm{eq}}=T_0$

# es
Considera un sistema aislado formado por dos cuerpos idénticos, con la misma capacidad térmica a volumen constante, que depende linealmente de la temperatura $T$ en la forma $C_v=BT$ (donde $B>0$ es una constante). Las temperaturas iniciales de los cuerpos son $T_0$ y $3T_0$. Se ponen en contacto y, después de cierto tiempo, alcanzan el equilibrio térmico. Si se desprecian los cambios de volumen durante el proceso, la temperatura de equilibrio $T_{\mathrm{eq}}$ es

# pistas
1. El sistema está aislado y no hay trabajo, así que el calor que pierde un cuerpo lo gana el otro.
2. $C_v$ cambia con la temperatura. El calor es $\int C_v\dd T$, no $C_v\,\Delta T$.

# errores

1. Olvida la raíz cuadrada en $T_{\mathrm{eq}}^2=5T_0^2$. La temperatura final sería mayor que la del cuerpo caliente, $3T_0$.
2. Es $1{,}12T_0$. Con esa temperatura la energía final sería solo la cuarta parte de la inicial, y el sistema está aislado.
3. Es el promedio de las temperaturas, que solo sirve si $C_v$ es constante. Aquí el cuerpo caliente tiene mayor capacidad y la final queda por encima del promedio.
4. El cuerpo frío no se habría calentado, aunque el caliente le cedió energía.

# solución
El sistema está aislado, así que su energía no cambia. El volumen tampoco cambia, no hay trabajo, y cada cuerpo solo intercambia calor con el otro. La suma de los calores que reciben es cero:

$$Q_1+Q_2=0$$

**Calor de cada cuerpo.** Para subir $\dd T$, un cuerpo recibe $\delta Q=C_v\dd T=BT\dd T$. La capacidad cambia con $T$, así que hay que integrar. Desde una temperatura inicial $T_i$ hasta $T_{\mathrm{eq}}$,

$$Q=\int_{T_i}^{T_{\mathrm{eq}}}BT\dd T=\frac B2\left(T_{\mathrm{eq}}^2-T_i^2\right)$$

**Balance.** Uno parte de $T_i=T_0$ y el otro de $T_i=3T_0$:

$$\frac B2\left(T_{\mathrm{eq}}^2-T_0^2\right)+\frac B2\left(T_{\mathrm{eq}}^2-9T_0^2\right)=0$$

**Despeje.** El factor $B/2$ se cancela:

$$2T_{\mathrm{eq}}^2-10T_0^2=0\quad\Rightarrow\quad T_{\mathrm{eq}}^2=5T_0^2$$

La temperatura absoluta es positiva, así que se toma la raíz positiva:

$$T_{\mathrm{eq}}=\sqrt5\,T_0\approx2{,}24\,T_0$$

**Comprobación.** El resultado está entre $T_0$ y $3T_0$. Queda por encima del promedio, $2\,T_0$, porque el cuerpo caliente tiene mayor capacidad térmica y pesa más.

**Error común.** Promediar las temperaturas solo sirve cuando $C_v$ es constante.
