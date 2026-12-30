---
title: Entropía al cargar y descargar un capacitor
topics: [entropia]
paper: true
---
# pt
Calcule a variação de entropia do Universo, $\Delta S_{Universo}$, que ocorre ao final dos processos termodinâmicos descritos nos itens i. e ii., a seguir.

i. Um capacitor (capacitância $C=3{,}73\ \mu\mathrm F$) é conectado a uma bateria que fornece uma força eletromotriz de $100\ \mathrm V$, carregando-se totalmente.

ii. O mesmo capacitor do item anterior, após a carga completa, é conectado em um circuito a um resistor de $10{,}0\ \Omega$, e então descarrega completamente.

Em ambos os casos acima, despreze os transientes que ocorrem nos momentos em que o capacitor é ligado a outros elementos elétricos, e considere que os sistemas estão em contato com um reservatório térmico a uma temperatura de 100 °C.

As respostas corretas para os itens i. e ii. acima são, respectivamente:

- [x] $50\ \mu\mathrm{J/K}$ e $50\ \mu\mathrm{J/K}$
- [ ] $25\ \mu\mathrm{J/K}$ e $50\ \mu\mathrm{J/K}$
- [ ] $5{,}0\ \mu\mathrm{J/K}$ e $25\ \mu\mathrm{J/K}$
- [ ] $50\ \mu\mathrm{J/K}$ e $25\ \mu\mathrm{J/K}$
- [ ] $25\ \mu\mathrm{J/K}$ e $5{,}0\ \mu\mathrm{J/K}$

# es
Calcula la variación de entropía del Universo, $\Delta S_{Universo}$, al final de los procesos termodinámicos descritos en los puntos i. y ii.

i. Un capacitor (capacitancia $C=3{,}73\ \mu\mathrm F$) se conecta a una batería que da una fuerza electromotriz de $100\ \mathrm V$ y se carga por completo.

ii. El mismo capacitor del punto anterior, ya cargado por completo, se conecta en un circuito a un resistor de $10{,}0\ \Omega$ y se descarga por completo.

En ambos casos, desprecia los transitorios que ocurren en los momentos en que el capacitor se conecta a otros elementos eléctricos, y considera que los sistemas están en contacto con un reservorio térmico a una temperatura de 100 °C.

Las respuestas correctas para los puntos i. y ii. son, respectivamente:

- [x] $50\ \mu\mathrm{J/K}$ y $50\ \mu\mathrm{J/K}$
- [ ] $25\ \mu\mathrm{J/K}$ y $50\ \mu\mathrm{J/K}$
- [ ] $5{,}0\ \mu\mathrm{J/K}$ y $25\ \mu\mathrm{J/K}$
- [ ] $50\ \mu\mathrm{J/K}$ y $25\ \mu\mathrm{J/K}$
- [ ] $25\ \mu\mathrm{J/K}$ y $5{,}0\ \mu\mathrm{J/K}$

# pistas
1. La entropía del Universo crece por el calor que recibe el reservorio: $\Delta S=Q/T$, con $T$ en kelvin.
2. Al cargar, la batería mueve una carga $CV$ a través de una diferencia de potencial $V$. Compara ese trabajo con la energía que queda en el capacitor.
3. Al descargar, toda la energía guardada termina en el resistor. ¿Importa el valor de la resistencia?

# errores

1. El primer valor es la mitad. Al cargar, la batería entrega $CV^2$, el capacitor guarda $\frac12CV^2$ y la otra mitad se disipa entera.
2. Los dos valores son menores. En los dos procesos se disipa $\frac12CV^2=1{,}87\times10^{-2}\un J$, y entre $373\un K$ da $50\un{\mu J/K}$.
3. El segundo valor es la mitad. Al descargarse, el capacitor disipa en el resistor toda su energía, $\frac12CV^2$.
4. Los dos valores son menores. La energía disipada es la misma en la carga y en la descarga, así que deben ser iguales.

# solución
**La idea.** El capacitor termina a la misma temperatura del reservorio, y su carga no aporta entropía. Lo que cambia es la entropía del reservorio, que recibe calor a temperatura constante:

$$\Delta S=\frac QT,\qquad T=100+273=373\un{K}$$

Hay que encontrar $Q$ en cada caso.

**i. Carga.** La batería mueve una carga $q=CV$ a través de una diferencia de potencial $V$, y entrega un trabajo

$$W=qV=CV^2$$

El capacitor guarda $\frac12CV^2$. El resto se disipa como calor en el circuito y pasa al reservorio:

$$Q_i=CV^2-\frac12CV^2=\frac12CV^2$$

La batería ideal hace trabajo y no cambia su entropía.

**ii. Descarga.** El capacitor pierde toda su energía en el resistor, y ese calor pasa al reservorio:

$$Q_{ii}=\frac12CV^2$$

**Los números.** Es el mismo calor en los dos casos:

$$Q=\frac12(3{,}73\times10^{-6})(100)^2\un{J}=1{,}865\times10^{-2}\un{J}$$

$$\Delta S=\frac{1{,}865\times10^{-2}\un{J}}{373\un{K}}=5{,}0\times10^{-5}\un{J/K}$$

Son $50\un{\mu J/K}$ en cada proceso.

**Comprobación.** El valor de la resistencia no aparece. Cambia cuánto tarda la descarga, no la energía que se disipa. Por eso el dato de $10{,}0\un{\Omega}$ sobra. Los dos procesos son irreversibles y los dos aumentan la entropía, como pide la segunda ley.

**Error común.** Usar $T=100$ en lugar de $373\un{K}$. Da unos $190\un{\mu J/K}$, que no está entre las opciones.
