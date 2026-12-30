---
title: Gas diatómico succionado a un segundo cilindro
topics: [procesos]
paper: false
---
# pt
Dois cilindros idênticos termicamente isolados, $A$ e $B$, equipados com pistões ideais (sem atrito), são conectados por uma válvula. Inicialmente, esta válvula encontra-se fechada, o cilindro $A$ está com seu pistão totalmente puxado e contém um gás ideal **diatômico** a uma temperatura $T_i$, e o cilindro $B$ está com seu pistão totalmente inserido e, portanto, sem gás. A válvula é então totalmente aberta e gás é lentamente sugado para dentro do cilindro $B$, puxando-se o respectivo pistão até o final de seu curso, enquanto o pistão do cilindro $A$ é mantido estacionário. Ignorando a capacidade térmica dos cilindros e pistões, a temperatura $T_f$ do gás ao final deste processo é:

- [x] $T_f=2^{-2/5}\cdot T_i$
- [ ] $T_f=2^{2/5}\cdot T_i$
- [ ] $T_f=2^{-5/2}\cdot T_i$
- [ ] $T_f=2^{5/2}\cdot T_i$
- [ ] $T_f=2^{-2/3}\cdot T_i$

# es
Dos cilindros idénticos, $A$ y $B$, aislados térmicamente y con pistones ideales (sin fricción), están conectados por una válvula. Al inicio la válvula está cerrada, el cilindro $A$ tiene su pistón totalmente afuera y contiene un gas ideal **diatómico** a temperatura $T_i$, y el cilindro $B$ tiene su pistón totalmente adentro y, por lo tanto, no tiene gas. Luego la válvula se abre por completo y se succiona gas lentamente hacia el cilindro $B$, jalando su pistón hasta el final de su recorrido, mientras el pistón del cilindro $A$ se mantiene quieto. Si se ignora la capacidad térmica de los cilindros y pistones, la temperatura $T_f$ del gas al final de este proceso es:

# pistas
1. No entra ni sale calor, y el pistón se mueve lentamente. ¿Qué tipo de proceso es?
2. En una adiabática reversible, $TV^{\gamma-1}$ es constante.
3. Una molécula diatómica a temperatura ambiente tiene tres grados de libertad de traslación y dos de rotación. Con eso puedes hallar $\gamma$.

# errores

1. El gas se calentaría. Al empujar el pistón hace trabajo sin recibir calor, así que se enfría.
2. El exponente está invertido. Es $\gamma-1=\frac25$, no $\frac52$.
3. El gas se calentaría, y al hacer trabajo sin recibir calor debe enfriarse. Además, el exponente está invertido.
4. Usa $\gamma=\frac53$, el de un gas monoatómico. El gas es diatómico, con $\gamma=\frac75$.

# solución
**Paso 1: qué proceso es.** Los cilindros están aislados, así que no hay calor, y el pistón de $B$ se mueve lentamente. Es una expansión adiabática reversible. El gas empieza en el volumen $V$ del cilindro $A$ y termina ocupando los dos cilindros, que son idénticos: $V_f=2V$.

**Paso 2: el exponente de un gas diatómico.** A temperatura ambiente una molécula diatómica tiene tres grados de libertad de traslación y dos de rotación. La vibración está congelada. El teorema de equipartición da $\frac12R$ por mol para cada uno de los cinco:

$$C_V=\frac52R,\qquad C_P=C_V+R=\frac72R$$

$$\gamma=\frac{C_P}{C_V}=\frac75\quad\Rightarrow\quad\gamma-1=\frac25$$

**Paso 3: la temperatura final.** En una adiabática reversible de un gas ideal, $TV^{\gamma-1}$ es constante:

$$T_iV^{2/5}=T_f(2V)^{2/5}$$

El volumen $V$ se cancela:

$$T_f=2^{-2/5}\,T_i\approx0{,}76\,T_i$$

**Comprobación.** El gas hace trabajo sin recibir calor, así que debe enfriarse, y $0{,}76<1$. Un gas monoatómico terminaría en $2^{-2/3}\,T_i\approx0{,}63\,T_i$, más frío. Tiene sentido: el diatómico guarda más energía a la misma temperatura, y hacer trabajo lo enfría menos.

**Error común.** Usar $\gamma=5/3$, que es para un gas monoatómico, da $2^{-2/3}\,T_i$. Usar $\gamma$ en vez de $\gamma-1$ en el exponente es la relación entre $P$ y $V$, no entre $T$ y $V$.
