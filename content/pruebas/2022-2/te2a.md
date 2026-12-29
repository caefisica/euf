---
title: Entropía al duplicar el volumen a temperatura fija
topics: [entropia, procesos]
paper: false
---
# pt
Se $R$ é a constante universal dos gases, a variação de entropia de $n$ moles de um gás ideal quando este expande isotermicamente de um volume $V_i$ a um volume $V_f=2V_i$ é de:

- [x] $nR\ln(2)$.
- [ ] $nR\ln(0{,}5)$.
- [ ] $R\ln(2)/n$.
- [ ] $R\ln(0{,}5)/n$.
- [ ] $2nR\ln(2)$.

# es
Si $R$ es la constante universal de los gases, la variación de entropía de $n$ moles de un gas ideal cuando se expande isotérmicamente de un volumen $V_i$ a un volumen $V_f=2V_i$ es:

# pistas
1. Usa un camino reversible: $\Delta S=\displaystyle\int\frac{\delta Q}{T}$.
2. La temperatura no cambia, así que la energía interna tampoco. Todo el calor se convierte en trabajo: $\delta Q=P\dd V$.
3. Con $P=nRT/V$ la temperatura se cancela y queda una integral de $1/V$.

# errores

1. Invierte los volúmenes y sale negativa. Es la variación de la compresión de $2V_i$ a $V_i$; al expandirse, la entropía del gas aumenta.
2. La entropía es extensiva: con el doble de moles, la variación es el doble. Por eso $n$ multiplica y no divide.
3. Tiene dos errores: invierte los volúmenes, lo que cambia el signo, y divide entre $n$ en lugar de multiplicar.
4. Es la variación cuando el volumen se multiplica por 4, porque $\ln4=2\ln2$. Aquí solo se duplica.

# solución
La entropía es función de estado: $\Delta S$ solo depende del estado inicial y del final. Se calcula por el camino reversible más cómodo, la expansión isotérmica lenta, con $\dd S=\delta Q/T$.

**Primera ley.** Si $\delta Q$ es el calor que entra y $P\dd V$ el trabajo que hace el gas,

$$\dd U=\delta Q-P\dd V$$

La energía interna de un gas ideal depende solo de $T$. Como $T$ es constante, $\dd U=0$ y todo el calor se convierte en trabajo:

$$\delta Q=P\dd V$$

**Ecuación de estado.** De $PV=nRT$ se despeja $P=nRT/V$:

$$\delta Q=\frac{nRT}{V}\dd V$$

**Cambio de entropía.** Al dividir entre $T$, la temperatura se cancela:

$$\dd S=\frac{\delta Q}{T}=nR\,\frac{\dd V}{V}$$

Se integra desde $V_i$ hasta $V_f=2V_i$:

$$\Delta S=nR\int_{V_i}^{2V_i}\frac{\dd V}{V}=nR\left[\ln(2V_i)-\ln V_i\right]$$

$$\Delta S=nR\ln\frac{2V_i}{V_i}=nR\ln(2)$$

**Comprobación.** La entropía aumenta, como debe ser cuando el gas absorbe calor y dispone de más volumen. Además es extensiva: con el doble de moles, el doble de $\Delta S$. Por eso $n$ no puede ir dividiendo.

**Error común.** Escribir $\ln(V_i/V_f)=\ln(0{,}5)$ cambia el signo: eso corresponde a la compresión de vuelta.
