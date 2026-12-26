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

# solución
En un gas ideal, $T$ constante implica $\dd U=0$. El calor absorbido es igual al trabajo:

$$\delta Q=P\dd V=\frac{nRT}{V}\dd V$$

Al dividir entre $T$ e integrar,

$$\Delta S=\int_{V_i}^{2V_i}\frac{nR}{V}\dd V=nR\ln\frac{2V_i}{V_i}=nR\ln(2)$$

**Comprobación.** La entropía aumenta, como debe ser cuando el gas absorbe calor y dispone de más volumen. Además es extensiva: con el doble de moles, el doble de $\Delta S$. Por eso $n$ no puede ir dividiendo.

**Error común.** Escribir $\ln(V_i/V_f)=\ln(0{,}5)$ cambia el signo: eso corresponde a la compresión de vuelta.
