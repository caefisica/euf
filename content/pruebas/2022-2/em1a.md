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

# errores

1. Reparte el flujo entre las 5 caras y además le sobra un $\pi$. La pregunta pide el flujo por las cinco juntas.
2. Usa la constante de Coulomb, $1/(4\pi\epsilon_0)$. En la ley de Gauss el flujo total es $q/\epsilon_0$, sin $\pi$.
3. Toma bien la mitad del flujo, pero le sobra un $\pi$. El flujo total es $q/\epsilon_0$.
4. Divide $q/\epsilon_0$ entre las 5 caras. La pregunta pide el flujo por las cinco juntas, y solo la mitad del campo entra en el cubo.

# solución
La ley de Gauss dice que el flujo del campo eléctrico por una superficie cerrada es la carga encerrada entre $\epsilon_0$. Aquí la carga está sobre la superficie del cubo, no adentro, así que primero buscamos una superficie que sí la encierre.

**La superficie cerrada.** Pegamos un segundo cubo igual sobre la cara que tiene la carga. Ahora $q$ está en el centro de una caja de $a\times a\times2a$, y el flujo total hacia afuera es

$$\Phi_{\mathrm{total}}=\frac{q}{\epsilon_0}$$

**La cara compartida.** El campo de una carga puntual es radial. Como $q$ está en esa cara, en todos los demás puntos de la cara el campo queda contenido en su plano. Es perpendicular a la normal, $\mathbf E\cdot\hat n=0$, y el flujo por ella es cero.

**El reparto.** Los dos cubos son imagen uno del otro respecto de la cara compartida, y el campo de $q$ tiene esa misma simetría. Por las 5 caras libres de cada cubo sale entonces el mismo flujo $\Phi_E$, y entre los dos suman el total:

$$2\Phi_E=\frac{q}{\epsilon_0}$$

$$\Phi_E=\frac12\cdot\frac{q}{\epsilon_0}=\frac{q}{2\epsilon_0}$$

**Comprobación.** Desde la carga, las 5 caras cubren medio espacio, un ángulo sólido $2\pi$ de los $4\pi$ totales. La fracción es $1/2$, sin importar el valor de $a$.

**Error común.** Dividir $q/\epsilon_0$ entre las 5 caras da $q/(5\epsilon_0)$. La pregunta pide el flujo por las cinco juntas, y solo la mitad del campo entra en el cubo.
