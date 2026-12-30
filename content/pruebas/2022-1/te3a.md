---
title: Entropía del universo al tocar un reservorio
topics: [entropia]
paper: true
---
# pt
Um pequeno sistema, à temperatura $T_S$, é colocado em contato com um reservatório térmico à temperatura $T_R$. A quantidade de calor trocado entre o sistema e o reservatório térmico é $\Delta Q=C(T_R-T_S)$, onde $C$ é a capacidade térmica do sistema. A mudança total de entropia do universo (formado pelo sistema e o reservatório) neste processo termodinâmico é

- [x] $C\left[\ln(T_R/T_S)+T_S/T_R-1\right]$
- [ ] $C\left[\ln(T_S/T_R)+T_S/T_R+1\right]$
- [ ] $C\left[\ln(T_R/T_S)+T_R/T_S-1\right]$
- [ ] $C\left[-\ln(T_R/T_S)+T_S/T_R-1\right]$
- [ ] $C\left[\ln(T_R/T_S)-T_S/T_R+1\right]$

# es
Un sistema pequeño, a temperatura $T_S$, se pone en contacto con un reservorio térmico a temperatura $T_R$. La cantidad de calor que intercambian el sistema y el reservorio es $\Delta Q=C(T_R-T_S)$, donde $C$ es la capacidad térmica del sistema. El cambio total de entropía del universo (formado por el sistema y el reservorio) en este proceso termodinámico es

# pistas
1. La entropía es función de estado: puedes calcularla con un camino reversible entre los mismos estados inicial y final.
2. La temperatura del sistema cambia de $T_S$ a $T_R$ mientras recibe calor. Suma $\dd Q/T$ paso a paso, con $\dd Q=C\,\dd T$.
3. La temperatura del reservorio no cambia. Recibe $-\Delta Q$, todo a $T_R$.

# errores

1. Con $T_R=T_S$ no pasa nada y el cambio debe ser cero. Esta expresión da $2C$.
2. Divide el calor del reservorio entre $T_S$ en lugar de $T_R$, y además le cambia el signo. Si el sistema se enfría, da un cambio negativo.
3. Invierte el signo del cambio de entropía del sistema. Si el sistema se calienta, da un cambio negativo, y la entropía del universo no puede bajar.
4. Invierte el signo del cambio de entropía del reservorio. Si el sistema se enfría, da un cambio negativo, y la entropía del universo no puede bajar.

# solución
La entropía es función de estado: su cambio depende solo de los estados inicial y final. Por eso se puede calcular con un proceso reversible que una esos estados, aunque el proceso real no lo sea. En él, $\dd S=\dd Q/T$.

**Sistema.** Su temperatura pasa de $T_S$ a $T_R$, porque el reservorio no cambia la suya. En cada paso reversible recibe $\dd Q=C\,\dd T$ a la temperatura $T$ que tiene en ese momento:

$$\Delta S_{\text{sis}}=\int_{T_S}^{T_R}\frac{C\,\dd T}{T}=C\left(\ln T_R-\ln T_S\right)$$

$$\Delta S_{\text{sis}}=C\ln\frac{T_R}{T_S}$$

**Reservorio.** Entrega el calor $\Delta Q=C(T_R-T_S)$ sin cambiar de temperatura. $T_R$ sale de la integral, y el signo es negativo porque el calor sale de él:

$$\Delta S_{\text{res}}=-\frac{\Delta Q}{T_R}=-\frac{C(T_R-T_S)}{T_R}$$

Se separa la fracción:

$$\Delta S_{\text{res}}=-C\left(1-\frac{T_S}{T_R}\right)=C\left(\frac{T_S}{T_R}-1\right)$$

**Universo.** Es la suma de los dos cambios:

$$\Delta S=C\left[\ln\frac{T_R}{T_S}+\frac{T_S}{T_R}-1\right]$$

**Comprobación.** Con $x=T_S/T_R$, el corchete es $x-1-\ln x$. Vale cero en $x=1$ y es positivo para cualquier otro $x$, tanto si el sistema se calienta como si se enfría. Es lo que pide la segunda ley.

**Error común.** Con los signos del reservorio al revés queda $C\left[\ln(T_R/T_S)-T_S/T_R+1\right]$, que es negativo cuando el sistema se enfría.
