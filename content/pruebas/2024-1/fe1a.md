---
title: Un tercio de las moléculas en un tercio del volumen
topics: [probabilidad]
paper: false
---
# pt
Considere um gás ideal de $N$ partículas clássicas e indistinguíveis em contato com um reservatório térmico à temperatura $T$ e ocupando um volume $V$. A probabilidade de encontrar $N/3$ moléculas em um volume $V/3$ e as demais moléculas no volume restante é dada por:

- [x] $\dfrac{N!}{\left(\dfrac N3\right)!\left(\dfrac{2N}3\right)!}\left(\dfrac13\right)^{N/3}\left(\dfrac{2}{3}\right)^{2N/3}$
- [ ] $\dfrac{2}{9}$
- [ ] $\left(\dfrac13\right)^{N/3}\left(\dfrac{2}{3}\right)^{2N/3}$
- [ ] $\dfrac{N!}{\left(\dfrac N3\right)!}\left(\dfrac13\right)^{N/3}$
- [ ] $\left(\dfrac13\right)^{N/3}$

# es
Considera un gas ideal de $N$ partículas clásicas e indistinguibles en contacto con un reservorio térmico a la temperatura $T$, que ocupa un volumen $V$. La probabilidad de encontrar $N/3$ moléculas en un volumen $V/3$ y las demás moléculas en el volumen restante es:

# pistas
1. En un gas ideal, cada molécula está en cualquier parte del volumen sin que le importen las demás. ¿Con qué probabilidad está en $V/3$?
2. ¿De cuántas maneras puedes elegir qué moléculas están ahí?
3. Es una distribución binomial.

# solución
Las moléculas no interactúan, así que cada una está en $V/3$ con probabilidad $p=1/3$ y en el resto con probabilidad $1-p=2/3$. La temperatura no influye.

Son $N$ ensayos independientes, y queremos $n=N/3$ éxitos:

$$P=\binom{N}{n}p^n(1-p)^{N-n}$$

$$P=\frac{N!}{\left(\frac N3\right)!\left(\frac{2N}3\right)!}\left(\frac13\right)^{N/3}\left(\frac{2}{3}\right)^{2N/3}$$

**Comprobación.** Con $N=3$ se busca una sola molécula en $V/3$. Hay tres maneras de elegirla, y la fórmula da $3\cdot\frac13\cdot\frac49=\frac49$.

**Error común.** Quitar el factor combinatorio porque las partículas son indistinguibles. El factor $1/N!$ del conteo de Gibbs aparece en el numerador y en el denominador de la probabilidad, y se cancela.
