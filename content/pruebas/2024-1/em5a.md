---
title: Un electrón que gana velocidad al acercarse a un protón
topics: [electrostatica]
paper: true
---
# pt
Um elétron de massa $m_e$ é lançado com uma velocidade inicial de módulo $v_0$ em direção a um próton mantido fixo no lugar. Se o elétron se encontra inicialmente a uma grande distância do próton, a que distância $r$ do próton a velocidade instantânea do elétron é cinco vezes maior que sua velocidade inicial?

- [x] $r=\dfrac{1}{48\pi\epsilon_0m_e}\left(\dfrac{e}{v_0}\right)^2$
- [ ] $r=\dfrac{1}{8\pi\epsilon_0m_e}\left(\dfrac{e}{v_0}\right)^2$
- [ ] $r=\dfrac{1}{4\pi\epsilon_0}\left(\dfrac{em_e}{v_0}\right)^2$
- [ ] $r=\dfrac{1}{48\pi\epsilon_0}\left(\dfrac{em_e}{v_0}\right)^2$
- [ ] $r=\dfrac{1}{4\pi\epsilon_0m_e}\left(\dfrac{e}{v_0}\right)^2$

# es
Un electrón de masa $m_e$ se lanza con una velocidad inicial de módulo $v_0$ hacia un protón que se mantiene fijo. Si al inicio el electrón está a una gran distancia del protón, ¿a qué distancia $r$ del protón la velocidad instantánea del electrón es cinco veces su velocidad inicial?

# pistas
1. La fuerza eléctrica es conservativa. Compara la energía al inicio, muy lejos, con la energía a la distancia $r$.
2. Muy lejos, la energía potencial es cero. A la distancia $r$ es negativa, porque las cargas se atraen: $U=-\dfrac{e^2}{4\pi\epsilon_0r}$.
3. La energía cinética va con el cuadrado de la velocidad. ¿Por cuánto se multiplica si la velocidad se multiplica por 5?

# errores

1. Toma la energía cinética final como 5 veces la inicial. Con una velocidad 5 veces mayor, es 25 veces la inicial.
2. Pone $m_e$ en el numerador, y el resultado no tiene unidades de longitud.
3. Tiene el 48 correcto, pero pone $m_e$ en el numerador, y el resultado no tiene unidades de longitud.
4. A esa distancia, la energía cinética es solo el triple de la inicial, y la velocidad es $\sqrt3\,v_0$.

# solución
La fuerza eléctrica es conservativa y el protón está fijo, así que la energía mecánica del electrón se conserva.

**La energía potencial.** El electrón tiene carga $-e$ y el protón $+e$. A una distancia $r$,

$$U(r)=-\frac{e^2}{4\pi\epsilon_0r}$$

Al inicio están muy lejos y $U\approx0$.

**La conservación.** Igualamos la energía inicial con la del punto donde la velocidad es $5v_0$:

$$\frac12m_ev_0^2=\frac12m_e(5v_0)^2-\frac{e^2}{4\pi\epsilon_0r}$$

Pasamos el término con $r$ a la izquierda y los demás a la derecha:

$$\frac{e^2}{4\pi\epsilon_0r}=\frac12m_ev_0^2(25-1)=12m_ev_0^2$$

**La distancia.** Despejamos $r$, y $4\cdot12=48$:

$$r=\frac{e^2}{4\pi\epsilon_0\cdot12m_ev_0^2}$$

$$r=\frac{1}{48\pi\epsilon_0m_e}\left(\frac{e}{v_0}\right)^2$$

**Comprobación.** $e^2/(4\pi\epsilon_0)$ es energía por longitud, y dividida entre $m_ev_0^2$ da una longitud. Las opciones con $m_e$ en el numerador fallan por unidades.

**Error común.** Tomar la energía cinética final como 5 veces la inicial, y no 25. Eso da un 8 en el denominador en lugar de 48.
