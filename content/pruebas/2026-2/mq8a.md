---
title: Conmutador de la posición en dos instantes para una partícula libre
topics: [evolucion, formalismo]
paper: true
---
# pt
Considere uma partícula quântica livre de massa $m$, em uma dimensão espacial, descrita pelo hamiltoniano

$$\hat H=\frac{\hat p^2}{2m}.$$

Na representação de Heisenberg, a evolução temporal de um operador $\hat A$ é governada por

$$i\hbar\frac{\dd\hat A(t)}{\dd t}=[\hat A(t),\hat H]+i\hbar\frac{\partial\hat A(t)}{\partial t},$$

e, em tempos iguais, valem as relações de comutação canônicas $[\hat x(t),\hat p(t)]=i\hbar$. Observando que $\hat p(t)=\hat p(0)$, qual é o comutador entre o operador posição no instante $t$ e o operador posição no instante inicial, $[\hat x(t),\hat x(0)]$?

- [x] $-\dfrac{i\hbar t}{m}$
- [ ] $\dfrac{i\hbar t}{m}$
- [ ] $\dfrac{i\hbar t}{2m}$
- [ ] $-\dfrac{i\hbar t}{2m}$
- [ ] $0$

# es
Considera una partícula cuántica libre de masa $m$, en una dimensión espacial, descrita por el hamiltoniano

$$\hat H=\frac{\hat p^2}{2m}.$$

En la representación de Heisenberg, la evolución temporal de un operador $\hat A$ está dada por

$$i\hbar\frac{\dd\hat A(t)}{\dd t}=[\hat A(t),\hat H]+i\hbar\frac{\partial\hat A(t)}{\partial t},$$

y, en tiempos iguales, valen las relaciones de conmutación canónicas $[\hat x(t),\hat p(t)]=i\hbar$. Teniendo en cuenta que $\hat p(t)=\hat p(0)$, ¿cuál es el conmutador entre el operador posición en el instante $t$ y el operador posición en el instante inicial, $[\hat x(t),\hat x(0)]$?

# pistas
1. Usa la ecuación de Heisenberg para hallar $\hat x(t)$ en función de $\hat x(0)$ y $\hat p(0)$.
2. $[\hat x,\hat p^2]=2i\hbar\hat p$.
3. Reemplaza $\hat x(t)$ en el conmutador. ¿Cuánto vale $[\hat p(0),\hat x(0)]$?

# errores
1. Usa $[\hat p,\hat x]=i\hbar$. El orden importa: $[\hat x,\hat p]=i\hbar$, así que $[\hat p,\hat x]=-i\hbar$.
2. Conserva el $\frac12$ de $\hat H$, que se cancela con el 2 de $[\hat x,\hat p^2]=2i\hbar\hat p$. Además tiene el signo contrario.
3. El signo es correcto, pero conserva el $\frac12$ de $\hat H$. La velocidad es $\hat p/m$, no $\hat p/(2m)$.
4. La posición conmuta consigo misma solo en el mismo instante. $\hat x(t)$ contiene $\hat p(0)$, que no conmuta con $\hat x(0)$.

# solución
Resolvemos la ecuación de Heisenberg para $\hat x(t)$ y reemplazamos en el conmutador.

**Ecuación para $\hat x$.** El operador $\hat x$ no depende del tiempo de forma explícita:

$$i\hbar\frac{\dd\hat x}{\dd t}=\left[\hat x,\frac{\hat p^2}{2m}\right]=\frac{1}{2m}\big(\hat p[\hat x,\hat p]+[\hat x,\hat p]\hat p\big)=\frac{2i\hbar\hat p}{2m}=\frac{i\hbar\hat p}{m}$$

Dividimos entre $i\hbar$:

$$\frac{\dd\hat x}{\dd t}=\frac{\hat p}{m}$$

**Solución.** Como $\hat p(t)=\hat p(0)$ es constante, integramos de $0$ a $t$:

$$\hat x(t)=\hat x(0)+\frac{t}{m}\,\hat p(0)$$

**Conmutador.**

$$[\hat x(t),\hat x(0)]=[\hat x(0),\hat x(0)]+\frac tm\,[\hat p(0),\hat x(0)]$$

El primer término es cero, y $[\hat p(0),\hat x(0)]=-i\hbar$:

$$[\hat x(t),\hat x(0)]=-\frac{i\hbar t}{m}$$

**Comprobación.** En $t=0$ da cero, como debe ser. Para $t>0$, la relación de incertidumbre da $\Delta x(t)\,\Delta x(0)\ge\hbar t/(2m)$: cuanto mejor localizada está la partícula al inicio, más se ensancha el paquete.
