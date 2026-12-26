---
title: Carga en el centro de una cara del cubo
topics: [electrostatica]
paper: false
---
# pt
Uma carga pontual $q$ é colocada no centro de uma das faces de um cubo de aresta $a$. Qual é o fluxo $\Phi_E$ de campo elétrico através de todas as outras 5 faces do cubo?

- [x] $\Phi_E=\dfrac{q}{2\epsilon_0}$
- [ ] $\Phi_E=\dfrac{q}{5\pi\epsilon_0}$
- [ ] $\Phi_E=\dfrac{q}{4\pi\epsilon_0}$
- [ ] $\Phi_E=\dfrac{q}{2\pi\epsilon_0}$
- [ ] $\Phi_E=\dfrac{q}{5\epsilon_0}$

# es
Se coloca una carga puntual $q$ en el centro de una de las caras de un cubo de arista $a$. ¿Cuál es el flujo $\Phi_E$ del campo eléctrico a través de las otras 5 caras del cubo?

# pistas
1. La ley de Gauss es cómoda cuando la carga está dentro de la superficie. Agrega otro cubo igual para que quede dentro.
2. ¿Qué dirección tiene el campo de la carga en los puntos de la cara que la contiene? ¿Cuánto flujo la atraviesa?
3. El plano de esa cara divide el espacio en dos mitades iguales.

# solución
Pegamos un segundo cubo igual sobre la cara que tiene la carga. Ahora $q$ está en el centro de una caja cerrada, y el flujo total hacia afuera es $q/\epsilon_0$.

Por simetría, la mitad sale por cada cubo. En la cara compartida el campo de $q$ está contenido en el plano de la cara, así que no la atraviesa. Todo el flujo de cada mitad sale por las otras 5 caras:

$$\Phi_E=\frac12\cdot\frac{q}{\epsilon_0}=\frac{q}{2\epsilon_0}$$

**Comprobación.** Desde la carga, las 5 caras cubren medio espacio, un ángulo sólido $2\pi$ de los $4\pi$ totales. La fracción es $1/2$, sin importar el valor de $a$.

**Error común.** Dividir $q/\epsilon_0$ entre las 5 caras da $q/(5\epsilon_0)$. La pregunta pide el flujo por las cinco juntas, y solo la mitad del campo entra en el cubo.
