---
title: Entropía al cuadruplicar el volumen a temperatura fija
topics: [entropia, procesos]
paper: false
---
# pt
Se $R$ é a constante universal dos gases, a variação de entropia de $n$ moles de um gás ideal quando este expande isotermicamente de um volume $V_i$ a um volume $V_f=4V_i$ é de:

- [x] $2nR\ln(2)$.
- [ ] $nR\ln(0{,}25)$.
- [ ] $2R\ln(2)/n$.
- [ ] $R\ln(0{,}25)/n$.
- [ ] $nR\ln(2)$.

# es
Si $R$ es la constante universal de los gases, la variación de entropía de $n$ moles de un gas ideal cuando se expande isotérmicamente de un volumen $V_i$ a un volumen $V_f=4V_i$ es:

# pistas
1. Usa un camino reversible: $\Delta S=\displaystyle\int\frac{\delta Q}{T}$.
2. La temperatura no cambia, así que la energía interna tampoco. Todo el calor se convierte en trabajo: $\delta Q=P\dd V$.
3. Con $P=nRT/V$ la temperatura se cancela y queda una integral de $1/V$.

# solución
En un gas ideal, $T$ constante implica $\dd U=0$. El calor absorbido es igual al trabajo:

$$\delta Q=P\dd V=\frac{nRT}{V}\dd V$$

Al dividir entre $T$ e integrar,

$$\Delta S=\int_{V_i}^{4V_i}\frac{nR}{V}\dd V=nR\ln\frac{4V_i}{V_i}=nR\ln(4)$$

Como $4=2^2$, queda

$$\Delta S=2nR\ln(2)$$

**Comprobación.** Cuadruplicar el volumen es duplicarlo dos veces, y cada duplicación aporta $nR\ln(2)$.

**Error común.** Escribir $\ln(V_i/V_f)=\ln(0{,}25)$ cambia el signo: eso corresponde a la compresión de vuelta. Y $n$ no puede ir dividiendo, porque la entropía es extensiva.
