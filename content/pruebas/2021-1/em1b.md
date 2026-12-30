---
title: Reparto de una carga para la mayor repulsión
topics: [electrostatica]
paper: false
---
# pt
Uma certa quantidade de carga $-Q$ é dividida em duas partes, $-q$ e $-Q+q$, as quais são em seguida afastadas por uma distância $d$. Qual é a relação entre $-q$ e a carga inicial $-Q$ para que a repulsão eletrostática entre as duas partes seja máxima?

- [x] $-q=-\dfrac{Q}{2}$
- [ ] $-q=-\dfrac{Q}{4}$
- [ ] $-q=-\ln(\lvert Q\rvert+1)$
- [ ] $-q=-\ln(2)Q$
- [ ] $-q=-\dfrac{\ln(2)}{2}Q$

# es
Una cantidad de carga $-Q$ se divide en dos partes, $-q$ y $-Q+q$, que luego se separan una distancia $d$. ¿Qué relación debe haber entre $-q$ y la carga inicial $-Q$ para que la repulsión electrostática entre las dos partes sea máxima?

# pistas
1. Escribe la fuerza de Coulomb entre las dos partes. ¿Qué pasa con los signos al multiplicar dos cargas negativas?
2. Solo cambia el producto $(-q)(-Q+q)=q(Q-q)$. Busca su máximo como función de $q$.

# errores

1. El producto $q(Q-q)$ vale $\frac3{16}Q^2$, menos que el $\frac14Q^2$ del reparto por igual.
2. No es una carga: dentro del logaritmo se suma $\lvert Q\rvert$, que tiene unidades, con un número.
3. $\ln2\approx0{,}69$ es un reparto desigual. El producto $q(Q-q)$ baja a $0{,}21Q^2$, y su máximo es $0{,}25Q^2$.
4. $\frac{\ln2}2\approx0{,}35$ es un reparto desigual. El producto $q(Q-q)$ baja a $0{,}23Q^2$, y su máximo es $0{,}25Q^2$.

# solución
**La fuerza.** Las dos partes están a la distancia $d$. Se tratan como cargas puntuales y se usa la ley de Coulomb:

$$F(q)=\frac1{4\pi\epsilon_0}\,\frac{(-q)(-Q+q)}{d^2}=\frac1{4\pi\epsilon_0}\,\frac{qQ-q^2}{d^2}$$

El producto de dos cargas negativas es positivo: las partes se repelen, igual que si fueran positivas.

**El máximo.** $Q$ y $d$ están fijos y solo cambia $q$. En el máximo la derivada se anula:

$$\frac{\dd F}{\dd q}=\frac1{4\pi\epsilon_0d^2}\,(Q-2q)=0\quad\Rightarrow\quad q=\frac Q2$$

La segunda derivada es proporcional a $-2$, negativa, así que es un máximo y no un mínimo.

La parte vale $-q=-\frac Q2$: la repulsión es máxima cuando la carga se divide en dos partes iguales.

**Comprobación.** Con $q=\frac Q2$ el producto $q(Q-q)$ vale $\frac{Q^2}4=\frac{4Q^2}{16}$. Con $q=\frac Q4$ vale $\frac Q4\cdot\frac{3Q}4=\frac{3Q^2}{16}$, que es menor. Con $q=0$ o $q=Q$ una de las partes no tiene carga y no hay repulsión.

**Atajo.** Las dos partes son intercambiables: cambiar $q$ por $Q-q$ no altera la fuerza. La función es una parábola simétrica, y su máximo está en el centro, $\frac Q2$.
