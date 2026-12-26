---
title: Un electrón que gana energía al acercarse a un protón
topics: [electrostatica]
paper: true
---
# pt
Um elétron de massa $m_e$ é lançado com uma velocidade inicial de módulo $v_0$ em direção a um próton mantido fixo no lugar. Se o elétron se encontra inicialmente a uma grande distância do próton, a que distância $r$ do próton a energia cinética do elétron é três vezes maior que sua energia cinética inicial?

- [x] $r=\dfrac{1}{4\pi\epsilon_0m_e}\left(\dfrac{e}{v_0}\right)^2$
- [ ] $r=\dfrac{1}{8\pi\epsilon_0m_e}\left(\dfrac{e}{v_0}\right)^2$
- [ ] $r=\dfrac{1}{4\pi\epsilon_0}\left(\dfrac{em_e}{v_0}\right)^2$
- [ ] $r=\dfrac{1}{48\pi\epsilon_0}\left(\dfrac{em_e}{v_0}\right)^2$
- [ ] $r=\dfrac{1}{48\pi\epsilon_0m_e}\left(\dfrac{e}{v_0}\right)^2$

# es
Un electrón de masa $m_e$ se lanza con una velocidad inicial de módulo $v_0$ hacia un protón que se mantiene fijo. Si al inicio el electrón está a una gran distancia del protón, ¿a qué distancia $r$ del protón la energía cinética del electrón es tres veces su energía cinética inicial?

# pistas
1. La fuerza eléctrica es conservativa. Compara la energía al inicio, muy lejos, con la energía a la distancia $r$.
2. Muy lejos, la energía potencial es cero. A la distancia $r$ es negativa, porque las cargas se atraen: $U=-\dfrac{e^2}{4\pi\epsilon_0r}$.
3. El dato es sobre la energía cinética, no sobre la velocidad. ¿Cuánta energía cinética ganó el electrón?

# solución
La energía se conserva, y muy lejos la potencial es cero. Con $K_0=\frac12m_ev_0^2$:

$$K_0=3K_0-\frac{e^2}{4\pi\epsilon_0r}$$

El electrón ganó $2K_0$:

$$\frac{e^2}{4\pi\epsilon_0r}=2K_0=m_ev_0^2$$

Al despejar:

$$r=\frac{1}{4\pi\epsilon_0m_e}\left(\frac{e}{v_0}\right)^2$$

**Comprobación.** $e^2/(4\pi\epsilon_0)$ es energía por longitud, y dividida entre $m_ev_0^2$ da una longitud. Las opciones con $m_e$ en el numerador fallan por unidades.

**Error común.** Triplicar la velocidad en lugar de la energía. La energía cinética sería 9 veces la inicial, y saldría un 16 en el denominador en lugar de 4.
