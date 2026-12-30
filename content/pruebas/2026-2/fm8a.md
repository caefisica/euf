---
title: Sistema en el que dos eventos son simultáneos
topics: [relatividad]
paper: true
---
# pt
Dois eventos ocorrem no eixo $x$ de um referencial inercial $S$: o primeiro em $x_1=0$ e $t_1=0$; o segundo em $x_2=500\un{m}$ e $t_2=1\un{\mu s}$. Considere $c\times1\un{\mu s}=300\un{m}$. A velocidade do referencial inercial $S'$, que se move ao longo do eixo $x$ e no qual os dois eventos são simultâneos, e a distância entre os eventos medida em $S'$ são, respectivamente,

- [x] $0{,}60c$ e $400\un{m}$.
- [ ] $0{,}80c$ e $500\un{m}$.
- [ ] $0{,}80c$ e $625\un{m}$.
- [ ] $0{,}60c$ e $500\un{m}$.
- [ ] $0{,}80c$ e $300\un{m}$.

# es
Dos eventos ocurren en el eje $x$ de un marco inercial $S$: el primero en $x_1=0$ y $t_1=0$; el segundo en $x_2=500\un{m}$ y $t_2=1\un{\mu s}$. Considera $c\times1\un{\mu s}=300\un{m}$. La velocidad del marco inercial $S'$, que se mueve a lo largo del eje $x$ y en el que los dos eventos son simultáneos, y la distancia entre los eventos medida en $S'$ son, respectivamente,

- [x] $0{,}60c$ y $400\un{m}$.
- [ ] $0{,}80c$ y $500\un{m}$.
- [ ] $0{,}80c$ y $625\un{m}$.
- [ ] $0{,}60c$ y $500\un{m}$.
- [ ] $0{,}80c$ y $300\un{m}$.

# pistas
1. Escribe la transformación de Lorentz para el tiempo entre los eventos, $\Delta t'$.
2. Simultáneos en $S'$ quiere decir $\Delta t'=0$. ¿Qué velocidad lo cumple?
3. Para la distancia puedes usar el intervalo: $(\Delta x)^2-(c\Delta t)^2$ vale lo mismo en los dos marcos.

# errores
1. Con $0{,}80c$, $\Delta t'$ es negativo: el segundo evento ocurriría antes que el primero en $S'$. Además, la distancia no puede quedar igual.
2. $0{,}80$ es $1/\gamma$ para la velocidad correcta, no la velocidad. $625\un{m}$ sale de multiplicar por $\gamma$ sin restar $v\Delta t$.
3. La velocidad es correcta, pero la distancia entre los eventos cambia de un marco a otro.
4. Con $0{,}80c$ los eventos no son simultáneos. $300\un{m}$ es $c\Delta t$ en $S$, no una distancia en $S'$.

# solución
Las separaciones entre los eventos en $S$ son $\Delta x=500\un{m}$ y $c\Delta t=300\un{m}$. Las pasamos a $S'$ con la transformación de Lorentz.

**Condición de simultaneidad.** El tiempo entre los eventos en $S'$ es

$$\Delta t'=\gamma\left(\Delta t-\frac{v\,\Delta x}{c^2}\right)=0$$

El paréntesis tiene que ser cero:

$$\frac vc=\frac{c\,\Delta t}{\Delta x}=\frac{300}{500}=0{,}60$$

**Factor de Lorentz.**

$$\gamma=\frac{1}{\sqrt{1-0{,}36}}=\frac{1}{0{,}80}=1{,}25$$

**Distancia en $S'$.** Con $v\Delta t=0{,}60\cdot300\un{m}=180\un{m}$:

$$\Delta x'=\gamma(\Delta x-v\,\Delta t)=1{,}25\,(500\un{m}-180\un{m})=400\un{m}$$

**Comprobación.** El intervalo no cambia entre marcos: en $S$ es $500^2-300^2=160\,000=400^2$, y en $S'$, con $\Delta t'=0$, es $(\Delta x')^2$. Da los mismos $400\un{m}$.
