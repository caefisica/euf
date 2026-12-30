---
title: Ciclo con adiabática, isoterma e isocora
topics: [ciclos, procesos]
---

# pt

Uma máquina térmica de um gás ideal monoatômico funciona de acordo com um ciclo que tem inicialmente uma expansão adiabática partindo de um estado $A$ de volume $V_0$ até um estado $B$ cujo volume é $rV_0$ (com $r>1$). O processo é seguido por uma contração isotérmica de $B$ até o estado $C$, que possui o mesmo volume de $A$. Finalmente, o ciclo se completa por uma compressão isovolumétrica de $C$ até $A$.

(a) Represente no diagrama $P-V$ o ciclo realizado por esta máquina térmica.

(b) Calcule (i) o trabalho total realizado pelo gás e (ii) o calor injetado no gás, ambos durante um ciclo completo. Deixe sua resposta em função de $r$, $\gamma\equiv c_P/c_V$ e das temperaturas extremas $T_{max}$ e $T_{min}$, que são, respectivamente, as temperaturas máxima e mínima entre as quais o ciclo opera. Lembre-se de que $c_P-c_V=R$.

(c) Determine o rendimento do ciclo.

(d) Escreva o rendimento do ciclo apenas em função de $T_{max}$ e $T_{min}$ (caso já não o tenha feito no item (c)). Considere o caso em que $T_{max}=2T_{min}>0$. Determine a razão entre o rendimento desta máquina e o rendimento de um ciclo de Carnot. Qual tem o maior rendimento? Isso faz sentido com o que se espera da segunda lei da termodinâmica? Justifique sua resposta.

# es

Una máquina térmica de un gas ideal monoatómico funciona con un ciclo que empieza con una expansión adiabática, desde un estado $A$ de volumen $V_0$ hasta un estado $B$ de volumen $rV_0$ (con $r>1$). Sigue una contracción isotérmica desde $B$ hasta el estado $C$, que tiene el mismo volumen que $A$. Por último, el ciclo se cierra con una compresión isocórica desde $C$ hasta $A$.

(a) Representa en el diagrama $P-V$ el ciclo que realiza esta máquina térmica.

(b) Calcula (i) el trabajo total que realiza el gas y (ii) el calor que recibe el gas, ambos durante un ciclo completo. Deja tu respuesta en función de $r$, $\gamma\equiv c_P/c_V$ y las temperaturas extremas $T_{max}$ y $T_{min}$, que son la máxima y la mínima entre las que opera el ciclo. Recuerda que $c_P-c_V=R$.

(c) Determina el rendimiento del ciclo.

(d) Escribe el rendimiento del ciclo solo en función de $T_{max}$ y $T_{min}$ (si aún no lo hiciste en (c)). Considera el caso $T_{max}=2T_{min}>0$. Determina la razón entre el rendimiento de esta máquina y el de un ciclo de Carnot. ¿Cuál tiene mayor rendimiento? ¿Es lo que se espera de la segunda ley de la termodinámica? Justifica tu respuesta.

# pistas

(a) En una expansión, la presión cae más rápido por una adiabática que por una isoterma.

(b) Usa la primera ley en cada tramo. ¿En cuál recibe calor el gas? La temperatura mínima es la de la isoterma.

(c) Divide el trabajo total entre el calor que recibe, no entre el calor neto.

(d) La adiabática relaciona $r$ con las dos temperaturas.

# resultados

(a) Tu gráfico debe tener la adiabática $AB$ por encima de la isoterma $BC$ y la recta vertical $CA$. El ciclo va en sentido horario.

![Ciclo en el plano P-V: A arriba en V₀, una curva baja hasta B en rV₀, otra más suave vuelve a C en V₀, y una recta vertical sube de C a A.](te1-ciclo.svg)

(b) Para $n$ moles:

**(i)** $W=\dfrac{nR}{\gamma-1}(T_{max}-T_{min})\allowbreak-nRT_{min}\ln r$

**(ii)** $Q=\dfrac{nR}{\gamma-1}(T_{max}-T_{min})$

(c) $\eta=1-\dfrac{(\gamma-1)T_{min}\ln r}{T_{max}-T_{min}}$

(d) $\eta=1-\dfrac{T_{min}}{T_{max}-T_{min}}\ln\dfrac{T_{max}}{T_{min}}$

Con $T_{max}=2T_{min}$, $\dfrac\eta{\eta_{Carnot}}=2(1-\ln2)\approx0{,}61$. Carnot tiene mayor rendimiento, como exige la segunda ley: ninguna máquina entre esas temperaturas puede superarlo.

