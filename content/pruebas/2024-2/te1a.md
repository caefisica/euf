---
title: Un gas caliente toca un reservorio más frío
topics: [entropia]
paper: true
---
# pt
Considere um mol de um gás ideal, cuja capacidade térmica a volume constante é $C_v$, inicialmente em equilíbrio térmico à temperatura $T_0$. O gás é colocado em contato com um reservatório térmico a uma temperatura $T_R=T_0/2$, estando isolado o sistema formado pelo gás mais o reservatório térmico. Após o contato, por meio de um processo em que não há troca de matéria nem variação de volume, o sistema evolui para um novo estado de equilíbrio. A variação total de entropia nesse processo é

- [x] $\Delta S=C_v\left(1-\ln2\right)$.
- [ ] $\Delta S=C_v$.
- [ ] $\Delta S=C_v\ln2$.
- [ ] $\Delta S=C_v\left(1+\ln2\right)$.
- [ ] $\Delta S=0$.

# es
Considera un mol de un gas ideal, con capacidad térmica a volumen constante $C_v$, inicialmente en equilibrio térmico a la temperatura $T_0$. El gas se pone en contacto con un reservorio térmico a una temperatura $T_R=T_0/2$. El sistema formado por el gas y el reservorio está aislado. Después del contacto, mediante un proceso sin intercambio de materia ni variación de volumen, el sistema llega a un nuevo estado de equilibrio. La variación total de entropía en este proceso es

# pistas
1. La entropía total tiene dos partes: la del gas y la del reservorio. Calcula cada una por separado.
2. El gas cambia de temperatura, así que hay que integrar $\dd Q/T$ a volumen constante. El reservorio no cambia de temperatura.
3. El calor que pierde el gas es el que gana el reservorio: $Q=C_v(T_0-T_R)$.

# errores

1. Es solo la variación del reservorio. Falta la del gas, $-C_v\ln2$.
2. Es la variación del gas con el signo cambiado, y falta la del reservorio. El gas se enfría, así que su entropía baja.
3. Suma la variación del gas con signo positivo. El gas se enfría, así que aporta $-C_v\ln2$.
4. Eso valdría en un proceso reversible. Aquí el calor pasa entre cuerpos con temperaturas distintas y la entropía total aumenta.

# solución
La entropía es función de estado. El proceso real es irreversible, pero $\Delta S$ de cada parte se calcula por un camino reversible con los mismos estados inicial y final, con $\dd S=\delta Q/T$.

**Estado final.** El reservorio es tan grande que su temperatura no cambia. En el equilibrio el gas llega a esa temperatura, $T_0/2$.

**Gas.** El volumen no cambia, así que el gas no hace trabajo y $\delta Q=\dd U=C_v\dd T$:

$$\Delta S_{\text{gas}}=\int_{T_0}^{T_0/2}\frac{C_v\dd T}{T}=C_v\ln\frac{T_0/2}{T_0}$$

$$\Delta S_{\text{gas}}=C_v\ln\frac12=-C_v\ln2$$

**Calor intercambiado.** Lo que pierde el gas al enfriarse lo recibe el reservorio, porque el conjunto está aislado:

$$Q=C_v\left(T_0-\frac{T_0}2\right)=\frac{C_vT_0}2$$

**Reservorio.** Recibe $Q$ a temperatura constante $T_0/2$, que sale de la integral:

$$\Delta S_R=\frac{Q}{T_0/2}=\frac{C_vT_0/2}{T_0/2}=C_v$$

**Total.** La entropía se suma:

$$\Delta S=C_v\left(1-\ln2\right)$$

**Comprobación.** $1-\ln2\approx0{,}31>0$. El proceso es irreversible dentro de un sistema aislado, así que la entropía total debe crecer.

**Error común.** Si solo miras el reservorio obtienes $C_v$. Que la entropía del gas baje no viola la segunda ley, porque el gas no está aislado.
