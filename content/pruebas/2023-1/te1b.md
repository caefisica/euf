---
title: Masa de una bobina enfriada con helio
topics: [procesos]
paper: true
---
# pt
Os equipamentos médicos de ressonância magnética empregam como fonte de campo magnético bobinas construídas com uma liga Nb-Ti em seu estado supercondutor. Para atingir esse estado, elas operam em temperaturas tão baixas quanto a do hélio líquido. O processo de resfriamento de uma bobina em temperatura ambiente de 31 °C até a temperatura de operação de aproximadamente 4,0 K, que é praticamente a temperatura de ebulição do hélio líquido, demandou 240 litros de hélio. Qual é a massa da bobina?

Dados:

- calor específico do Nb-Ti: $400\un{J/kg\,{}^\circ C}$;
- calor latente de vaporização do hélio: $2{,}00\times10^4\un{J/kg}$;
- densidade do hélio líquido: $125\un{kg/m^3}$.

- [x] 5,0 kg.
- [ ] 5.000 kg.
- [ ] 0,45 kg.
- [ ] 0,05 kg.
- [ ] 12,5 kg.

# es
Los equipos médicos de resonancia magnética usan como fuente de campo magnético bobinas hechas con una aleación de Nb-Ti en estado superconductor. Para alcanzar ese estado, operan a temperaturas tan bajas como la del helio líquido. Enfriar una bobina desde la temperatura ambiente de 31 °C hasta la temperatura de operación de aproximadamente 4,0 K, que es prácticamente la temperatura de ebullición del helio líquido, consumió 240 litros de helio. ¿Cuál es la masa de la bobina?

Datos:

- calor específico del Nb-Ti: $400\un{J/kg\,{}^\circ C}$;
- calor latente de vaporización del helio: $2{,}00\times10^4\un{J/kg}$;
- densidad del helio líquido: $125\un{kg/m^3}$.

# pistas
1. El calor que absorbe el helio al evaporarse es el que pierde la bobina.
2. Pasa los litros a metros cúbicos y usa la densidad para hallar la masa de helio.
3. Pon las dos temperaturas en kelvin antes de restarlas.

# errores

1. Usa $240\un{m^3}$ en lugar de 240 litros, y sale mil veces mayor.
2. Es muy poca masa. Enfriar 0,45 kg evapora solo 21,6 litros de helio, no 240.
3. Es cien veces menor. Enfriar 0,05 kg evapora solo 2,4 litros de helio, no 240.
4. Es demasiada masa. Enfriar 12,5 kg evapora 600 litros de helio, no 240.

# solución
La energía se conserva: el calor que absorbe el helio al evaporarse es el que cede la bobina al enfriarse. El helio ya está en su temperatura de ebullición, así que todo el calor que recibe lo convierte en vapor sin calentarlo.

**Masa de helio.** Como $1\un{m^3}$ son $1000$ litros, $240$ litros son $0{,}24\un{m^3}$. La masa es la densidad por el volumen:

$$m_{\mathrm{He}}=\rho V=(125\un{kg/m^3})(0{,}24\un{m^3})=30\un{kg}$$

**Calor absorbido al evaporarse.** El calor latente $L$ es el calor que evapora un kilogramo:

$$Q=m_{\mathrm{He}}L=(30\un{kg})(2{,}00\times10^4\un{J/kg})$$

$$Q=6{,}0\times10^5\un{J}$$

**Enfriamiento de la bobina.** En kelvin, la temperatura inicial es $31+273=304\un{K}$. La bobina baja

$$\Delta T=304\un{K}-4\un{K}=300\un{K}$$

Con el calor específico $c$ constante, cede $Q=mc\,\Delta T$. Se despeja la masa:

$$m=\frac{Q}{c\,\Delta T}=\frac{6{,}0\times10^5}{(400)(300)}\un{kg}$$

$$m=\frac{6{,}0\times10^5}{1{,}2\times10^5}\un{kg}=5{,}0\un{kg}$$

**Comprobación.** Enfriar $1\un{kg}$ de la aleación requiere quitarle $400\cdot300=1{,}2\times10^5\un{J}$, o sea, evaporar $6\un{kg}$ de helio. Con $30\un{kg}$ de helio alcanza para $5\un{kg}$.

**Error común.** Si usas $240\un{m^3}$ en lugar de $240$ litros, el resultado sale mil veces mayor: 5.000 kg.