# solución

(a) Marcamos los tres estados: $A$ y $C$ están en $V_0$, y $B$ en $rV_0$.

- **De $A$ a $B$**, adiabática: $PV^\gamma$ es constante.
- **De $B$ a $C$**, isoterma: $PV$ es constante.
- **De $C$ a $A$**, isocora: una recta vertical en $V_0$.

Las dos curvas se cortan en $B$. Como $\gamma>1$, la adiabática es más empinada. Al volver a $V_0$, la adiabática llega más arriba que la isoterma, así que $P_A>P_C$.

![Ciclo en el plano P-V: A arriba en V₀, una curva baja hasta B en rV₀, otra más suave vuelve a C en V₀, y una recta vertical sube de C a A.](te1-ciclo.svg)

El gas se expande por la curva de arriba y se comprime por la de abajo. El ciclo va en sentido horario y el trabajo total es positivo.

(b) **Temperaturas.** En una expansión adiabática el gas se enfría, así que $T_A>T_B$. La isoterma mantiene $T_C=T_B$. Entonces $T_{max}=T_A$ y $T_{min}=T_B=T_C$.

**Calor específico.** De $c_P-c_V=R$ y $\gamma=c_P/c_V$ sale $(\gamma-1)c_V=R$, es decir, $c_V=R/(\gamma-1)$.

Usamos la primera ley, $\Delta U=Q-W$, con $\Delta U=nc_V\Delta T$ para $n$ moles de gas ideal.

**Tramo $AB$**, adiabático. No hay calor, así que $W=-\Delta U$:

$$W_{AB}=nc_V(T_A-T_B)=\frac{nR}{\gamma-1}(T_{max}-T_{min})$$

**Tramo $BC$**, isotérmico. La energía interna no cambia, así que $Q=W$:

$$W_{BC}=\int_{rV_0}^{V_0}\frac{nRT_{min}}V\,dV=-nRT_{min}\ln r$$

Es negativo: el gas cede calor en este tramo.

**Tramo $CA$**, isocórico. No hay trabajo, así que $Q=\Delta U$:

$$Q_{CA}=nc_V(T_A-T_C)=\frac{nR}{\gamma-1}(T_{max}-T_{min})$$

Es positivo: aquí el gas recibe calor, y es el único tramo donde lo hace.

**(i) Trabajo total:**

$$W=W_{AB}+W_{BC}=\frac{nR}{\gamma-1}(T_{max}-T_{min})\allowbreak-nRT_{min}\ln r$$

**(ii) Calor recibido:**

$$Q=\frac{nR}{\gamma-1}(T_{max}-T_{min})$$

(c) El rendimiento es el trabajo total entre el calor recibido:

$$\eta=\frac WQ=1-\frac{nRT_{min}\ln r}{\dfrac{nR}{\gamma-1}(T_{max}-T_{min})}$$

Se cancela $nR$:

$$\eta=1-\frac{(\gamma-1)T_{min}\ln r}{T_{max}-T_{min}}$$

(d) **Eliminamos $r$.** En la adiabática, $TV^{\gamma-1}$ es constante. Entre $A$ y $B$:

$$T_{max}V_0^{\gamma-1}=T_{min}(rV_0)^{\gamma-1}\Rightarrow r^{\gamma-1}=\frac{T_{max}}{T_{min}}$$

Tomamos el logaritmo:

$$(\gamma-1)\ln r=\ln\frac{T_{max}}{T_{min}}$$

Es justo lo que aparece en (c):

$$\eta=1-\frac{T_{min}}{T_{max}-T_{min}}\ln\frac{T_{max}}{T_{min}}$$

**Caso $T_{max}=2T_{min}$.** El cociente $T_{min}/(T_{max}-T_{min})$ vale $1$:

$$\eta=1-\ln2\approx0{,}31$$

El ciclo de Carnot entre las mismas temperaturas tiene:

$$\eta_{Carnot}=1-\frac{T_{min}}{T_{max}}=\frac12$$

La razón es:

$$\frac\eta{\eta_{Carnot}}=2(1-\ln2)\approx0{,}61$$

**Segunda ley.** Carnot tiene mayor rendimiento, y es lo esperado: ninguna máquina que opere entre $T_{max}$ y $T_{min}$ puede superarlo. Esta rinde menos porque recibe el calor a temperaturas entre $T_{min}$ y $T_{max}$, y no todo a $T_{max}$.
