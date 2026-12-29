---
title: Choque inelástico relativista de 2 MeV contra un blanco en reposo
topics: [relatividad]
paper: true
---
# pt
Em um choque totalmente inelástico, uma partícula de massa de repouso $1{,}00\ \mathrm{MeV}/c^2$ e energia cinética $2{,}00\ \mathrm{MeV}$ colide com outra partícula em repouso de massa $2{,}00\ \mathrm{MeV}/c^2$. Qual a massa de repouso do sistema de duas partículas após a colisão?

- [x] $4{,}12\ \mathrm{MeV}/c^2$
- [ ] $3{,}00\ \mathrm{MeV}/c^2$
- [ ] $3{,}67\ \mathrm{MeV}/c^2$
- [ ] $4{,}67\ \mathrm{MeV}/c^2$
- [ ] $5{,}00\ \mathrm{MeV}/c^2$

# es
En un choque totalmente inelástico, una partícula de masa en reposo $1{,}00\ \mathrm{MeV}/c^2$ y energía cinética $2{,}00\ \mathrm{MeV}$ choca con otra partícula en reposo de masa $2{,}00\ \mathrm{MeV}/c^2$. ¿Cuál es la masa en reposo del sistema de dos partículas después del choque?

# pistas
1. En el choque se conservan la energía total y el momento lineal. La suma de las masas no.
2. La energía total de la partícula incidente es $mc^2+K$. De ahí sale su momento con $E^2=(pc)^2+(mc^2)^2$.
3. Para el conjunto final, $(Mc^2)^2=E_{\text{total}}^2-(p_{\text{total}}c)^2$.

# errores

1. Suma solo las masas, como en la mecánica de Newton. Parte de la energía cinética también pasa a ser masa.
2. Suma a las masas la energía cinética que queda después del choque según Newton, $0{,}67\un{MeV}$. Lo que aumenta la masa es la que se pierde, y a esta energía el cálculo tiene que ser relativista.
3. Con $E=5\un{MeV}$, exige $pc\approx1{,}8\un{MeV}$. El momento lineal se conserva, y $pc=\sqrt8\approx2{,}8\un{MeV}$.
4. Es la energía total. El conjunto sigue moviéndose, así que una parte de esos $5\un{MeV}$ es energía cinética.

# solución
En el choque se conservan la energía total y el momento. La masa del conjunto sale de esas dos cantidades con la relación que cumple todo cuerpo libre:

$$E^2=(pc)^2+(mc^2)^2$$

**Antes del choque.** La energía total de la partícula incidente es la de reposo más la cinética:

$$E_1=mc^2+K=1+2=3\ \mathrm{MeV}$$

De la relación anterior despejamos su momento:

$$(pc)^2=E_1^2-(mc^2)^2=3^2-1^2=8\ \mathrm{MeV^2}$$

La otra partícula aporta su energía de reposo y nada de momento.

**Después del choque.** El conjunto tiene la misma energía total y el mismo momento:

$$E=3+2=5\ \mathrm{MeV},\qquad (pc)^2=8\ \mathrm{MeV^2}$$

Si $M$ es la masa del conjunto, la misma relación da

$$Mc^2=\sqrt{E^2-(pc)^2}=\sqrt{25-8}=\sqrt{17}\ \mathrm{MeV}$$

La masa es $M\approx4{,}12\ \mathrm{MeV}/c^2$.

**Comprobación.** El valor queda entre $3{,}00$, la suma de las masas, y $5{,}00$, la energía total. Parte de la energía cinética se volvió masa, y el resto es el movimiento que exige la conservación del momento.

**Error común.** Responder $5{,}00\ \mathrm{MeV}/c^2$ es olvidar que el conjunto sigue moviéndose. Responder $3{,}00$ es sumar las masas, como en la mecánica de Newton.
