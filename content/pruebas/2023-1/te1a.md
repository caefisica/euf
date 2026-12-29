---
title: Helio líquido para enfriar una bobina
topics: [procesos]
paper: true
---
# pt
Os equipamentos médicos de ressonância magnética empregam como fonte de campo magnético bobinas construídas com uma liga Nb-Ti em seu estado supercondutor. Para atingir esse estado, elas operam em temperaturas tão baixas quanto a do hélio líquido. Quantos litros de hélio líquido são evaporados para resfriar uma bobina de 5,0 kg em temperatura ambiente de 31 °C até a temperatura de operação de aproximadamente 4,0 K, que é praticamente sua temperatura de ebulição?

Dados:

- calor específico do Nb-Ti: $400\un{J/kg\,{}^\circ C}$;
- calor latente de vaporização do hélio: $2{,}00\times10^4\un{J/kg}$;
- densidade do hélio líquido: $125\un{kg/m^3}$.

- [x] 240 litros.
- [ ] 0,24 litros.
- [ ] 21,6 litros.
- [ ] 2,16 litros.
- [ ] 600 litros.

# es
Los equipos médicos de resonancia magnética usan como fuente de campo magnético bobinas hechas con una aleación de Nb-Ti en estado superconductor. Para alcanzar ese estado, operan a temperaturas tan bajas como la del helio líquido. ¿Cuántos litros de helio líquido se evaporan para enfriar una bobina de 5,0 kg desde la temperatura ambiente de 31 °C hasta la temperatura de operación de aproximadamente 4,0 K, que es prácticamente la temperatura de ebullición del helio?

Datos:

- calor específico del Nb-Ti: $400\un{J/kg\,{}^\circ C}$;
- calor latente de vaporización del helio: $2{,}00\times10^4\un{J/kg}$;
- densidad del helio líquido: $125\un{kg/m^3}$.

# pistas
1. El calor que pierde la bobina es el que evapora el helio.
2. Las dos temperaturas están en escalas distintas. Pásalas a la misma antes de restar.
3. La densidad da el volumen en metros cúbicos. Un metro cúbico son 1000 litros.

# errores

1. Es el volumen en metros cúbicos. Falta multiplicar por 1000 para pasarlo a litros.
2. Resta $31-4=27$ sin pasar los 31 °C a kelvin. La diferencia es $304-4=300\un{K}$.
3. Resta $31-4=27$ sin pasar a kelvin, y además pierde un factor 10 al convertir a litros.
4. 600 es el calor en kilojoules, no el volumen. Falta dividir entre el calor latente y la densidad.

# solución
La energía se conserva: el calor que cede la bobina al enfriarse es el que absorbe el helio al evaporarse. El helio ya está en su temperatura de ebullición, así que todo el calor que recibe lo convierte en vapor sin calentarlo. Se desprecia el frío que aún puede aprovecharse del vapor.

**Temperaturas.** En kelvin, la temperatura inicial es $31+273=304\un{K}$. La bobina baja

$$\Delta T=304\un{K}-4\un{K}=300\un{K}$$

Una diferencia de $1\,{}^\circ\mathrm C$ es igual a una de $1\un{K}$, y por eso el calor específico $c$ se usa tal como está.

**Calor que cede la bobina.** Con $m=5{,}0\un{kg}$ y $c$ constante,

$$Q=mc\,\Delta T=(5{,}0)(400)(300)\un{J}=6{,}0\times10^5\un{J}$$

**Masa de helio evaporada.** El calor latente $L$ es el calor que evapora un kilogramo. De $Q=m_{\mathrm{He}}L$,

$$m_{\mathrm{He}}=\frac QL=\frac{6{,}0\times10^5\un{J}}{2{,}00\times10^4\un{J/kg}}=30\un{kg}$$

**Volumen.** La densidad es $\rho=m_{\mathrm{He}}/V$. Se despeja $V$ y se usa que $1\un{m^3}$ son $1000$ litros:

$$V=\frac{m_{\mathrm{He}}}{\rho}=\frac{30\un{kg}}{125\un{kg/m^3}}=0{,}24\un{m^3}$$

$$V=240\text{ litros}$$

**Comprobación.** Un litro de helio pesa solo $0{,}125\un{kg}$ y absorbe $2500\un{J}$ al evaporarse. Con $240$ litros son $6{,}0\times10^5\un{J}$, el calor de la bobina.

**Error común.** Si restas $31-4=27$ sin pasar a kelvin, llegas a 21,6 litros. Y 0,24 es el volumen en metros cúbicos, no en litros.
