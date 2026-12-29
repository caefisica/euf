---
title: Calor y trabajo en un bloque que se calienta
topics: [procesos]
paper: false
---
# pt
Considere um bloco de densidade $\rho$ e volume $V_0$ que, sofrendo uma variação de temperatura $\Delta T>0$, dilata-se termicamente a uma pressão ambiente $P$ constante. Se $\gamma$ é o coeficiente de dilatação volumétrica do material constituinte do bloco e $c_B$ seu calor específico, o módulo da razão entre o calor absorvido e o trabalho efetuado na expansão do sólido é:

- [x] $\dfrac{\rho c_B}{\gamma P}$.
- [ ] $\dfrac{\gamma P}{\rho c_B}$.
- [ ] $\dfrac{\gamma\rho c_B}{3}$.
- [ ] $\dfrac{c_B\Delta T}{\gamma P\rho}$.
- [ ] $\dfrac{\rho c_B\Delta T}{\gamma P}$.

# es
Considera un bloque de densidad $\rho$ y volumen $V_0$ que, al sufrir una variación de temperatura $\Delta T>0$, se dilata térmicamente a una presión ambiente $P$ constante. Si $\gamma$ es el coeficiente de dilatación volumétrica del material del bloque y $c_B$ su calor específico, el módulo de la razón entre el calor absorbido y el trabajo hecho en la expansión del sólido es:

# pistas
1. El calor es masa por calor específico por $\Delta T$. ¿Cuál es la masa del bloque?
2. El trabajo a presión constante es $P\,\Delta V$, y $\Delta V$ sale del coeficiente de dilatación.
3. Mira qué piden arriba y qué piden abajo en la razón.

# errores

1. Es la razón inversa, trabajo entre calor.
2. No depende de $P$, y el trabajo sí. El 3 relaciona el coeficiente lineal con el volumétrico, que aquí ya es el dato.
3. La densidad va en el numerador, porque el calor es proporcional a la masa. Además, $\Delta T$ se cancela.
4. $\Delta T$ está en el calor y en el trabajo, así que se cancela.

# solución
Se escriben el calor $Q$ y el trabajo $W$ en función de $V_0$ y $\Delta T$, que se cancelan al dividir.

**Calor.** La masa del bloque es su densidad por su volumen, $m=\rho V_0$, y no cambia al dilatarse:

$$Q=m\,c_B\,\Delta T=\rho V_0\,c_B\,\Delta T$$

El calor específico se toma a presión constante, porque así se calienta el bloque.

**Dilatación.** El coeficiente $\gamma$ dice qué fracción de su volumen crece el bloque por cada grado, $\gamma=\Delta V/(V_0\,\Delta T)$. Entonces

$$\Delta V=\gamma V_0\,\Delta T$$

**Trabajo.** Al crecer, el bloque empuja el aire que lo rodea, que está a presión $P$ constante. La presión sale de la integral:

$$W=\int P\dd V=P\,\Delta V$$

$$W=P\gamma V_0\,\Delta T$$

**Razón.** Se cancelan $V_0$ y $\Delta T$:

$$\frac QW=\frac{\rho V_0\,c_B\,\Delta T}{P\gamma V_0\,\Delta T}=\frac{\rho c_B}{\gamma P}$$

**Comprobación.** $\rho c_B$ está en $\mathrm{J/(m^3\,K)}$ y $\gamma P$ en $\mathrm{Pa/K}$, que es la misma unidad. La razón no tiene dimensiones. Además crece si $P$ baja: en el vacío el bloque se dilata sin hacer trabajo.

**Error común.** La razón inversa, $\gamma P/(\rho c_B)$, es trabajo entre calor. Vale cerca de $10^{-6}$ en un metal a presión atmosférica, mientras que la que se pide es enorme.
