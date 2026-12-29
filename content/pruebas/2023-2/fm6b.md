---
title: Choque inelástico relativista de 1 MeV contra un blanco en reposo
topics: [relatividad]
paper: true
---
# pt
Em um choque totalmente inelástico, uma partícula de massa de repouso $2{,}00\ \mathrm{MeV}/c^2$ e energia cinética $1{,}00\ \mathrm{MeV}$ colide com outra partícula em repouso de massa $1{,}00\ \mathrm{MeV}/c^2$. Qual a massa de repouso do sistema de duas partículas após a colisão?

- [x] $3{,}32\ \mathrm{MeV}/c^2$
- [ ] $3{,}00\ \mathrm{MeV}/c^2$
- [ ] $2{,}67\ \mathrm{MeV}/c^2$
- [ ] $3{,}86\ \mathrm{MeV}/c^2$
- [ ] $4{,}00\ \mathrm{MeV}/c^2$

# es
En un choque totalmente inelástico, una partícula de masa en reposo $2{,}00\ \mathrm{MeV}/c^2$ y energía cinética $1{,}00\ \mathrm{MeV}$ choca con otra partícula en reposo de masa $1{,}00\ \mathrm{MeV}/c^2$. ¿Cuál es la masa en reposo del sistema de dos partículas después del choque?

# pistas
1. En el choque se conservan la energía total y el momento lineal. La suma de las masas no.
2. La energía total de la partícula incidente es $mc^2+K$. De ahí sale su momento con $E^2=(pc)^2+(mc^2)^2$.
3. Para el conjunto final, $(Mc^2)^2=E_{\text{total}}^2-(p_{\text{total}}c)^2$.

# errores

1. Suma solo las masas, como en la mecánica de Newton. Parte de la energía cinética también pasa a ser masa.
2. Es menor que la suma de las masas, $3{,}00\ \mathrm{MeV}/c^2$. En un choque inelástico, la masa en reposo aumenta.
3. Con $E=4\un{MeV}$, exige $pc\approx1{,}0\un{MeV}$. El momento lineal se conserva, y $pc=\sqrt5\approx2{,}2\un{MeV}$.
4. Es la energía total. El conjunto sigue moviéndose, así que una parte de esos $4\un{MeV}$ es energía cinética.

# solución
En el choque se conservan la energía total y el momento. La masa del conjunto sale de esas dos cantidades con la relación que cumple todo cuerpo libre:

$$E^2=(pc)^2+(mc^2)^2$$

**Antes del choque.** La energía total de la partícula incidente es la de reposo más la cinética:

$$E_1=mc^2+K=2+1=3\ \mathrm{MeV}$$

De la relación anterior despejamos su momento:

$$(pc)^2=E_1^2-(mc^2)^2=3^2-2^2=5\ \mathrm{MeV^2}$$

La otra partícula aporta su energía de reposo y nada de momento.

**Después del choque.** El conjunto tiene la misma energía total y el mismo momento:

$$E=3+1=4\ \mathrm{MeV},\qquad (pc)^2=5\ \mathrm{MeV^2}$$

Si $M$ es la masa del conjunto, la misma relación da

$$Mc^2=\sqrt{E^2-(pc)^2}=\sqrt{16-5}=\sqrt{11}\ \mathrm{MeV}$$

La masa es $M\approx3{,}32\ \mathrm{MeV}/c^2$.

**Comprobación.** El valor queda entre $3{,}00$, la suma de las masas, y $4{,}00$, la energía total. Parte de la energía cinética se volvió masa, y el resto es el movimiento que exige la conservación del momento.

**Error común.** Responder $4{,}00\ \mathrm{MeV}/c^2$ es olvidar que el conjunto sigue moviéndose. Responder $3{,}00$ es sumar las masas, como en la mecánica de Newton.
