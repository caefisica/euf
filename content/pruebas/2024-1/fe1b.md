---
title: Un cuarto de las moléculas en un cuarto del volumen
topics: [probabilidad]
paper: false
---
# pt
Considere um gás ideal de $N$ partículas clássicas e indistinguíveis em contato com um reservatório térmico à temperatura $T$ e ocupando um volume $V$. A probabilidade de encontrar $N/4$ moléculas em um volume $V/4$ e as demais moléculas no volume restante é dada por:

- [x] $\dfrac{N!}{\left(\dfrac N4\right)!\left(\dfrac{3N}4\right)!}\left(\dfrac14\right)^{N/4}\left(\dfrac{3}{4}\right)^{3N/4}$
- [ ] $\dfrac{3}{16}$
- [ ] $\left(\dfrac14\right)^{N/4}\left(\dfrac{3}{4}\right)^{3N/4}$
- [ ] $\dfrac{N!}{\left(\dfrac N4\right)!}\left(\dfrac14\right)^{N/4}$
- [ ] $\left(\dfrac14\right)^{N/4}$

# es
Considera un gas ideal de $N$ partículas clásicas e indistinguibles en contacto con un reservorio térmico a la temperatura $T$, que ocupa un volumen $V$. La probabilidad de encontrar $N/4$ moléculas en un volumen $V/4$ y las demás moléculas en el volumen restante es:

# pistas
1. En un gas ideal, cada molécula está en cualquier parte del volumen sin que le importen las demás. ¿Con qué probabilidad está en $V/4$?
2. ¿De cuántas maneras puedes elegir qué moléculas están ahí?
3. Es una distribución binomial.

# solución
Las moléculas no interactúan, así que cada una está en $V/4$ con probabilidad $p=1/4$ y en el resto con probabilidad $1-p=3/4$. La temperatura no influye.

Son $N$ ensayos independientes, y queremos $n=N/4$ éxitos:

$$P=\binom{N}{n}p^n(1-p)^{N-n}$$

$$P=\frac{N!}{\left(\frac N4\right)!\left(\frac{3N}4\right)!}\left(\frac14\right)^{N/4}\left(\frac{3}{4}\right)^{3N/4}$$

**Comprobación.** Con $N=4$ se busca una sola molécula en $V/4$. Hay cuatro maneras de elegirla, y la fórmula da $4\cdot\frac14\cdot\frac{27}{64}=\frac{27}{64}$.

**Error común.** Quitar el factor combinatorio porque las partículas son indistinguibles. El factor $1/N!$ del conteo de Gibbs aparece en el numerador y en el denominador de la probabilidad, y se cancela.
