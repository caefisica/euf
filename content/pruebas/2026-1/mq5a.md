---
title: Elemento de matriz del momento lineal entre dos autoestados
topics: [formalismo]
paper: false
---
# pt
Sejam $\ket a$ e $\ket b$ autoestados do operador momentum linear $\hat p$ com autovalores $a$ e $b$, respectivamente, com $a\ne b$. Qual é o valor de $\langle a|\hat p|b\rangle$?

- [x] $0$
- [ ] $a$
- [ ] $b$
- [ ] $|ab|$
- [ ] $|ab|^{1/2}$

# es
Sean $\ket a$ y $\ket b$ autoestados del operador momento lineal $\hat p$ con autovalores $a$ y $b$, respectivamente, con $a\ne b$. ¿Cuánto vale $\langle a|\hat p|b\rangle$?

# pistas
1. ¿Qué resulta de aplicar $\hat p$ sobre $\ket b$?
2. $\hat p$ es hermítico. ¿Cómo son entre sí sus autoestados con autovalores distintos?

# errores
1. Aplica $\hat p$ hacia la izquierda y olvida el producto que queda, $\langle a|b\rangle$, que es cero si $a\ne b$.
2. Aplica $\hat p$ a $\ket b$ y olvida el producto que queda, $\langle a|b\rangle$, que es cero si $a\ne b$.
3. Multiplica los dos autovalores, pero $\hat p$ actúa una sola vez. Además, $|ab|$ tiene unidades de momento al cuadrado.
4. Mezcla los dos autovalores en una media. Si $\hat p$ actúa hacia un lado sale $a\langle a|b\rangle$ y hacia el otro $b\langle a|b\rangle$: solo coinciden si $\langle a|b\rangle=0$.

# solución
Como $\ket b$ es autoestado, $\hat p\ket b=b\ket b$. Entonces

$$\langle a|\hat p|b\rangle=b\,\langle a|b\rangle$$

Los autoestados de un operador hermítico con autovalores distintos son ortogonales. Con $a\ne b$, $\langle a|b\rangle=0$ y el elemento de matriz es cero.

**Comprobación.** Si $\hat p$ actúa hacia la izquierda, sale $a\,\langle a|b\rangle$. Las dos formas deben coincidir: $(a-b)\langle a|b\rangle=0$. Como $a\ne b$, otra vez $\langle a|b\rangle=0$.

**Para recordar.** El espectro es continuo y la normalización es $\langle a|b\rangle=\delta(a-b)$, que vale cero si $a\ne b$. En su propia base, un operador es diagonal.

**Error común.** Responder $b$: es olvidar el producto $\langle a|b\rangle$ que queda después de aplicar el operador.
