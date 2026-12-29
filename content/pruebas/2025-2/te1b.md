---
title: Pistón que cruza el centro de un cilindro
topics: [procesos]
paper: true
---
# pt
Um cilindro contém um pistão interno no qual, em cada lado, há um mol de um gás monoatômico ideal. As paredes do cilindro são diatérmicas e o sistema está imerso em um banho térmico à temperatura de $0^\circ\text{C}$. Os volumes iniciais dos subsistemas são $16\un{L}$ e $2\un{L}$, e o pistão é movido reversivelmente até que os volumes atingem $8\un{L}$ e $10\un{L}$, respectivamente. O trabalho $W$ realizado nesse processo, expresso em termos da constante $R$ dos gases ideais, vale:

- [x] $W=273R\ln(5/2)$.
- [ ] $W=273R\ln(3/2)$.
- [ ] $W=0$.
- [ ] $W=273R\ln2$.
- [ ] $W=273R\ln3$.

# es
Un cilindro tiene un pistón interno y, a cada lado de él, hay un mol de un gas ideal monoatómico. Las paredes del cilindro son diatérmicas y el sistema está sumergido en un baño térmico a $0^\circ\text{C}$. Los volúmenes iniciales de los subsistemas son $16\un{L}$ y $2\un{L}$, y el pistón se mueve de forma reversible hasta que los volúmenes llegan a $8\un{L}$ y $10\un{L}$, respectivamente. El trabajo $W$ realizado en este proceso, expresado en función de la constante $R$ de los gases ideales, vale:

# pistas
1. El baño mantiene fija la temperatura de los dos gases. ¿Cuánto vale $T$ en kelvin?
2. En una isotérmica reversible, un mol de gas ideal hace un trabajo $W=RT\ln\dfrac{V_f}{V_i}$.
3. Un gas se expande y el otro se comprime. Suma los dos trabajos, cada uno con su signo.

# errores

1. Al sumar los dos trabajos, dentro del logaritmo queda $\frac{8}{16}\cdot\frac{10}{2}=\frac52$, no $\frac32$.
2. Lo que vale cero es el cambio de energía interna, porque la temperatura no cambia. Los trabajos de los dos gases no se cancelan: sus presiones son distintas.
3. Cuenta solo el gas que se comprime, de $16$ a $8\un{L}$, y en módulo. Falta el que se expande.
4. Resta dentro del logaritmo, $5-2=3$. La diferencia $\ln5-\ln2$ es el logaritmo del cociente, $\ln\frac52$.

# solución
Se calcula el trabajo que hace cada gas y se suman los dos.

**Tipo de proceso.** Las paredes diatérmicas dejan pasar el calor y el baño mantiene los dos gases a $0^\circ\text{C}$, o sea $T=273\un{K}$. El movimiento es reversible, así que cada gas pasa por una isotérmica reversible.

**Trabajo en una isotérmica.** Con $n=1$, la presión del gas es $P=RT/V$. Como $T$ es constante, sale de la integral:

$$W=\int_{V_i}^{V_f}\frac{RT}{V}\dd V=RT\ln\frac{V_f}{V_i}$$

**Primer gas.** Pasa de $16\un{L}$ a $8\un{L}$. Se comprime y su trabajo es negativo:

$$W_1=RT\ln\frac{8}{16}=RT\ln\frac12=-RT\ln2$$

**Segundo gas.** Pasa de $2\un{L}$ a $10\un{L}$:

$$W_2=RT\ln\frac{10}{2}=RT\ln5$$

**Trabajo total.** La resta de logaritmos es el logaritmo del cociente:

$$W=W_1+W_2=RT\left(\ln5-\ln2\right)$$

$$W=RT\ln\frac52=273R\ln\frac52$$

**Comprobación.** El volumen total no cambia: $16+2=8+10=18\un{L}$. El trabajo también se escribe $RT\ln\dfrac{V_{1f}V_{2f}}{V_{1i}V_{2i}}=RT\ln\dfrac{80}{32}$, y $80/32=5/2$.

**Error común.** Si solo se cuenta el gas que se comprime, sale $273R\ln2$ en módulo. Hay que sumar los dos.
