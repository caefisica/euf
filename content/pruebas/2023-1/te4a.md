---
title: Entropía al cuadruplicar la presión
topics: [entropia]
paper: false
---
# pt
Um mol de gás monoatômico ideal inicialmente a pressão $P_0$ ocupa um volume $V_0$. Ele é aquecido a volume constante até um estado final de equilíbrio no qual sua pressão é $4P_0$. Denotando a constante universal dos gases por $R$, a variação na entropia do gás durante esse processo é:

- [x] $1{,}5R\ln(4)$.
- [ ] $2{,}5R\ln(2)$.
- [ ] $3{,}5R\ln(4)$.
- [ ] $4{,}0R$.
- [ ] $2{,}5R$.

# es
Un mol de gas monoatómico ideal ocupa inicialmente un volumen $V_0$ a la presión $P_0$. Se calienta a volumen constante hasta un estado final de equilibrio en el que su presión es $4P_0$. Si $R$ es la constante universal de los gases, la variación de la entropía del gas durante este proceso es:

# pistas
1. Usa $\dd S=\dd Q/T$. A volumen constante no hay trabajo.
2. ¿Cuánto vale $C_V$ para un mol de gas monoatómico?
3. A volumen constante, la temperatura crece en la misma proporción que la presión.

# solución
A volumen constante, $\dd Q=C_V\,\dd T$, con $C_V=\frac32R$ para un mol de gas monoatómico:

$$\Delta S=\int_{T_0}^{T_f}\frac{C_V\,\dd T}{T}=\frac32R\ln\frac{T_f}{T_0}$$

Como $PV=RT$ y el volumen no cambia, $T_f/T_0=P_f/P_0=4$. Entonces

$$\Delta S=1{,}5R\ln(4)$$

**Comprobación.** El gas recibe calor, así que su entropía sube: $1{,}5\ln4\approx2{,}08$ es positivo.

**Error común.** Con $C_P=2{,}5R$ sale otro coeficiente. Ese calor específico es para presión constante, y aquí lo constante es el volumen.
