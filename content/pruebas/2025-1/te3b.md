---
title: Calor en la compresión isobárica de un ciclo
topics: [ciclos, procesos]
paper: true
---
# pt
Considere um mol de um gás ideal monoatômico ($C_v=3R/2$ e $C_p=5R/2$) realizando um processo cíclico A-B-C-A, conforme ilustra a figura. A etapa A-B é isocórica, a etapa B-C é adiabática e a etapa C-A é isobárica.

![Diagrama de pressão e volume. De A, em (V0, P0), a pressão sobe na vertical até B, em (V0, rP0). De B, uma curva desce até C, em (Vc, P0). De C, uma reta horizontal volta a A.](ciclo.svg)

O volume $V_c$ e o calor trocado ao longo da etapa C-A valem, respectivamente

- [x] $V_0r^{3/5}$ e $\dfrac52P_0V_0(1-r^{3/5})$.
- [ ] $V_0r^{5/3}$ e $P_0V_0(1-r^{5/3})$.
- [ ] $V_0r^{3/2}$ e $\dfrac32P_0V_0(1-r^{2/3})$.
- [ ] $2V_0$ e $0$.
- [ ] $V_0r^{3/5}$ e $\dfrac32P_0V_0$.

# es
Considera un mol de un gas ideal monoatómico ($C_v=3R/2$ y $C_p=5R/2$) que realiza un proceso cíclico A-B-C-A, como muestra la figura. La etapa A-B es isocórica, la etapa B-C es adiabática y la etapa C-A es isobárica.

![Diagrama de presión y volumen. Desde A, en (V0, P0), la presión sube en vertical hasta B, en (V0, rP0). Desde B, una curva baja hasta C, en (Vc, P0). Desde C, una recta horizontal vuelve a A.](ciclo.svg)

El volumen $V_c$ y el calor intercambiado a lo largo de la etapa C-A valen, respectivamente

- [x] $V_0r^{3/5}$ y $\dfrac52P_0V_0(1-r^{3/5})$.
- [ ] $V_0r^{5/3}$ y $P_0V_0(1-r^{5/3})$.
- [ ] $V_0r^{3/2}$ y $\dfrac32P_0V_0(1-r^{2/3})$.
- [ ] $2V_0$ y $0$.
- [ ] $V_0r^{3/5}$ y $\dfrac32P_0V_0$.

# pistas
1. En la adiabática $PV^\gamma$ es constante, con $\gamma=C_p/C_v=5/3$. Aplícalo entre B y C.
2. A presión constante, el calor es $C_p\,\Delta T$. Usa $PV=RT$ para no necesitar las temperaturas.

# errores

1. Invierte el exponente: de $rP_0V_0^{5/3}=P_0V_c^{5/3}$ sale $\frac35$, no $\frac53$. Además, $P_0(V_0-V_c)$ es el trabajo, no el calor.
2. El exponente del volumen debe ser $\frac35$. Además, usa $C_v=\frac32R$ para el calor, y a presión constante corresponde $C_p=\frac52R$.
3. La etapa sin calor es B-C, la adiabática. En C-A el gas se enfría a presión constante y cede calor.
4. El volumen es correcto, pero el calor no. En C-A el gas se enfría y cede calor, así que debe ser negativo y depender de $r$.

# solución
El volumen $V_c$ sale de la etapa adiabática, que une B con C. El calor sale de la etapa isobárica, que une C con A.

**Exponente adiabático.** Es el cociente de las capacidades térmicas:

$$\gamma=\frac{C_p}{C_v}=\frac{5R/2}{3R/2}=\frac53$$

**Volumen.** En una adiabática cuasiestática de un gas ideal, $PV^\gamma$ es constante. En B la presión es $rP_0$ y el volumen $V_0$; en C son $P_0$ y $V_c$:

$$rP_0V_0^{5/3}=P_0V_c^{5/3}$$

Se cancela $P_0$ y se eleva todo a $3/5$, para dejar $V_c$ solo:

$$V_c^{5/3}=r\,V_0^{5/3}\quad\Rightarrow\quad V_c=V_0r^{3/5}$$

**Temperaturas.** Para un mol, $T=PV/R$. En A y en C la presión es $P_0$:

$$T_A=\frac{P_0V_0}R\qquad T_C=\frac{P_0V_c}R$$

**Calor.** A presión constante, el calor de un mol es $C_p\,\Delta T$. La etapa va de C a A:

$$Q_{CA}=C_p(T_A-T_C)=\frac{5R}2\cdot\frac{P_0(V_0-V_c)}{R}$$

La constante $R$ se cancela. Se reemplaza $V_c$ y se saca $V_0$ como factor:

$$Q_{CA}=\frac52P_0(V_0-V_c)=\frac52P_0V_0\left(1-r^{3/5}\right)$$

**Comprobación.** Como $r>1$, el calor es negativo: el gas se enfría al volver a A y entrega calor. El que recibe lo toma en la etapa A-B.
