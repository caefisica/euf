---
title: Temperatura a partir de las poblaciones de dos niveles
topics: [ensembles]
paper: false
---
# pt
Considere um conjunto de átomos idênticos, independentes, localizados e não interagentes em equilíbrio térmico com um reservatório à temperatura $T$. Cada átomo pode estar em um de dois níveis de energia não degenerados,

$$E_0=0,\quad E_1=\varepsilon,\quad\varepsilon>0.$$

Uma medida espectroscópica permite determinar as populações médias dos dois níveis e mostra que

$$\frac{N_1}{N_0}=\frac13,$$

onde $N_0$ e $N_1$ são, respectivamente, os números médios de átomos encontrados no estado fundamental e no estado excitado. Qual é a temperatura $T$ do sistema?

- [x] $T=\dfrac{\varepsilon}{k_B\ln3}$
- [ ] $T=\dfrac{\varepsilon}{3k_B}$
- [ ] $T=\dfrac{\varepsilon\ln3}{k_B}$
- [ ] $T=\dfrac{3\varepsilon}{k_B}$
- [ ] $T=\dfrac{\varepsilon}{k_B\ln2}$

# es
Considera un conjunto de átomos idénticos, independientes, localizados y sin interacción, en equilibrio térmico con un reservorio a temperatura $T$. Cada átomo puede estar en uno de dos niveles de energía no degenerados,

$$E_0=0,\quad E_1=\varepsilon,\quad\varepsilon>0.$$

Una medida espectroscópica permite determinar las poblaciones medias de los dos niveles y muestra que

$$\frac{N_1}{N_0}=\frac13,$$

donde $N_0$ y $N_1$ son, respectivamente, los números medios de átomos en el estado fundamental y en el estado excitado. ¿Cuál es la temperatura $T$ del sistema?

# pistas
1. En equilibrio, la probabilidad de cada nivel es proporcional a $e^{-E/k_BT}$.
2. Al dividir las dos poblaciones, la función de partición se cancela.
3. Toma el logaritmo de los dos lados para despejar $T$.

# errores
1. Trata la razón de poblaciones como si fuera proporcional a la energía. La relación es exponencial, y al despejar aparece un logaritmo.
2. Pone el logaritmo en el numerador. De $\varepsilon/(k_BT)=\ln3$, $T$ queda con $\ln3$ en el denominador.
3. Olvida el logaritmo e invierte la relación. Con esa temperatura, $N_1/N_0=e^{-1/3}\approx0{,}72$.
4. Usa 2 en lugar de 3. Con esa temperatura, el nivel excitado tendría la mitad de la población del fundamental, no la tercera parte.

# solución
En equilibrio térmico, la población de cada nivel sigue la distribución de Boltzmann.

**Razón de poblaciones.** Los niveles no son degenerados, así que cada uno pesa $e^{-E/k_BT}$. La función de partición se cancela al dividir:

$$\frac{N_1}{N_0}=\frac{e^{-\varepsilon/k_BT}}{e^0}=e^{-\varepsilon/k_BT}$$

**Con el dato.**

$$e^{-\varepsilon/k_BT}=\frac13$$

Tomamos el logaritmo:

$$-\frac{\varepsilon}{k_BT}=-\ln3$$

Despejamos la temperatura:

$$T=\frac{\varepsilon}{k_B\ln3}$$

**Comprobación.** $\ln3\approx1{,}1$, así que $k_BT\approx0{,}9\,\varepsilon$. Es razonable: con $k_BT$ parecido a $\varepsilon$, una parte importante de los átomos está excitada, pero menos de la mitad.
