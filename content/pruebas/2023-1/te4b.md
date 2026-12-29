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

# errores

1. Usa $C_P=2{,}5R$, que vale a presión constante. Aquí lo constante es el volumen.
2. $3{,}5R$ es el calor específico a presión constante de un gas diatómico. Además, la temperatura se multiplica por 2, no por 4.
3. Es demasiado grande. Aunque todo el calor entrara a la temperatura inicial, la entropía subiría solo $1{,}5R$.
4. Divide todo el calor entre la temperatura inicial. La temperatura sube durante el proceso, y por eso hay que integrar.

# solución
La entropía es función de estado, así que $\Delta S$ se calcula por un calentamiento reversible a volumen constante, con $\dd S=\delta Q/T$.

**Calor recibido.** A volumen constante el gas no hace trabajo. La primera ley deja $\delta Q=\dd U$. Un mol de gas ideal monoatómico tiene $U=\frac32RT$, y entonces

$$\delta Q=C_V\dd T,\qquad C_V=\frac32R$$

**Cambio de entropía.** Se integra desde la temperatura inicial $T_0$ hasta la final $T_f$. $C_V$ es constante y sale de la integral:

$$\Delta S=\int_{T_0}^{T_f}\frac{\delta Q}{T}=\frac32R\int_{T_0}^{T_f}\frac{\dd T}{T}$$

$$\Delta S=\frac32R\ln\frac{T_f}{T_0}$$

**Razón de temperaturas.** La ecuación de estado de un mol es $PV=RT$. En los dos estados el volumen es $V_0$:

$$\frac{T_f}{T_0}=\frac{(2P_0)V_0/R}{P_0V_0/R}=2$$

**Resultado.**

$$\Delta S=\frac32R\ln(2)=1{,}5R\ln(2)$$

**Comprobación.** El calor recibido es $Q=\frac32R(2T_0-T_0)=1{,}5RT_0$. La entropía debe quedar entre $Q/(2T_0)=0{,}75R$ y $Q/T_0=1{,}5R$, y $1{,}5\ln2\,R\approx1{,}04R$ está en ese rango.

**Error común.** $1{,}5R$ sale de dividir todo el calor entre la temperatura inicial. Pero $T$ sube durante el proceso, y por eso hay que integrar. Con $C_P$ en lugar de $C_V$ sale $2{,}5R\ln(2)$, que vale a presión constante.
