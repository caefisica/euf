---
title: De Ω(E, V, N) a la densidad del gas
topics: [ensembles, entropia]
paper: false
---
# pt
O número de microestados acessíveis $\Omega(E,V,N)$ de um gás com $N$ átomos, encerrados em uma caixa de volume $V$ com energia entre $E$ e $E+\delta E$, é dado pela relação de proporcionalidade

$$\Omega(E,V,N)\propto E^{\frac{3N}{2}}V^N$$

Supondo que o gás se encontre a uma pressão $p=9\cdot10^4\ \mathrm{Pa}$ e a temperatura $T=300\ \mathrm K$, podemos dizer que a densidade $\rho=\frac NV$ deste gás multiplicada pela constante de Boltzmann $\kB$ é dada por:

- [x] $300\ \dfrac{\mathrm{Pa}}{\mathrm K}$
- [ ] $200\ \dfrac{\mathrm{Pa}}{\mathrm K}$
- [ ] $900\ \dfrac{\mathrm{Pa}}{\mathrm K}$
- [ ] $30\ \dfrac{\mathrm{Pa}}{\mathrm K}$
- [ ] $10\ \dfrac{\mathrm{Pa}}{\mathrm K}$

# es
El número de microestados accesibles $\Omega(E,V,N)$ de un gas con $N$ átomos, encerrados en una caja de volumen $V$ con energía entre $E$ y $E+\delta E$, está dado por la relación de proporcionalidad

$$\Omega(E,V,N)\propto E^{\frac{3N}{2}}V^N$$

Si el gas está a una presión $p=9\cdot10^4\ \mathrm{Pa}$ y a una temperatura $T=300\ \mathrm K$, la densidad $\rho=\frac NV$ de este gas multiplicada por la constante de Boltzmann $\kB$ es:

# pistas
1. Pasa de microestados a entropía con $S=\kB\ln\Omega$.
2. De $\dd E=T\,\dd S-p\,\dd V$ sale $\dfrac pT=\left(\dfrac{\partial S}{\partial V}\right)_{E,N}$.

# errores

1. $\kB\rho=p/T$, así que con esta presión el gas estaría a $450\un K$, no a $300\un K$.
2. $\kB\rho=p/T$, así que con esta presión el gas estaría a $100\un K$. Falta dividir entre el $3$ de $300\un K$.
3. Tiene la cifra correcta, pero es diez veces menor: $9\cdot10^4/300=300$.
4. $\kB\rho=p/T$, así que con esta presión el gas estaría a $9000\un K$, no a $300\un K$.

# solución
**De los microestados a la entropía.** La entropía de Boltzmann es $S=\kB\ln\Omega$. Se escribe $\Omega=C\,E^{3N/2}V^N$, donde $C$ no depende de $E$ ni de $V$. El logaritmo separa los factores:

$$S=\kB\left(\ln C+\frac{3N}2\ln E+N\ln V\right)$$

**De la entropía a la presión.** La primera ley para un proceso reversible, con $N$ fijo, es $\dd E=T\,\dd S-p\,\dd V$. Se despeja $\dd S$:

$$\dd S=\frac1T\,\dd E+\frac pT\,\dd V$$

El coeficiente de $\dd V$ es la derivada de $S$ respecto del volumen, con $E$ fija:

$$\frac pT=\left(\frac{\partial S}{\partial V}\right)_{E,N}$$

En $S$ solo el último término depende de $V$, y la derivada de $\ln V$ es $\frac1V$:

$$\frac pT=\frac{N\kB}V=\kB\rho$$

Es la ecuación del gas ideal, $pV=N\kB T$.

**El número.**

$$\kB\rho=\frac pT=\frac{9\cdot10^4\ \mathrm{Pa}}{300\ \mathrm K}=300\ \frac{\mathrm{Pa}}{\mathrm K}$$

**Comprobación.** El coeficiente de $\dd E$ da la otra ecuación del gas ideal:

$$\frac1T=\left(\frac{\partial S}{\partial E}\right)_{V,N}=\frac{3N\kB}{2E}\quad\Rightarrow\quad E=\frac32N\kB T$$

Es la energía de un gas monoatómico, como debe ser con ese $\Omega$.

**Atajo.** Si reconoces en $E^{3N/2}V^N$ el gas ideal monoatómico, basta con $\kB\rho=\frac pT$.
