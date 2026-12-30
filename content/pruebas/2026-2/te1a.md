---
title: Entropía del universo al enfriar un sólido con C = A + BT
topics: [entropia]
paper: true
---
# pt
Um corpo sólido encontra-se inicialmente à temperatura $4T_0$ e é colocado em contato térmico com um reservatório mantido à temperatura constante $T_0$ até atingir o equilíbrio térmico. Neste intervalo de temperatura, a capacidade térmica do corpo é dada por

$$C(T)=A+BT,$$

onde $A$ e $B$ são constantes positivas. A variação total de entropia do universo (sistema + reservatório térmico) $(\Delta S)$ após atingir o equilíbrio é dada por:

- [x] $\Delta S=A(3-\ln4)+\dfrac92BT_0$
- [ ] $\Delta S=-A\ln4-3BT_0$
- [ ] $\Delta S=3A+\dfrac{15}{2}BT_0$
- [ ] $\Delta S=A(4-\ln3)+3BT_0$
- [ ] $\Delta S=0$ (Processo reversível)

# es
Un cuerpo sólido está inicialmente a la temperatura $4T_0$ y se pone en contacto térmico con un reservorio a temperatura constante $T_0$ hasta llegar al equilibrio térmico. En este intervalo de temperatura, la capacidad térmica del cuerpo es

$$C(T)=A+BT,$$

donde $A$ y $B$ son constantes positivas. La variación total de entropía del universo (sistema + reservorio térmico) $(\Delta S)$ después de llegar al equilibrio es:

- [x] $\Delta S=A(3-\ln4)+\dfrac92BT_0$
- [ ] $\Delta S=-A\ln4-3BT_0$
- [ ] $\Delta S=3A+\dfrac{15}{2}BT_0$
- [ ] $\Delta S=A(4-\ln3)+3BT_0$
- [ ] $\Delta S=0$ (Proceso reversible)

# pistas
1. Calcula por separado la entropía del cuerpo y la del reservorio, y súmalas.
2. Para el cuerpo, $\dd S=C(T)\,\dd T/T$, de $4T_0$ a $T_0$.
3. El reservorio recibe todo el calor que pierde el cuerpo, a la temperatura fija $T_0$.

# errores
1. Es solo la variación del cuerpo, que se enfría y pierde entropía. Falta la que gana el reservorio.
2. Es solo la variación del reservorio. Falta restar la entropía que pierde el cuerpo.
3. Intercambia el 3 y el 4: el logaritmo lleva el cociente de temperaturas, $4T_0/T_0=4$, y el calor lleva la diferencia, $4T_0-T_0=3T_0$.
4. El proceso no es reversible: el calor pasa entre cuerpos con temperaturas distintas, y la entropía del universo tiene que aumentar.

# solución
La entropía es una función de estado, así que calculamos el cambio del cuerpo por un camino reversible entre los mismos estados. A eso le sumamos el cambio del reservorio.

**Cuerpo.** Con $\dd S=C\,\dd T/T$:

$$\Delta S_c=\int_{4T_0}^{T_0}\frac{A+BT}{T}\,\dd T=\int_{4T_0}^{T_0}\left(\frac AT+B\right)\dd T$$

Integramos cada término:

$$\Delta S_c=A\ln\frac{T_0}{4T_0}+B(T_0-4T_0)=-A\ln4-3BT_0$$

**Calor que pasa al reservorio.** Es el que pierde el cuerpo:

$$Q=\int_{T_0}^{4T_0}(A+BT)\,\dd T=3AT_0+\frac B2\big(16T_0^2-T_0^2\big)=3AT_0+\frac{15}{2}BT_0^2$$

**Reservorio.** Recibe $Q$ a la temperatura constante $T_0$:

$$\Delta S_r=\frac{Q}{T_0}=3A+\frac{15}{2}BT_0$$

**Universo.** Sumamos las dos partes:

$$\Delta S=-A\ln4-3BT_0+3A+\frac{15}{2}BT_0=A(3-\ln4)+\frac92BT_0$$

**Comprobación.** $\ln4\approx1{,}39<3$, así que los dos términos son positivos: la entropía del universo aumenta, como en todo proceso irreversible.
