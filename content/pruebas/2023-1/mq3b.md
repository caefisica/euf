---
title: Tres afirmaciones sobre el momento angular
topics: [momento-angular, formalismo]
paper: false
---
# pt
Um sistema com momento angular $\hat J$ é descrito pelo Hamiltoniano

$$\hat H=\alpha(\hat J{}_x^2+\hat J{}_y^2)+\beta\hat J{}_z^2,$$

onde $\hat J_x$, $\hat J_y$ e $\hat J_z$ são as componentes cartesianas do momento angular e $\alpha$ e $\beta$ são constantes positivas, com $\beta>\alpha$. Na notação usual, o conjunto dos autoestados comuns a $\hat J{}^2$ e $\hat J_z$ é $\{\ket{j,m}\}$, com $j(j+1)\hbar^2$ e $m\hbar$ como autovalores, respectivamente. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. Os possíveis autovalores de energia do sistema são $[\alpha j(j+1)+(\beta-\alpha)m^2]\hbar^2$.
II. O valor médio de $\hat J_x$ em qualquer um dos autoestados $\ket{j,m}$ é 0.
III. $\hat J{}^2$ e $\hat J_z$ são observáveis compatíveis.

- [x] Todas as afirmações estão corretas
- [ ] Apenas a afirmação I está correta
- [ ] Apenas a afirmação II está correta
- [ ] Apenas a afirmação III está correta
- [ ] Apenas as afirmações I e III estão corretas

# es
Un sistema con momento angular $\hat J$ se describe por el hamiltoniano

$$\hat H=\alpha(\hat J{}_x^2+\hat J{}_y^2)+\beta\hat J{}_z^2,$$

donde $\hat J_x$, $\hat J_y$ y $\hat J_z$ son las componentes cartesianas del momento angular, y $\alpha$ y $\beta$ son constantes positivas, con $\beta>\alpha$. En la notación usual, el conjunto de autoestados comunes a $\hat J{}^2$ y $\hat J_z$ es $\{\ket{j,m}\}$, con autovalores $j(j+1)\hbar^2$ y $m\hbar$, respectivamente. Analiza las tres afirmaciones de abajo sobre ese sistema y elige la alternativa correcta.

I. Los posibles autovalores de energía del sistema son $[\alpha j(j+1)+(\beta-\alpha)m^2]\hbar^2$.
II. El valor medio de $\hat J_x$ en cualquiera de los autoestados $\ket{j,m}$ es 0.
III. $\hat J{}^2$ y $\hat J_z$ son observables compatibles.

- [x] Todas las afirmaciones son correctas
- [ ] Solo la afirmación I es correcta
- [ ] Solo la afirmación II es correcta
- [ ] Solo la afirmación III es correcta
- [ ] Solo las afirmaciones I y III son correctas

# pistas
1. Suma y resta $\alpha\hat J{}_z^2$ para que aparezca $\hat J{}^2$ en el hamiltoniano.
2. Escribe $\hat J_x$ con los operadores $\hat J_+$ y $\hat J_-$. ¿Qué hacen con $m$?
3. El enunciado habla de autoestados comunes a dos observables. ¿Qué dice eso sobre su conmutador?

# errores

1. Faltan la II y la III. $\hat J_x$ cambia $m$ en una unidad, así que su valor medio en $\ket{j,m}$ es cero, y $\hat J{}^2$ conmuta con $\hat J_z$.
2. Faltan la I y la III. Los $\ket{j,m}$ son autoestados comunes de $\hat J{}^2$ y $\hat J_z$, y por eso también de $\hat H$.
3. Faltan la I y la II. $\hat H=\alpha\hat J{}^2+(\beta-\alpha)\hat J{}_z^2$ da esas energías, y el valor medio de $\hat J_x$ es cero.
4. Falta la II. Un valor medio cero no dice que $J_x$ valga siempre cero: los resultados positivos y negativos se compensan.

# solución
**I es verdadera.** Como $\hat J{}_x^2+\hat J{}_y^2=\hat J{}^2-\hat J{}_z^2$,

$$\hat H=\alpha\left(\hat J{}^2-\hat J{}_z^2\right)+\beta\hat J{}_z^2$$

$$\hat H=\alpha\hat J{}^2+(\beta-\alpha)\hat J{}_z^2$$

y al aplicarlo a $\ket{j,m}$ sale la energía $[\alpha j(j+1)+(\beta-\alpha)m^2]\hbar^2$.

**II es verdadera.** $\hat J_x=\frac12(\hat J_++\hat J_-)$ lleva $\ket{j,m}$ a estados con $m+1$ y $m-1$, que son ortogonales a $\ket{j,m}$:

$$\bra{j,m}\hat J_x\ket{j,m}=0$$

**III es verdadera.** $[\hat J{}^2,\hat J_z]=0$. Por eso existe la base común $\{\ket{j,m}\}$.

**Comprobación.** Con $j=\frac12$ y $m=\frac12$, la energía de la fórmula es $\left[\frac34\alpha+\frac14(\beta-\alpha)\right]\hbar^2=\left(\frac12\alpha+\frac14\beta\right)\hbar^2$. Directo del hamiltoniano, cada componente al cuadrado vale $\frac14\hbar^2$, y sale $2\cdot\frac14\alpha+\frac14\beta$: lo mismo.

**Error común.** Creer que un valor medio 0 significa que $J_x$ vale 0. Las mediciones dan valores positivos y negativos que se compensan.
