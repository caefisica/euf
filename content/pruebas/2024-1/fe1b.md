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

# errores

1. Multiplica $\frac14\cdot\frac34$, como si hubiera una sola molécula en cada parte. El resultado tiene que depender de $N$.
2. Es la probabilidad de que un grupo concreto de $N/4$ moléculas esté en $V/4$. Falta contar todas las maneras de elegir ese grupo.
3. Olvida las otras $3N/4$ moléculas: falta su probabilidad, $(3/4)^{3N/4}$, y el factorial que evita contar sus órdenes.
4. Solo exige que un grupo concreto de $N/4$ moléculas esté en $V/4$. No pide que las demás estén fuera ni cuenta las maneras de elegirlo.

# solución
**Una molécula.** En un gas ideal la energía no depende de la posición, así que cada molécula está en cualquier punto del recipiente con la misma probabilidad. La de estar en una región es el volumen de la región entre el total:

$$p=\frac{V/4}{V}=\frac14\qquad 1-p=\frac34$$

La temperatura solo afecta las velocidades, y no influye.

**Las $N$ moléculas.** No interactúan, así que sus posiciones son independientes. La probabilidad de que $n$ moléculas elegidas estén en $V/4$ y las otras $N-n$ en el resto es el producto $p^n(1-p)^{N-n}$.

**Cuántas elecciones hay.** No importa cuáles son las $n$ moléculas. Hay $\binom Nn=\frac{N!}{n!\,(N-n)!}$ maneras de elegirlas, y todas tienen la misma probabilidad:

$$P=\binom{N}{n}p^n(1-p)^{N-n}$$

**Reemplazo.** Con $n=\frac N4$ quedan $N-n=\frac{3N}4$ en el resto:

$$P=\frac{N!}{\left(\frac N4\right)!\left(\frac{3N}4\right)!}\left(\frac14\right)^{N/4}\left(\frac{3}{4}\right)^{3N/4}$$

**Comprobación.** Con $N=4$ se busca una sola molécula en $V/4$. Hay cuatro maneras de elegirla, y la fórmula da $4\cdot\frac14\cdot\frac{27}{64}=\frac{27}{64}$.

**Error común.** Quitar el factor combinatorio porque las partículas son indistinguibles. El factor $1/N!$ del conteo de Gibbs aparece en el numerador y en el denominador de la probabilidad, y se cancela.
