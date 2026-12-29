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

# errores

1. Es la razón inversa, calor entre trabajo.
2. No depende de $P$, y sin presión externa no habría trabajo. El 3 relaciona el coeficiente lineal con el volumétrico, que aquí ya es el dato.
3. La densidad va en el denominador, porque el calor es proporcional a la masa. Además, $\Delta T$ se cancela.
4. $\Delta T$ está en el trabajo y en el calor, así que se cancela.

# solución
Se escriben el trabajo $W$ y el calor $Q$ en función de $V_0$ y $\Delta T$, que se cancelan al dividir.

**Dilatación.** El coeficiente $\gamma$ dice qué fracción de su volumen crece el bloque por cada grado, $\gamma=\Delta V/(V_0\,\Delta T)$. Entonces

$$\Delta V=\gamma V_0\,\Delta T$$

**Trabajo.** Al crecer, el bloque empuja el aire que lo rodea, que está a presión $P$ constante. La presión sale de la integral:

$$W=\int P\dd V=P\,\Delta V$$

$$W=P\gamma V_0\,\Delta T$$

**Calor.** La masa del bloque es su densidad por su volumen, $m=\rho V_0$, y no cambia al dilatarse:

$$Q=m\,c_B\,\Delta T=\rho V_0\,c_B\,\Delta T$$

El calor específico se toma a presión constante, porque así se calienta el bloque.

**Razón.** Se cancelan $V_0$ y $\Delta T$:

$$\frac WQ=\frac{P\gamma V_0\,\Delta T}{\rho V_0\,c_B\,\Delta T}=\frac{\gamma P}{\rho c_B}$$

**Comprobación.** $\gamma P$ está en $\mathrm{Pa/K}$ y $\rho c_B$ en $\mathrm{J/(m^3\,K)}$, que es la misma unidad: la razón no tiene dimensiones. Para el acero a presión atmosférica sale del orden de $10^{-6}$. Por eso en un sólido casi todo el calor se queda como energía interna.

**Error común.** El factor 3 relaciona el coeficiente lineal con el volumétrico, $\gamma=3\alpha$. Aquí ya se da el volumétrico.
