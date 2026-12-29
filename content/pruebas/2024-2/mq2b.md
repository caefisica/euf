---
title: Probabilidades de un mismo estado en dos bases
topics: [formalismo]
paper: true
---
# pt
Sejam $\{\ket{C},\ket{D}\}$ e $\{\ket1,\ket2\}$ duas bases ortonormais do espaço de estados bidimensional de um sistema quântico, com a seguinte transformação entre as bases: $\ket{C}=[\ket1+\ket2]/\sqrt2$ e $\ket{D}=[-\ket1+\ket2]/\sqrt2$. Supondo que, em um dado instante, o sistema esteja no estado **normalizado** $\ket\Psi=c\ket{C}+d\ket{D}$, onde $c$ e $d$ são números reais, as probabilidades de que o sistema se encontre nos estados $\ket{C}$, $\ket{D}$, $\ket1$, e $\ket2$ neste instante são, respectivamente,

- [x] $c^2$, $d^2$, $1/2-cd$, e $1/2+cd$.
- [ ] $c^2$, $d^2$, $1/2+cd$, e $1/2+cd$.
- [ ] $c^2$, $d^2$, $-cd$, e $+cd$.
- [ ] $c^2+d^2$, $c^2+d^2$, $1/2-cd$, e $1/2+cd$.
- [ ] $c^2$, $d^2$, $1/2$, e $1/2$.

# es
Sean $\{\ket{C},\ket{D}\}$ y $\{\ket1,\ket2\}$ dos bases ortonormales del espacio de estados bidimensional de un sistema cuántico, con la siguiente transformación entre las bases: $\ket{C}=[\ket1+\ket2]/\sqrt2$ y $\ket{D}=[-\ket1+\ket2]/\sqrt2$. Si en un instante dado el sistema está en el estado **normalizado** $\ket\Psi=c\ket{C}+d\ket{D}$, donde $c$ y $d$ son números reales, las probabilidades de que el sistema se encuentre en los estados $\ket{C}$, $\ket{D}$, $\ket1$ y $\ket2$ en ese instante son, respectivamente,

- [x] $c^2$, $d^2$, $1/2-cd$ y $1/2+cd$.
- [ ] $c^2$, $d^2$, $1/2+cd$ y $1/2+cd$.
- [ ] $c^2$, $d^2$, $-cd$ y $+cd$.
- [ ] $c^2+d^2$, $c^2+d^2$, $1/2-cd$ y $1/2+cd$.
- [ ] $c^2$, $d^2$, $1/2$ y $1/2$.

# pistas
1. La probabilidad de hallar el sistema en un estado es el módulo al cuadrado de su amplitud en ese estado.
2. Para $\ket1$ y $\ket2$, escribe $\ket\Psi$ en esa base: sustituye $\ket{C}$ y $\ket{D}$.
3. El estado está normalizado: $c^2+d^2=1$.

# errores

1. Las probabilidades de $\ket1$ y $\ket2$ sumarían $1+2cd$, y tienen que sumar 1. La amplitud de $\ket1$ es $(c-d)/\sqrt2$, con signo menos.
2. Deja solo el término cruzado y pierde el $\frac12(c^2+d^2)=\frac12$. Una de las dos probabilidades saldría negativa.
3. Las probabilidades de $\ket C$ y $\ket D$ valdrían 1 cada una, porque $c^2+d^2=1$. Entre las dos tienen que sumar 1.
4. Suma probabilidades en lugar de amplitudes, y así pierde el término de interferencia $cd$.

# solución
En la base $\{\ket{C},\ket{D}\}$ las amplitudes son $c$ y $d$, así que las probabilidades son $c^2$ y $d^2$.

Para la otra base, sustituye $\ket{C}$ y $\ket{D}$:

$$\ket\Psi=c\,\frac{\ket1+\ket2}{\sqrt2}+d\,\frac{-\ket1+\ket2}{\sqrt2}$$

Junta los términos de cada estado:

$$\ket\Psi=\frac{c-d}{\sqrt2}\ket1+\frac{c+d}{\sqrt2}\ket2$$

Cada probabilidad es la amplitud al cuadrado. El estado está normalizado, así que $c^2+d^2=1$:

$$P_1=\frac{(c-d)^2}{2}=\frac{c^2+d^2-2cd}{2}=\frac12-cd$$

$$P_2=\frac{(c+d)^2}{2}=\frac{c^2+d^2+2cd}{2}=\frac12+cd$$

**Comprobación.** $P_1+P_2=1$. Además, si $c=d=1/\sqrt2$, el estado es $\ket2$, y las fórmulas dan $P_1=0$ y $P_2=1$.

**Error común.** Sumar probabilidades en lugar de amplitudes. Así se pierde el término de interferencia $cd$ y queda $1/2$ para los dos estados.
