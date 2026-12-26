---
title: Equilibrio con capacidad térmica proporcional a T
topics: [procesos]
paper: false
---
# pt
Considere um sistema isolado formado por dois corpos idênticos, com mesma capacidade térmica a volume constante, que depende linearmente da temperatura $T$ segundo a forma $C_v=BT$ (sendo $B>0$ uma quantidade constante). As temperaturas iniciais dos corpos são $T_0$ e $2T_0$. Eles são colocados em contato e, após certo tempo, atingem o estado de equilíbrio térmico. Desprezando variações de volume durante o processo, a temperatura de equilíbrio $T_{\mathrm{eq}}$ neste caso é dada por

- [x] $T_{\mathrm{eq}}=\sqrt{\dfrac52}\,T_0$
- [ ] $T_{\mathrm{eq}}=\dfrac{3T_0}{2}$
- [ ] $T_{\mathrm{eq}}=\dfrac{\sqrt2\,T_0}{2}$
- [ ] $T_{\mathrm{eq}}=T_0$
- [ ] $T_{\mathrm{eq}}=0$

# es
Considera un sistema aislado formado por dos cuerpos idénticos, con la misma capacidad térmica a volumen constante, que depende linealmente de la temperatura $T$ en la forma $C_v=BT$ (donde $B>0$ es una constante). Las temperaturas iniciales de los cuerpos son $T_0$ y $2T_0$. Se ponen en contacto y, después de cierto tiempo, alcanzan el equilibrio térmico. Si se desprecian los cambios de volumen durante el proceso, la temperatura de equilibrio $T_{\mathrm{eq}}$ es

# pistas
1. El sistema está aislado y no hay trabajo, así que el calor que pierde un cuerpo lo gana el otro.
2. $C_v$ cambia con la temperatura. El calor es $\int C_v\dd T$, no $C_v\,\Delta T$.

# solución
La energía total no cambia. La suma de los calores que reciben los dos cuerpos es cero:

$$\int_{T_0}^{T_{\mathrm{eq}}}BT\dd T+\int_{2T_0}^{T_{\mathrm{eq}}}BT\dd T=0$$

$$\frac B2\left(T_{\mathrm{eq}}^2-T_0^2\right)+\frac B2\left(T_{\mathrm{eq}}^2-4T_0^2\right)=0$$

Entonces $2T_{\mathrm{eq}}^2=5T_0^2$, y

$$T_{\mathrm{eq}}=\sqrt{\frac52}\,T_0\approx1{,}58\,T_0$$

**Comprobación.** El resultado está entre $T_0$ y $2T_0$. Queda por encima del promedio, $1{,}5\,T_0$, porque el cuerpo caliente tiene mayor capacidad térmica y pesa más.

**Error común.** Promediar las temperaturas solo sirve cuando $C_v$ es constante.
