---
title: Gas monoatómico succionado a un segundo cilindro
topics: [procesos]
paper: false
---
# pt
Dois cilindros idênticos termicamente isolados, $A$ e $B$, equipados com pistões ideais (sem atrito), são conectados por uma válvula. Inicialmente, esta válvula encontra-se fechada, o cilindro $A$ está com seu pistão totalmente puxado e contém um gás ideal monoatômico a uma temperatura $T_i$, e o cilindro $B$ está com seu pistão totalmente inserido e, portanto, sem gás. A válvula é então totalmente aberta e gás é lentamente sugado para dentro do cilindro $B$, puxando-se o respectivo pistão até o final de seu curso, enquanto o pistão do cilindro $A$ é mantido estacionário. Ignorando a capacidade térmica dos cilindros e pistões, a temperatura $T_f$ do gás ao final deste processo é:

- [x] $T_f=2^{-2/3}\cdot T_i$
- [ ] $T_f=2^{2/3}\cdot T_i$
- [ ] $T_f=2^{-3/2}\cdot T_i$
- [ ] $T_f=2^{3/2}\cdot T_i$
- [ ] $T_f=2^{-1/2}\cdot T_i$

# es
Dos cilindros idénticos, $A$ y $B$, aislados térmicamente y con pistones ideales (sin fricción), están conectados por una válvula. Al inicio la válvula está cerrada, el cilindro $A$ tiene su pistón totalmente afuera y contiene un gas ideal monoatómico a temperatura $T_i$, y el cilindro $B$ tiene su pistón totalmente adentro y, por lo tanto, no tiene gas. Luego la válvula se abre por completo y se succiona gas lentamente hacia el cilindro $B$, jalando su pistón hasta el final de su recorrido, mientras el pistón del cilindro $A$ se mantiene quieto. Si se ignora la capacidad térmica de los cilindros y pistones, la temperatura $T_f$ del gas al final de este proceso es:

# pistas
1. No entra ni sale calor, y el pistón se mueve lentamente. ¿Qué tipo de proceso es?
2. El gas empuja el pistón de $B$ mientras se expande. ¿De dónde sale la energía para ese trabajo?
3. En una adiabática reversible, $TV^{\gamma-1}$ es constante. Para un gas monoatómico, $\gamma=5/3$.

# errores

1. El gas se calentaría. Al empujar el pistón hace trabajo sin recibir calor, así que se enfría.
2. El exponente está invertido. Es $\gamma-1=\frac23$, no $\frac32$.
3. El gas se calentaría, y al hacer trabajo sin recibir calor debe enfriarse. Además, el exponente está invertido.
4. El exponente es $\gamma-1$. En un gas monoatómico $\gamma=\frac53$, y queda $\frac23$, no $\frac12$.

# solución
**Paso 1: qué proceso es.** Los cilindros están aislados, así que $\delta Q=0$. El pistón de $B$ se mueve lentamente, y el gas pasa por estados de equilibrio. Es una expansión adiabática reversible, en la que el gas empuja al pistón y hace trabajo.

**Paso 2: los volúmenes.** Al inicio el gas llena el cilindro $A$, de volumen $V$. Al final el pistón de $A$ no se movió y el de $B$ llegó al final de su curso. Los cilindros son idénticos, así que el gas ocupa $2V$.

**Paso 3: la relación entre $T$ y $V$.** La primera ley con $\delta Q=0$ da $nC_V\,\dd T=-P\,\dd V$. Con $P=nRT/V$,

$$C_V\frac{\dd T}{T}=-R\frac{\dd V}{V}$$

Integramos y usamos $R/C_V=\gamma-1$, que sale de $C_P-C_V=R$ y $\gamma=C_P/C_V$:

$$\ln\frac{T_f}{T_i}=-(\gamma-1)\ln\frac{V_f}{V_i}\quad\Rightarrow\quad T_iV_i^{\gamma-1}=T_fV_f^{\gamma-1}$$

**Paso 4: la temperatura final.** Con $V_f=2V_i$,

$$T_f=T_i\left(\frac{V_i}{V_f}\right)^{\gamma-1}=2^{-(\gamma-1)}\,T_i$$

Un gas monoatómico tiene $C_V=\frac32R$ y $C_P=\frac52R$, así que $\gamma=\frac53$ y $\gamma-1=\frac23$:

$$T_f=2^{-2/3}\,T_i\approx0{,}63\,T_i$$

**Comprobación.** El gas hace trabajo y no recibe calor. Pierde energía interna y debe enfriarse: $T_f<T_i$. Eso descarta los exponentes positivos.

**Error común.** Pensar en una expansión libre, donde $T_f=T_i$. Eso pasaría si el pistón de $B$ ya estuviera afuera antes de abrir la válvula, con el cilindro vacío. Aquí el gas empuja un pistón que se mueve de a pocos, y trabaja contra él.
