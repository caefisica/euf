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

# errores

1. Usa $C_P=2{,}5R$, que vale a presión constante. Además, la temperatura se multiplica por 4, no por 2.
2. $3{,}5R$ es el calor específico a presión constante de un gas diatómico. Aquí el gas es monoatómico y lo constante es el volumen: $1{,}5R$.
3. No tiene el logaritmo. La temperatura cambia durante el proceso, y al integrar $C_V\,\dd T/T$ sale $\ln(4)$.
4. Es el valor de $C_P$, no una variación de entropía. Falta el logaritmo, y a volumen constante se usa $C_V=1{,}5R$.

# solución
La entropía es función de estado, así que $\Delta S$ se calcula por un calentamiento reversible a volumen constante, con $\dd S=\delta Q/T$.

**Calor recibido.** A volumen constante el gas no hace trabajo. La primera ley deja $\delta Q=\dd U$. Un mol de gas ideal monoatómico tiene $U=\frac32RT$, y entonces

$$\delta Q=C_V\dd T,\qquad C_V=\frac32R$$

**Cambio de entropía.** Se integra desde la temperatura inicial $T_0$ hasta la final $T_f$. $C_V$ es constante y sale de la integral:

$$\Delta S=\int_{T_0}^{T_f}\frac{\delta Q}{T}=\frac32R\int_{T_0}^{T_f}\frac{\dd T}{T}$$

$$\Delta S=\frac32R\ln\frac{T_f}{T_0}$$

**Razón de temperaturas.** La ecuación de estado de un mol es $PV=RT$. En los dos estados el volumen es $V_0$:

$$\frac{T_f}{T_0}=\frac{(4P_0)V_0/R}{P_0V_0/R}=4$$

**Resultado.**

$$\Delta S=\frac32R\ln(4)=1{,}5R\ln(4)$$

**Comprobación.** El gas recibe calor, así que su entropía sube: $1{,}5\ln4\approx2{,}08$ es positivo.

**Error común.** Con $C_P=2{,}5R$ sale otro coeficiente. Ese calor específico es para presión constante, y aquí lo constante es el volumen.
