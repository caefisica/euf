---
title: Entropía al duplicar la presión
topics: [entropia]
paper: false
---
# pt
Um mol de gás monoatômico ideal inicialmente a pressão $P_0$ ocupa um volume $V_0$. Ele é aquecido a volume constante até um estado final de equilíbrio no qual sua pressão é $2P_0$. Denotando a constante universal dos gases por $R$, a variação na entropia do gás durante esse processo é:

- [x] $1{,}5R\ln(2)$.
- [ ] $2{,}5R\ln(2)$.
- [ ] $3{,}5R\ln(4)$.
- [ ] $4{,}0R$.
- [ ] $1{,}5R$.

# es
Un mol de gas monoatómico ideal ocupa inicialmente un volumen $V_0$ a la presión $P_0$. Se calienta a volumen constante hasta un estado final de equilibrio en el que su presión es $2P_0$. Si $R$ es la constante universal de los gases, la variación de la entropía del gas durante este proceso es:

# pistas
1. La entropía es función de estado. Súmala a lo largo del calentamiento con $\dd S=\dd Q/T$.
2. A volumen constante, $\dd Q=C_V\,\dd T$. ¿Cuánto vale $C_V$ para este gas?
3. La ley del gas ideal te da $T_f/T_0$ a partir de las presiones.

# solución
A volumen constante el gas no hace trabajo, y $\dd Q=C_V\,\dd T$ con $C_V=\frac32R$:

$$\Delta S=\int_{T_0}^{T_f}\frac{C_V\,\dd T}{T}=\frac32R\ln\frac{T_f}{T_0}$$

Con el volumen fijo, la temperatura es proporcional a la presión: $T_f/T_0=2$. Entonces

$$\Delta S=1{,}5R\ln(2)$$

**Comprobación.** El calor recibido es $Q=\frac32R(2T_0-T_0)=1{,}5RT_0$. La entropía debe quedar entre $Q/(2T_0)=0{,}75R$ y $Q/T_0=1{,}5R$, y $1{,}5\ln2\,R\approx1{,}04R$ está en ese rango.

**Error común.** $1{,}5R$ sale de dividir todo el calor entre la temperatura inicial. Pero $T$ sube durante el proceso, y por eso hay que integrar. Con $C_P$ en lugar de $C_V$ sale $2{,}5R\ln(2)$, que vale a presión constante.
