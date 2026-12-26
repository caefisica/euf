---
title: Trabajo y calor en un sólido que se dilata
topics: [procesos]
paper: false
---
# pt
Considere um bloco de densidade $\rho$ e volume $V_0$ que, sofrendo uma variação de temperatura $\Delta T>0$, dilata-se termicamente a uma pressão ambiente $P$ constante. Se $\gamma$ é o coeficiente de dilatação volumétrica do material constituinte do bloco e $c_B$ é seu calor específico, o módulo da razão entre o trabalho efetuado na expansão do sólido e o calor absorvido é:

- [x] $\dfrac{\gamma P}{\rho c_B}$.
- [ ] $\dfrac{\rho c_B}{\gamma P}$.
- [ ] $\dfrac{\gamma\rho c_B}{3}$.
- [ ] $\dfrac{\gamma P\rho}{c_B\Delta T}$.
- [ ] $\dfrac{\gamma P}{\rho c_B\Delta T}$.

# es
Considera un bloque de densidad $\rho$ y volumen $V_0$ que, al sufrir una variación de temperatura $\Delta T>0$, se dilata térmicamente a una presión ambiente $P$ constante. Si $\gamma$ es el coeficiente de dilatación volumétrica del material del bloque y $c_B$ es su calor específico, el módulo de la razón entre el trabajo hecho en la expansión del sólido y el calor absorbido es:

# pistas
1. A presión constante, el trabajo es $W=P\,\Delta V$.
2. El coeficiente volumétrico da $\Delta V$ directamente, sin factores 3.
3. Escribe la masa como $\rho V_0$ y divide.

# solución
**Trabajo.** El volumen crece $\Delta V=\gamma V_0\Delta T$ contra una presión constante:

$$W=P\,\Delta V=P\gamma V_0\,\Delta T$$

**Calor.** La masa del bloque es $\rho V_0$:

$$Q=\rho V_0\,c_B\,\Delta T$$

**Razón.** Se cancelan $V_0$ y $\Delta T$:

$$\frac WQ=\frac{\gamma P}{\rho c_B}$$

**Comprobación.** $\gamma P$ está en $\mathrm{Pa/K}$ y $\rho c_B$ en $\mathrm{J/(m^3\,K)}$, que es la misma unidad: la razón no tiene dimensiones. Para el acero a presión atmosférica sale del orden de $10^{-6}$. Por eso en un sólido casi todo el calor se queda como energía interna.

**Error común.** El factor 3 relaciona el coeficiente lineal con el volumétrico, $\gamma=3\alpha$. Aquí ya se da el volumétrico.
