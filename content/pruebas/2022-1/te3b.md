---
title: Entropía del sistema al tocar un reservorio
topics: [entropia]
paper: false
---
# pt
Um pequeno sistema, à temperatura $T_S$, é colocado em contato com um reservatório térmico à temperatura $T_R$. A quantidade de calor trocado entre o sistema e o reservatório térmico é $\Delta Q=C(T_R-T_S)$, onde $C$ é a capacidade térmica do sistema. A mudança de entropia do sistema neste processo termodinâmico é

- [x] $C\ln(T_R/T_S)$
- [ ] $C\,(T_R/T_S+1)$
- [ ] $C\,(T_R/T_S-1)$
- [ ] $C\,(T_S/T_R+1)$
- [ ] $C\left[\ln(T_R/T_S)+T_S/T_R-1\right]$

# es
Un sistema pequeño, a temperatura $T_S$, se pone en contacto con un reservorio térmico a temperatura $T_R$. La cantidad de calor que intercambian el sistema y el reservorio es $\Delta Q=C(T_R-T_S)$, donde $C$ es la capacidad térmica del sistema. El cambio de entropía del sistema en este proceso termodinámico es

# pistas
1. La entropía es función de estado: puedes calcularla con un camino reversible entre los mismos estados inicial y final.
2. La temperatura del sistema cambia de $T_S$ a $T_R$ mientras recibe calor. Suma $\dd Q/T$ paso a paso, con $\dd Q=C\,\dd T$.

# errores

1. Con $T_R=T_S$ no pasa nada y el cambio debe ser cero. Esta expresión da $2C$.
2. Divide todo el calor entre la temperatura inicial $T_S$. La temperatura del sistema cambia durante el proceso, así que hay que integrar $C\,\dd T/T$.
3. Con $T_R=T_S$ no pasa nada y el cambio debe ser cero. Esta expresión da $2C$.
4. Es el cambio de entropía del universo. Incluye el del reservorio, $C(T_S/T_R-1)$, y se pide solo el del sistema.

# solución
La entropía es función de estado: su cambio depende solo de los estados inicial y final. Por eso se puede calcular con un proceso reversible que una esos estados, aunque el proceso real no lo sea. En él, $\dd S=\dd Q/T$.

**Sistema.** Su temperatura pasa de $T_S$ a $T_R$, porque el reservorio no cambia la suya. En cada paso reversible recibe $\dd Q=C\,\dd T$ a la temperatura $T$ que tiene en ese momento:

$$\Delta S_{\text{sis}}=\int_{T_S}^{T_R}\frac{C\,\dd T}{T}=C\left(\ln T_R-\ln T_S\right)$$

$$\Delta S_{\text{sis}}=C\ln\frac{T_R}{T_S}$$

El reservorio no entra en la respuesta: la pregunta es solo por el sistema.

**Comprobación.** Si $T_R>T_S$, el sistema se calienta y su entropía sube. Si $T_R<T_S$, se enfría y el logaritmo es negativo: su entropía baja. Eso no viola la segunda ley, porque la entropía del reservorio sube más.

**Error común.** Dividir todo el calor entre la temperatura inicial da $C(T_R/T_S-1)$, pero la temperatura del sistema cambia durante el proceso. La expresión $C\left[\ln(T_R/T_S)+T_S/T_R-1\right]$ es el cambio de entropía del universo, no el del sistema.
