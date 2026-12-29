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

# errores

1. Cuenta solo el gas que se expande, de $2$ a $6\un{L}$. Falta el que se comprime, que hace un trabajo negativo.
2. Al sumar los dos trabajos, dentro del logaritmo queda $\frac{8}{12}\cdot\frac62=2$, no $\frac52$.
3. Lo que vale cero es el cambio de energía interna, porque la temperatura no cambia. Los trabajos de los dos gases no se cancelan: sus presiones son distintas.
4. Cuenta solo el gas que se comprime, de $12$ a $8\un{L}$, y en módulo. Falta el que se expande.

# solución
Se calcula el trabajo que hace cada gas y se suman los dos.

**Tipo de proceso.** Las paredes diatérmicas dejan pasar el calor y el baño mantiene los dos gases a $0^\circ\text{C}$, o sea $T=273\un{K}$. El movimiento es reversible, así que cada gas pasa por una isotérmica reversible.

**Trabajo en una isotérmica.** Con $n=1$, la presión del gas es $P=RT/V$. Como $T$ es constante, sale de la integral:

$$W=\int_{V_i}^{V_f}\frac{RT}{V}\dd V=RT\ln\frac{V_f}{V_i}$$

**Primer gas.** Pasa de $12\un{L}$ a $8\un{L}$. Se comprime y su trabajo es negativo:

$$W_1=RT\ln\frac{8}{12}=RT\ln\frac23=-RT\ln\frac32$$

**Segundo gas.** Pasa de $2\un{L}$ a $6\un{L}$:

$$W_2=RT\ln\frac{6}{2}=RT\ln3$$

**Trabajo total.** La resta de logaritmos es el logaritmo del cociente:

$$W=W_1+W_2=RT\left(\ln3-\ln\frac32\right)$$

$$W=RT\ln\frac{3}{3/2}=273R\ln2$$

**Comprobación.** El volumen total no cambia: $12+2=8+6=14\un{L}$. Al inicio, el gas de $2\un{L}$ tiene mayor presión y empuja el pistón hacia el centro. Por eso el trabajo total de los gases es positivo.

**Error común.** Con un solo gas sale $273R\ln3$ (el que se expande) o $273R\ln(3/2)$ en módulo (el que se comprime). Hay que sumar los dos.
