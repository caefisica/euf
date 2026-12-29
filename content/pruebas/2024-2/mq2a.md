---
title: Probabilidades de un mismo estado en dos bases
topics: [formalismo]
paper: true
---
# pt
Sejam $\{\ket{A},\ket{B}\}$ e $\{\ket1,\ket2\}$ duas bases ortonormais do espaço de estados bidimensional de um sistema quântico, com a seguinte transformação entre as bases: $\ket{A}=[\ket1+\ket2]/\sqrt2$ e $\ket{B}=[-\ket1+\ket2]/\sqrt2$. Supondo que, em um dado instante, o sistema esteja no estado **normalizado** $\ket\Psi=a\ket{A}+b\ket{B}$, onde $a$ e $b$ são números reais, as probabilidades de que o sistema se encontre nos estados $\ket{A}$, $\ket{B}$, $\ket1$, e $\ket2$ neste instante são, respectivamente,

- [x] $a^2$, $b^2$, $1/2-ab$, e $1/2+ab$.
- [ ] $a^2$, $b^2$, $1/2+ab$, e $1/2+ab$.
- [ ] $a^2$, $b^2$, $-ab$, e $+ab$.
- [ ] $a^2+b^2$, $a^2+b^2$, $1/2-ab$, e $1/2+ab$.
- [ ] $a^2$, $b^2$, $1/2$, e $1/2$.

# es
Sean $\{\ket{A},\ket{B}\}$ y $\{\ket1,\ket2\}$ dos bases ortonormales del espacio de estados bidimensional de un sistema cuántico, con la siguiente transformación entre las bases: $\ket{A}=[\ket1+\ket2]/\sqrt2$ y $\ket{B}=[-\ket1+\ket2]/\sqrt2$. Si en un instante dado el sistema está en el estado **normalizado** $\ket\Psi=a\ket{A}+b\ket{B}$, donde $a$ y $b$ son números reales, las probabilidades de que el sistema se encuentre en los estados $\ket{A}$, $\ket{B}$, $\ket1$ y $\ket2$ en ese instante son, respectivamente,

- [x] $a^2$, $b^2$, $1/2-ab$ y $1/2+ab$.
- [ ] $a^2$, $b^2$, $1/2+ab$ y $1/2+ab$.
- [ ] $a^2$, $b^2$, $-ab$ y $+ab$.
- [ ] $a^2+b^2$, $a^2+b^2$, $1/2-ab$ y $1/2+ab$.
- [ ] $a^2$, $b^2$, $1/2$ y $1/2$.

# pistas
1. La probabilidad de hallar el sistema en un estado es el módulo al cuadrado de su amplitud en ese estado.
2. Para $\ket1$ y $\ket2$, escribe $\ket\Psi$ en esa base: sustituye $\ket{A}$ y $\ket{B}$.
3. El estado está normalizado: $a^2+b^2=1$.

# errores

1. Las probabilidades de $\ket1$ y $\ket2$ sumarían $1+2ab$, y tienen que sumar 1. La amplitud de $\ket1$ es $(a-b)/\sqrt2$, con signo menos.
2. Deja solo el término cruzado y pierde el $\frac12(a^2+b^2)=\frac12$. Una de las dos probabilidades saldría negativa.
3. Las probabilidades de $\ket A$ y $\ket B$ valdrían 1 cada una, porque $a^2+b^2=1$. Entre las dos tienen que sumar 1.
4. Suma probabilidades en lugar de amplitudes, y así pierde el término de interferencia $ab$.

# solución
En la base $\{\ket{A},\ket{B}\}$ las amplitudes son $a$ y $b$, así que las probabilidades son $a^2$ y $b^2$.

Para la otra base, sustituye $\ket{A}$ y $\ket{B}$:

$$\ket\Psi=a\,\frac{\ket1+\ket2}{\sqrt2}+b\,\frac{-\ket1+\ket2}{\sqrt2}$$

Junta los términos de cada estado:

$$\ket\Psi=\frac{a-b}{\sqrt2}\ket1+\frac{a+b}{\sqrt2}\ket2$$

Cada probabilidad es la amplitud al cuadrado. El estado está normalizado, así que $a^2+b^2=1$:

$$P_1=\frac{(a-b)^2}{2}=\frac{a^2+b^2-2ab}{2}=\frac12-ab$$

$$P_2=\frac{(a+b)^2}{2}=\frac{a^2+b^2+2ab}{2}=\frac12+ab$$

**Comprobación.** $P_1+P_2=1$. Además, si $a=b=1/\sqrt2$, el estado es $\ket2$, y las fórmulas dan $P_1=0$ y $P_2=1$.

**Error común.** Sumar probabilidades en lugar de amplitudes. Así se pierde el término de interferencia $ab$ y queda $1/2$ para los dos estados.
