---
title: Pistón entre dos gases en un baño térmico
topics: [procesos]
paper: true
---
# pt
Um cilindro contém um pistão interno no qual, em cada lado, há um mol de um gás monoatômico ideal. As paredes do cilindro são diatérmicas e o sistema está imerso em um banho térmico à temperatura de $0^\circ\text{C}$. Os volumes iniciais dos subsistemas são $12\un{L}$ e $2\un{L}$, e o pistão é movido reversivelmente até que os volumes atingem $8\un{L}$ e $6\un{L}$, respectivamente. O trabalho $W$ realizado nesse processo, expresso em termos da constante $R$ dos gases ideais, vale:

- [x] $W=273R\ln2$.
- [ ] $W=273R\ln3$.
- [ ] $W=273R\ln(5/2)$.
- [ ] $W=0$.
- [ ] $W=273R\ln(3/2)$.

# es
Un cilindro tiene un pistón interno y, a cada lado de él, hay un mol de un gas ideal monoatómico. Las paredes del cilindro son diatérmicas y el sistema está sumergido en un baño térmico a $0^\circ\text{C}$. Los volúmenes iniciales de los subsistemas son $12\un{L}$ y $2\un{L}$, y el pistón se mueve de forma reversible hasta que los volúmenes llegan a $8\un{L}$ y $6\un{L}$, respectivamente. El trabajo $W$ realizado en este proceso, expresado en función de la constante $R$ de los gases ideales, vale:

# pistas
1. El baño mantiene fija la temperatura de los dos gases. ¿Cuánto vale $T$ en kelvin?
2. En una isotérmica reversible, un mol de gas ideal hace un trabajo $W=RT\ln\dfrac{V_f}{V_i}$.
3. Un gas se expande y el otro se comprime. Suma los dos trabajos, cada uno con su signo.

# solución
Las paredes diatérmicas y el baño mantienen los dos gases a $T=273\un{K}$. El proceso es una isotérmica reversible para cada uno, con $n=1$:

$$W_1=RT\ln\frac{8}{12}=-RT\ln\frac32$$

$$W_2=RT\ln\frac{6}{2}=RT\ln3$$

El primer gas se comprime y su trabajo es negativo. El trabajo total es

$$W=RT\left(\ln3-\ln\frac32\right)=273R\ln2$$

**Comprobación.** El volumen total no cambia: $12+2=8+6=14\un{L}$. Al inicio, el gas de $2\un{L}$ tiene mayor presión y empuja el pistón hacia el centro. Por eso el trabajo total de los gases es positivo.

**Error común.** Con un solo gas sale $273R\ln3$ (el que se expande) o $273R\ln(3/2)$ en módulo (el que se comprime). Hay que sumar los dos.
