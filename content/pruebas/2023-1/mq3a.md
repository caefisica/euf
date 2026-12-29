---
title: Hamiltoniano con dos constantes y momento angular
topics: [momento-angular, formalismo]
paper: false
---
# pt
Um sistema com momento angular $\hat J$ é descrito pelo Hamiltoniano

$$\hat H=\alpha(\hat J{}_x^2+\hat J{}_y^2)+\beta\hat J{}_z^2,$$

onde $\hat J_x$, $\hat J_y$ e $\hat J_z$ são as componentes cartesianas do momento angular e $\alpha$ e $\beta$ são constantes positivas, com $\beta>\alpha$. Na notação usual, o conjunto dos autoestados comuns a $\hat J{}^2$ e $\hat J_z$ é $\{\ket{j,m}\}$, com $j(j+1)\hbar^2$ e $m\hbar$ como autovalores, respectivamente. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. Os possíveis autovalores de energia do sistema são $[\alpha j(j+1)+(\beta-\alpha)m^2]\hbar^2$.
II. O valor médio de $\hat J_x$ no autoestado com maior energia é 0.
III. $\hat J_x$ e $\hat J_z$ são observáveis compatíveis.

- [x] Apenas as afirmações I e II estão corretas
- [ ] Apenas a afirmação I está correta
- [ ] Apenas a afirmação II está correta
- [ ] Apenas a afirmação III está correta
- [ ] Apenas as afirmações II e III estão corretas

# es
Un sistema con momento angular $\hat J$ se describe por el hamiltoniano

$$\hat H=\alpha(\hat J{}_x^2+\hat J{}_y^2)+\beta\hat J{}_z^2,$$

donde $\hat J_x$, $\hat J_y$ y $\hat J_z$ son las componentes cartesianas del momento angular, y $\alpha$ y $\beta$ son constantes positivas, con $\beta>\alpha$. En la notación usual, el conjunto de autoestados comunes a $\hat J{}^2$ y $\hat J_z$ es $\{\ket{j,m}\}$, con autovalores $j(j+1)\hbar^2$ y $m\hbar$, respectivamente. Analiza las tres afirmaciones de abajo sobre ese sistema y elige la alternativa correcta.

I. Los posibles autovalores de energía del sistema son $[\alpha j(j+1)+(\beta-\alpha)m^2]\hbar^2$.
II. El valor medio de $\hat J_x$ en el autoestado con mayor energía es 0.
III. $\hat J_x$ y $\hat J_z$ son observables compatibles.

- [x] Solo las afirmaciones I y II son correctas
- [ ] Solo la afirmación I es correcta
- [ ] Solo la afirmación II es correcta
- [ ] Solo la afirmación III es correcta
- [ ] Solo las afirmaciones II y III son correctas

# pistas
1. Escribe $\hat J{}_x^2+\hat J{}_y^2$ usando $\hat J{}^2$ y $\hat J_z$.
2. $\hat J_x$ es una combinación de $\hat J_+$ y $\hat J_-$, que cambian $m$ en una unidad.
3. Dos observables son compatibles cuando su conmutador es cero.

# errores

1. Falta la II. En cualquier $\ket{j,m}$ el valor medio de $\hat J_x$ es cero, también en los de mayor energía.
2. Falta la I. Como $\hat J{}_x^2+\hat J{}_y^2=\hat J{}^2-\hat J{}_z^2$, los $\ket{j,m}$ son autoestados de $\hat H$ con esas energías.
3. La III es falsa. $[\hat J_z,\hat J_x]=i\hbar\hat J_y$, que no es cero.
4. La III es falsa, porque $\hat J_x$ y $\hat J_z$ no conmutan. Además, falta la I.

# solución
**I es verdadera.** Como $\hat J{}_x^2+\hat J{}_y^2=\hat J{}^2-\hat J{}_z^2$,

$$\hat H=\alpha\left(\hat J{}^2-\hat J{}_z^2\right)+\beta\hat J{}_z^2$$

$$\hat H=\alpha\hat J{}^2+(\beta-\alpha)\hat J{}_z^2$$

Los estados $\ket{j,m}$ son autoestados, con energía $[\alpha j(j+1)+(\beta-\alpha)m^2]\hbar^2$.

**II es verdadera.** Con $\beta>\alpha$, la energía crece con $m^2$, y la mayor para un $j$ dado está en $m=\pm j$. El operador $\hat J_x=\frac12(\hat J_++\hat J_-)$ lleva $\ket{j,m}$ a estados con $m+1$ y $m-1$, que son ortogonales a $\ket{j,m}$:

$$\bra{j,m}\hat J_x\ket{j,m}=0$$

**III es falsa.** Dos observables son compatibles si conmutan. Aquí el conmutador no es cero:

$$[\hat J_z,\hat J_x]=i\hbar\hat J_y$$

**Comprobación.** Con $\alpha=\beta$ la energía queda $\alpha j(j+1)\hbar^2$, igual que para $\hat H=\alpha\hat J{}^2$.

**Un detalle del enunciado.** Los estados $m=j$ y $m=-j$ tienen la misma energía, así que no hay un solo autoestado con la mayor energía. La II se lee para los estados $\ket{j,\pm j}$. Si $j\ge1$, también vale para cualquier mezcla de los dos, porque sus $m$ difieren en más de una unidad. Con $j=\frac12$, una mezcla sí puede dar un valor medio distinto de 0.
