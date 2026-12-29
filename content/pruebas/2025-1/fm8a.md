---
title: Potencial de corte en el efecto fotoeléctrico
topics: [cuantos]
paper: false
---
# pt
Em um experimento de efeito fotoelétrico, os elétrons são ejetados de um metal apenas se ele for iluminado com ondas eletromagnéticas de comprimentos de onda menores que $300\un{nm}$. Se iluminarmos a mesma superfície metálica com fótons de energia $5{,}0\un{eV}$, qual o potencial de corte da corrente fotoelétrica, ou seja, a menor diferença de potencial capaz de parar os fotoelétrons de maior energia cinética?

- [x] $0{,}90\un{V}$
- [ ] $6{,}0\un{V}$
- [ ] $8{,}0\un{V}$
- [ ] $10\un{V}$
- [ ] $5{,}0\un{V}$

# es
En un experimento de efecto fotoeléctrico, los electrones salen de un metal solo si se lo ilumina con ondas electromagnéticas de longitud de onda menor que $300\un{nm}$. Si iluminamos la misma superficie metálica con fotones de energía $5{,}0\un{eV}$, ¿cuál es el potencial de corte de la corriente fotoeléctrica, es decir, la menor diferencia de potencial capaz de detener los fotoelectrones de mayor energía cinética?

# pistas
1. La longitud de onda máxima da la función trabajo: un fotón de $300\un{nm}$ apenas alcanza a sacar un electrón.
2. Usa $hc\approx1240\un{eV\,nm}$.

# errores

1. Pide electrones de $6{,}0\un{eV}$, más que los $5{,}0\un{eV}$ del fotón. La función trabajo se resta de esa energía, no se suma.
2. Pide electrones de $8{,}0\un{eV}$, más que los $5{,}0\un{eV}$ del fotón.
3. Pide electrones de $10\un{eV}$, el doble de la energía del fotón. Cada electrón absorbe un solo fotón.
4. Olvida la función trabajo. El electrón gasta $4{,}1\un{eV}$ en salir del metal y solo le queda el resto.

# solución
En el efecto fotoeléctrico, un fotón entrega toda su energía $hf$ a un solo electrón. Una parte, la función trabajo $W$, se gasta en salir del metal. El resto es, como máximo, la energía cinética del electrón:

$$K_{\text{máx}}=hf-W$$

**Función trabajo.** Los fotones de mayor longitud de onda tienen menos energía, $hc/\lambda$. Un fotón de $\lambda_0=300\un{nm}$ apenas libera un electrón, sin energía cinética, así que toda su energía es $W$. Con $hc=1240\un{eV\,nm}$:

$$W=\frac{hc}{\lambda_0}=\frac{1240\un{eV\,nm}}{300\un{nm}}\approx4{,}1\un{eV}$$

**Energía cinética máxima.** Es lo que le sobra al fotón de $5{,}0\un{eV}$:

$$K_{\text{máx}}=5{,}0\un{eV}-4{,}1\un{eV}=0{,}9\un{eV}$$

**Potencial de corte.** Detiene a esos electrones cuando $eV_0=K_{\text{máx}}$, así que $V_0\approx0{,}90\un{V}$.

**Comprobación.** El potencial de corte siempre es menor que la energía del fotón dividida entre $e$. Aquí eso descarta de entrada todo lo que llegue a $5{,}0\un{V}$.
