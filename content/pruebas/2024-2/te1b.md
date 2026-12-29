---
title: Un gas frío toca un reservorio más caliente
topics: [entropia]
paper: true
---
# pt
Considere um mol de um gás ideal, cuja capacidade térmica a volume constante é $C_v$, inicialmente em equilíbrio térmico à temperatura $T_0$. O gás é colocado em contato com um reservatório térmico a uma temperatura $T_R=2T_0$, estando isolado o sistema formado pelo gás mais o reservatório térmico. Após o contato, por meio de um processo em que não há troca de matéria nem variação de volume, o sistema evolui para um novo estado de equilíbrio. A variação total de entropia nesse processo é

- [x] $\Delta S=C_v\left(\ln2-\dfrac12\right)$.
- [ ] $\Delta S=\dfrac{C_v}{2}$.
- [ ] $\Delta S=C_v\ln2$.
- [ ] $\Delta S=C_v\left(\ln2+\dfrac12\right)$.
- [ ] $\Delta S=0$.

# es
Considera un mol de un gas ideal, con capacidad térmica a volumen constante $C_v$, inicialmente en equilibrio térmico a la temperatura $T_0$. El gas se pone en contacto con un reservorio térmico a una temperatura $T_R=2T_0$. El sistema formado por el gas y el reservorio está aislado. Después del contacto, mediante un proceso sin intercambio de materia ni variación de volumen, el sistema llega a un nuevo estado de equilibrio. La variación total de entropía en este proceso es

# pistas
1. Suma dos variaciones: la del gas, que se calienta, y la del reservorio, que cede calor.
2. Para el gas, integra $C_v\dd T/T$ entre la temperatura inicial y la final.
3. El reservorio pierde el calor $C_v(T_R-T_0)$ sin cambiar de temperatura. Cuida el signo.

# errores

1. Es la variación del reservorio con el signo cambiado, y falta la del gas. El reservorio cede calor, así que su entropía baja.
2. Es solo la variación del gas. Falta la del reservorio, $-\frac{C_v}2$.
3. Suma la variación del reservorio con signo positivo. El reservorio cede calor, así que aporta $-\frac{C_v}2$.
4. Eso valdría en un proceso reversible. Aquí el calor pasa entre cuerpos con temperaturas distintas y la entropía total aumenta.

# solución
La entropía es función de estado. El proceso real es irreversible, pero $\Delta S$ de cada parte se calcula por un camino reversible con los mismos estados inicial y final, con $\dd S=\delta Q/T$.

**Estado final.** El reservorio es tan grande que su temperatura no cambia. En el equilibrio el gas llega a esa temperatura, $2T_0$.

**Gas.** El volumen no cambia, así que el gas no hace trabajo y $\delta Q=\dd U=C_v\dd T$:

$$\Delta S_{\text{gas}}=\int_{T_0}^{2T_0}\frac{C_v\dd T}{T}=C_v\ln\frac{2T_0}{T_0}=C_v\ln2$$

**Calor intercambiado.** Lo que gana el gas al calentarse lo entrega el reservorio, porque el conjunto está aislado:

$$Q=C_v\left(2T_0-T_0\right)=C_vT_0$$

**Reservorio.** Entrega $Q$ a temperatura constante $2T_0$, que sale de la integral. El signo es negativo porque pierde calor:

$$\Delta S_R=-\frac{Q}{2T_0}=-\frac{C_vT_0}{2T_0}=-\frac{C_v}{2}$$

**Total.** La entropía se suma:

$$\Delta S=C_v\left(\ln2-\frac12\right)$$

**Comprobación.** $\ln2-\frac12\approx0{,}19>0$, como exige la segunda ley para un proceso irreversible en un sistema aislado.

**Error común.** $C_v\ln2$ es solo la variación del gas. La pregunta pide la total, y el reservorio también cambia.
