---
title: Carga en un vértice del cubo
topics: [electrostatica]
paper: false
---
# pt
Uma carga pontual $q$ é colocada em um dos vértices de um cubo de aresta $a$. Qual é o fluxo $\Phi_E$ de campo elétrico através de todas as faces do cubo que não incluem o vértice no qual a carga está localizada?

- [x] $\Phi_E=\dfrac{q}{8\epsilon_0}$
- [ ] $\Phi_E=\dfrac{q}{2\pi\epsilon_0}$
- [ ] $\Phi_E=\dfrac{q}{4\pi\epsilon_0}$
- [ ] $\Phi_E=\dfrac{q}{12\epsilon_0}$
- [ ] $\Phi_E=\dfrac{q}{3\epsilon_0}$

# es
Se coloca una carga puntual $q$ en uno de los vértices de un cubo de arista $a$. ¿Cuál es el flujo $\Phi_E$ del campo eléctrico a través de todas las caras del cubo que no contienen el vértice donde está la carga?

# pistas
1. ¿Cuántos cubos iguales hacen falta alrededor de la carga para que quede en el centro de un cubo mayor?
2. ¿Qué dirección tiene el campo en los puntos de las tres caras que tocan la carga? ¿Cuánto flujo las atraviesa?

# errores

1. Le sobra un $\pi$: el flujo total es $q/\epsilon_0$. Además, solo un octavo del campo entra en el cubo, no la mitad.
2. Usa la constante de Coulomb, $1/(4\pi\epsilon_0)$. En la ley de Gauss el flujo total es $q/\epsilon_0$, sin $\pi$.
3. Es el flujo de solo dos caras. Son tres las que no tocan el vértice, y por cada una pasa $q/(24\epsilon_0)$.
4. Reparte todo el flujo entre las tres caras. Pero solo un octavo del campo entra en el cubo, y se pide el flujo por las tres juntas.

# solución
La ley de Gauss dice que el flujo del campo eléctrico por una superficie cerrada es la carga encerrada entre $\epsilon_0$. La carga está en un vértice, no dentro del cubo, así que primero buscamos una superficie que sí la encierre.

**La superficie cerrada.** Juntamos cubos iguales alrededor del vértice hasta rodear la carga. Caben 2 a lo largo de cada una de las tres direcciones, es decir $2\times2\times2=8$. Forman un cubo de arista $2a$ con $q$ en su centro, y el flujo total que sale es

$$\Phi_{\mathrm{total}}=\frac{q}{\epsilon_0}$$

**Las caras que tocan la carga.** El campo de una carga puntual es radial. En las tres caras del cubo original que contienen el vértice con $q$, el campo queda en el plano de la cara. Es perpendicular a la normal, $\mathbf E\cdot\hat n=0$, y el flujo por ellas es cero.

**El reparto.** Los 8 cubos ocupan posiciones equivalentes alrededor de $q$, así que a cada uno le toca la octava parte del flujo. Toda esa parte sale por las tres caras que no contienen el vértice:

$$\Phi_E=\frac18\cdot\frac{q}{\epsilon_0}=\frac{q}{8\epsilon_0}$$

**Comprobación.** El cubo grande tiene 6 caras, cada una formada por 4 cuadrados de lado $a$: son 24. Por cada uno pasa $q/(24\epsilon_0)$, y tres suman $q/(8\epsilon_0)$.
