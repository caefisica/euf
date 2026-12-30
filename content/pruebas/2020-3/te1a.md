---
title: Trabajo en la expansión adiabática de un gas ideal
topics: [procesos]
paper: false
---
# en
The adiabatic expansion of an ideal gas is described by the equation $PV^\gamma=C$, in which $\gamma$ and $C$ are constants. The work done by the gas when it adiabatically expands from the state $(P_i,V_i)$ to the state $(P_f,V_f)$ is given by:

- [x] $\dfrac{P_fV_f-P_iV_i}{1-\gamma}$
- [ ] $P_fV_f$
- [ ] $\dfrac{P_i+P_f}{2}(V_f-V_i)$
- [ ] $(P_i+P_f)\dfrac{V_f-V_i}{2}$
- [ ] $\dfrac{P_fV_f-P_iV_i}{1+\gamma}$

# es
La expansión adiabática de un gas ideal cumple la ecuación $PV^\gamma=C$, donde $\gamma$ y $C$ son constantes. El trabajo que hace el gas al expandirse de forma adiabática del estado $(P_i,V_i)$ al estado $(P_f,V_f)$ es:

# pistas
1. $W=\int P\,\dd V$, con $P=CV^{-\gamma}$.
2. Al final, usa $C=P_iV_i^\gamma=P_fV_f^\gamma$.

# errores
1. No depende del estado inicial. Si no hubiera expansión, el trabajo tendría que ser cero.
2. Es el área bajo una recta entre los dos estados. La adiabática es una curva que pasa por debajo de esa recta.
3. También es el área bajo una recta entre los dos estados. La adiabática es una curva que pasa por debajo.
4. Al integrar $V^{-\gamma}$, el exponente queda $1-\gamma$, no $1+\gamma$. Además, daría un trabajo negativo.

# solución
Integramos la presión a lo largo de la adiabática.

**Integral.** Con $P=CV^{-\gamma}$:

$$W=\int_{V_i}^{V_f}CV^{-\gamma}\,\dd V=\frac{CV_f^{1-\gamma}-CV_i^{1-\gamma}}{1-\gamma}$$

**Constante.** En cada extremo, $C=PV^\gamma$, así que $CV_f^{1-\gamma}=P_fV_f$ y $CV_i^{1-\gamma}=P_iV_i$:

$$W=\frac{P_fV_f-P_iV_i}{1-\gamma}$$

**Comprobación.** Sin calor, $W=-\Delta U=-nc_V(T_f-T_i)$. Con $c_V=R/(\gamma-1)$ y $PV=nRT$ sale lo mismo. El gas se enfría al expandirse, así que el numerador es negativo. Como $1-\gamma<0$, el trabajo es positivo.
