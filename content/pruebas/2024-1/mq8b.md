---
title: Tiempo para que un espín vuelva a su estado inicial
topics: [evolucion, momento-angular]
paper: false
---
# pt
Considere uma partícula de spin $1/2$ sob a ação de um campo magnético estático e uniforme, cuja orientação define a direção $x$. Os demais graus de liberdade podem ser considerados “congelados” em um estado quântico definido, de forma que o hamiltoniano relevante envolve apenas a interação do spin com o campo magnético, podendo ser escrito como

$$H=\omega\hat S_x,$$

em que $\hat S_x$ é a componente $x$ do operador de spin e $\omega=Bgq/2m$, sendo $q$ a carga da partícula, $m$ a sua massa, $g$ o seu fator giromagnético e $B$ a intensidade do campo magnético aplicado. Se no tempo $t=0$ o sistema está em um estado $\ket{\psi(0)}$ com spin para baixo, ou seja $\hat S_z\ket{\psi(0)}=-\hbar/2\ket{\psi(0)}$, qual é o tempo mínimo posterior para que o sistema volte a esse estado inicial?

- [x] $2\pi/\omega$
- [ ] $\pi/\omega$
- [ ] $\infty$
- [ ] $\pi/2\omega$
- [ ] $\pi/4\omega$

# es
Considera una partícula de espín $1/2$ bajo la acción de un campo magnético estático y uniforme, cuya orientación define la dirección $x$. Los demás grados de libertad se pueden considerar “congelados” en un estado cuántico definido, de modo que el hamiltoniano relevante solo incluye la interacción del espín con el campo magnético y se puede escribir como

$$H=\omega\hat S_x,$$

donde $\hat S_x$ es la componente $x$ del operador de espín y $\omega=Bgq/2m$, con $q$ la carga de la partícula, $m$ su masa, $g$ su factor giromagnético y $B$ la intensidad del campo magnético aplicado. Si en el instante $t=0$ el sistema está en un estado $\ket{\psi(0)}$ con el espín hacia abajo, es decir, $\hat S_z\ket{\psi(0)}=-\hbar/2\ket{\psi(0)}$, ¿cuál es el tiempo mínimo para que el sistema vuelva a ese estado inicial?

# pistas
1. Piensa en la precesión: el espín gira alrededor del campo. ¿Con qué frecuencia angular?
2. Salir de $-z$ y regresar a $-z$ es girar cierto ángulo alrededor de $x$. ¿Cuánto?
3. Para el cálculo completo, escribe el estado inicial en la base de $S_x$ y agrega la fase $\ee^{-iEt/\hbar}$ a cada parte.

# errores

1. En ese tiempo, el espín da media vuelta y apunta hacia arriba. Falta la otra media para volver al estado inicial.
2. El espín gira alrededor del campo con frecuencia $\omega$, así que su movimiento es periódico y sí vuelve.
3. En ese tiempo, el espín gira solo $90°$. Para volver al inicio necesita $360°$.
4. En ese tiempo, el espín gira solo $45°$. Para volver al inicio necesita $360°$.

# solución
$H$ no depende del tiempo, así que el estado evoluciona con $U(t)=\ee^{-iHt/\hbar}$. Escribimos $\hat S_x=\frac\hbar2\sigma_x$, con $\sigma_x$ la matriz de Pauli:

$$U(t)=\ee^{-i\theta\sigma_x},\qquad\theta=\frac{\omega t}{2}$$

**Exponencial.** Como $\sigma_x^2=1$, en la serie de la exponencial las potencias pares dan $1$ y las impares, $\sigma_x$. Las pares suman el coseno y las impares, el seno:

$$U(t)=\cos\frac{\omega t}{2}-i\sigma_x\sen\frac{\omega t}{2}$$

**Estado.** $\sigma_x$ intercambia los dos estados de $\hat S_z$. Entonces

$$\ket{\psi(t)}=\cos\frac{\omega t}{2}\ket{\mathord{\downarrow}}-i\sen\frac{\omega t}{2}\ket{\mathord{\uparrow}}$$

El sistema vuelve al estado inicial cuando el seno se anula otra vez:

$$\frac{\omega t}{2}=\pi\quad\Rightarrow\quad t=\frac{2\pi}\omega$$

En ese instante $\ket{\psi}=-\ket{\mathord{\downarrow}}$. El signo es una fase global: el estado físico es el mismo.

**Comprobación.** El espín medio gira alrededor de $x$ con frecuencia angular $\omega$. Volver al inicio es una vuelta completa, un ángulo $2\pi$.

**Error común.** Responder $\pi/\omega$. En ese instante el espín está hacia arriba, invertido.
