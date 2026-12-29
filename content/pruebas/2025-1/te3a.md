---
title: Trabajo en la compresión isobárica de un ciclo
topics: [ciclos, procesos]
paper: true
---
# pt
Considere um mol de um gás ideal monoatômico ($C_v=3R/2$ e $C_p=5R/2$) submetido a um processo cíclico A-B-C-A, conforme ilustra a figura. A etapa A-B é isocórica, a etapa B-C é adiabática e a etapa C-A é isobárica.

![Diagrama de pressão e volume. De A, em (V0, P0), a pressão sobe na vertical até B, em (V0, rP0). De B, uma curva desce até C, em (Vc, P0). De C, uma reta horizontal volta a A.](ciclo.svg)

O volume $V_c$ e o trabalho realizado pelo gás ao longo da etapa C-A valem, respectivamente

- [x] $V_0r^{3/5}$ e $P_0V_0(1-r^{3/5})$.
- [ ] $V_0r$ e $P_0V_0(1-r)$.
- [ ] $V_0r^{2/3}$ e $P_0V_0(1-r^{2/3})$.
- [ ] $2V_0$ e $-P_0V_0$.
- [ ] $V_0r$ e $P_0V_0$.

# es
Considera un mol de un gas ideal monoatómico ($C_v=3R/2$ y $C_p=5R/2$) que realiza un proceso cíclico A-B-C-A, como muestra la figura. La etapa A-B es isocórica, la etapa B-C es adiabática y la etapa C-A es isobárica.

![Diagrama de presión y volumen. Desde A, en (V0, P0), la presión sube en vertical hasta B, en (V0, rP0). Desde B, una curva baja hasta C, en (Vc, P0). Desde C, una recta horizontal vuelve a A.](ciclo.svg)

El volumen $V_c$ y el trabajo realizado por el gas a lo largo de la etapa C-A valen, respectivamente

- [x] $V_0r^{3/5}$ y $P_0V_0(1-r^{3/5})$.
- [ ] $V_0r$ y $P_0V_0(1-r)$.
- [ ] $V_0r^{2/3}$ y $P_0V_0(1-r^{2/3})$.
- [ ] $2V_0$ y $-P_0V_0$.
- [ ] $V_0r$ y $P_0V_0$.

# pistas
1. En la adiabática $PV^\gamma$ es constante, con $\gamma=C_p/C_v=5/3$. Aplícalo entre B y C.
2. A presión constante, el trabajo es $P\,\Delta V$. Cuida el signo: el gas se comprime.

# errores

1. Trata la etapa B-C como isotérmica, con $PV$ constante. En una adiabática lo constante es $PV^{5/3}$, y de ahí sale el exponente $\frac35$.
2. Usa el exponente $\gamma-1=\frac23$, que relaciona temperatura y volumen. Aquí se relacionan presión y volumen, y el exponente es $\frac1\gamma=\frac35$.
3. No depende de $r$. Si la presión en B es mayor, la adiabática termina más lejos.
4. Trata la etapa B-C como isotérmica. Además, da un trabajo positivo, pero en C-A el gas se comprime y su trabajo es negativo.

# solución
El volumen $V_c$ sale de la etapa adiabática, que une B con C. El trabajo sale de la etapa isobárica, que une C con A.

**Exponente adiabático.** Es el cociente de las capacidades térmicas:

$$\gamma=\frac{C_p}{C_v}=\frac{5R/2}{3R/2}=\frac53$$

**Volumen.** En una adiabática cuasiestática de un gas ideal, $PV^\gamma$ es constante. En B la presión es $rP_0$ y el volumen $V_0$; en C son $P_0$ y $V_c$:

$$rP_0V_0^{5/3}=P_0V_c^{5/3}$$

Se cancela $P_0$ y se eleva todo a $3/5$, para dejar $V_c$ solo:

$$V_c^{5/3}=r\,V_0^{5/3}\quad\Rightarrow\quad V_c=V_0r^{3/5}$$

**Trabajo.** En la etapa C-A la presión es siempre $P_0$ y sale de la integral. El volumen va de $V_c$ a $V_0$:

$$W_{CA}=\int_{V_c}^{V_0}P_0\dd V=P_0(V_0-V_c)$$

Se reemplaza $V_c$ y se saca $V_0$ como factor:

$$W_{CA}=P_0\left(V_0-V_0r^{3/5}\right)=P_0V_0\left(1-r^{3/5}\right)$$

**Comprobación.** Como $r>1$, el trabajo es negativo: el gas se comprime y es el entorno el que hace trabajo sobre él.
