---
title: Oscilador en superposición con pesos 0,5 y 0,3
topics: [oscilador, formalismo]
paper: false
---
# pt
A equação de autovalores do Hamiltoniano de um oscilador harmônico unidimensional é dada por

$$H\ket n=E_n\ket n,$$

onde $\ket n$ são os autoestados ortonormais do hamiltoniano $H$, $E_n=\hbar\omega(n+1/2)$ os autovalores de energia correspondentes, e $n=0,1,\ldots$ Seja

$$\ket\psi=\sqrt{0{,}5}e^{i\theta_0}\ket0+\sqrt{0{,}3}e^{i\theta_1}\ket1+R_2e^{i\theta_2}\ket2$$

o vetor de estado normalizado de um dado oscilador harmônico unidimensional, onde $\theta_0$, $\theta_1$ e $\theta_2$ são constantes reais. A constante real $R_2>0$ e o valor esperado da energia desse oscilador valem, respectivamente:

- [x] $\sqrt{0{,}2}$ e $1{,}2\hbar\omega$
- [ ] $0{,}2$ e $0{,}80\hbar\omega$
- [ ] $0{,}2$ e $1{,}2\hbar\omega$
- [ ] $\sqrt{0{,}2}$ e $0{,}80\hbar\omega$
- [ ] $0{,}04$ e $0{,}70\hbar\omega$

# es
La ecuación de autovalores del hamiltoniano de un oscilador armónico unidimensional es

$$H\ket n=E_n\ket n,$$

donde $\ket n$ son los autoestados ortonormales del hamiltoniano $H$, $E_n=\hbar\omega(n+1/2)$ son los autovalores de energía correspondientes y $n=0,1,\ldots$ Sea

$$\ket\psi=\sqrt{0{,}5}e^{i\theta_0}\ket0+\sqrt{0{,}3}e^{i\theta_1}\ket1+R_2e^{i\theta_2}\ket2$$

el vector de estado normalizado de un oscilador armónico unidimensional, donde $\theta_0$, $\theta_1$ y $\theta_2$ son constantes reales. La constante real $R_2>0$ y el valor esperado de la energía de este oscilador valen, respectivamente:

- [x] $\sqrt{0{,}2}$ y $1{,}2\hbar\omega$
- [ ] $0{,}2$ y $0{,}80\hbar\omega$
- [ ] $0{,}2$ y $1{,}2\hbar\omega$
- [ ] $\sqrt{0{,}2}$ y $0{,}80\hbar\omega$
- [ ] $0{,}04$ y $0{,}70\hbar\omega$

# pistas
1. El estado está normalizado y los $\ket n$ son ortonormales: las probabilidades suman 1.
2. La probabilidad de cada energía es el módulo al cuadrado del coeficiente. Las fases $e^{i\theta_n}$ no cuentan.
3. El valor esperado es $\mean H=\sum_n P_nE_n$.

# errores

1. Toma la probabilidad $0{,}2$ como si fuera $R_2$ y la eleva otra vez al cuadrado para calcular la energía. Las probabilidades ya no suman 1.
2. La energía es correcta, pero $0{,}2$ es la probabilidad $R_2^2$. Falta la raíz.
3. $R_2$ es correcto, pero la energía usa $0{,}2^2=0{,}04$ como probabilidad del estado $\ket2$, en vez de $0{,}2$.
4. Eleva $0{,}2$ al cuadrado en vez de sacarle la raíz. Con ese $R_2$, el estado $\ket2$ casi no aporta energía y las probabilidades no suman 1.

# solución
**Normalización.** Las fases tienen módulo 1, así que las probabilidades son $0{,}5$, $0{,}3$ y $R_2^2$. Suman 1:

$$R_2^2=1-0{,}5-0{,}3=0{,}2\quad\Rightarrow\quad R_2=\sqrt{0{,}2}$$

**Energía media.** Es la suma de cada energía por su probabilidad. Con $E_0=\frac12\hbar\omega$, $E_1=\frac32\hbar\omega$ y $E_2=\frac52\hbar\omega$,

$$\mean H=\left[0{,}5\left(\tfrac12\right)+0{,}3\left(\tfrac32\right)+0{,}2\left(\tfrac52\right)\right]\hbar\omega$$

$$\mean H=(0{,}25+0{,}45+0{,}50)\hbar\omega=1{,}2\hbar\omega$$

**Comprobación.** El número medio es $\mean n=0{,}3+2(0{,}2)=0{,}7$, y $\mean H=(\mean n+\frac12)\hbar\omega$ da lo mismo.

**Error común.** Tomar $R_2=0{,}2$, sin la raíz, y elevarlo otra vez al cuadrado para la energía. Con $R_2^2=0{,}04$ sale $0{,}80\hbar\omega$, y las probabilidades ya no suman 1.
