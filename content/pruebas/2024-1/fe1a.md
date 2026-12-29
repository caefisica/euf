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

# errores

1. Multiplica $\frac13\cdot\frac23$, como si hubiera una sola molécula en cada parte. El resultado tiene que depender de $N$.
2. Es la probabilidad de que un grupo concreto de $N/3$ moléculas esté en $V/3$. Falta contar todas las maneras de elegir ese grupo.
3. Olvida las otras $2N/3$ moléculas: falta su probabilidad, $(2/3)^{2N/3}$, y el factorial que evita contar sus órdenes.
4. Solo exige que un grupo concreto de $N/3$ moléculas esté en $V/3$. No pide que las demás estén fuera ni cuenta las maneras de elegirlo.

# solución
**Una molécula.** En un gas ideal la energía no depende de la posición, así que cada molécula está en cualquier punto del recipiente con la misma probabilidad. La de estar en una región es el volumen de la región entre el total:

$$p=\frac{V/3}{V}=\frac13\qquad 1-p=\frac23$$

La temperatura solo afecta las velocidades, y no influye.

**Las $N$ moléculas.** No interactúan, así que sus posiciones son independientes. La probabilidad de que $n$ moléculas elegidas estén en $V/3$ y las otras $N-n$ en el resto es el producto $p^n(1-p)^{N-n}$.

**Cuántas elecciones hay.** No importa cuáles son las $n$ moléculas. Hay $\binom Nn=\frac{N!}{n!\,(N-n)!}$ maneras de elegirlas, y todas tienen la misma probabilidad:

$$P=\binom{N}{n}p^n(1-p)^{N-n}$$

**Reemplazo.** Con $n=\frac N3$ quedan $N-n=\frac{2N}3$ en el resto:

$$P=\frac{N!}{\left(\frac N3\right)!\left(\frac{2N}3\right)!}\left(\frac13\right)^{N/3}\left(\frac{2}{3}\right)^{2N/3}$$

**Comprobación.** Con $N=3$ se busca una sola molécula en $V/3$. Hay tres maneras de elegirla, y la fórmula da $3\cdot\frac13\cdot\frac49=\frac49$.

**Error común.** Quitar el factor combinatorio porque las partículas son indistinguibles. El factor $1/N!$ del conteo de Gibbs aparece en el numerador y en el denominador de la probabilidad, y se cancela.
