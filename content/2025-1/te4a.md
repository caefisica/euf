---
title: Entropía al igualarse dos temperaturas
topics: [entropia]
paper: false
---
# pt
Considere um sistema isolado composto por dois subsistemas com mesmo volume, separados por uma parede rígida, impermeável e adiabática. Cada subsistema possui o mesmo número de mols de um gás ideal de capacidade térmica $C_v$, encontrando-se em equilíbrio térmico, nas temperaturas iniciais $T_0$ e $4T_0$, respectivamente. A partir de um certo instante, a parede muda de adiabática para diatérmica, permitindo apenas a troca de calor entre os subsistemas, de tal forma que o sistema evolui para um novo estado de equilíbrio. A variação total de entropia $\Delta S$ nesse processo vale

- [x] $\Delta S=C_v\ln\left(\dfrac{25}{16}\right)$
- [ ] $\Delta S=0$
- [ ] $\Delta S=C_v\ln2$
- [ ] $\Delta S=C_v\ln\left(\dfrac{5}{2}\right)$
- [ ] $\Delta S=C_v\ln\left(\dfrac{5}{4}\right)$

# es
Considera un sistema aislado compuesto por dos subsistemas del mismo volumen, separados por una pared rígida, impermeable y adiabática. Cada subsistema tiene el mismo número de moles de un gas ideal de capacidad térmica $C_v$ y está en equilibrio térmico, a las temperaturas iniciales $T_0$ y $4T_0$, respectivamente. A partir de cierto instante, la pared pasa de adiabática a diatérmica y permite solo el intercambio de calor entre los subsistemas, de modo que el sistema evoluciona hacia un nuevo estado de equilibrio. La variación total de entropía $\Delta S$ en este proceso vale

# pistas
1. Halla primero la temperatura final. Las dos capacidades térmicas son iguales y constantes.
2. A volumen constante, $\dd S=C_v\dd T/T$. Suma los cambios de los dos gases.

# solución
Los dos gases tienen la misma capacidad térmica y el sistema está aislado, así que la temperatura final es el promedio:

$$T_f=\frac{T_0+4T_0}{2}=\frac52\,T_0$$

El volumen de cada gas no cambia. La entropía de cada uno varía en $C_v\ln(T_f/T_i)$, y el total es

$$\Delta S=C_v\ln\frac{T_f}{T_0}+C_v\ln\frac{T_f}{4T_0}=C_v\ln\left(\frac52\cdot\frac58\right)=C_v\ln\left(\frac{25}{16}\right)$$

**Comprobación.** El sistema está aislado y el proceso es irreversible, así que $\Delta S$ debe ser positivo. Lo es, porque $25/16>1$.

**Error común.** Quedarse con $C_v\ln(5/2)$ cuenta solo el gas frío. El gas caliente pierde entropía, aunque menos de la que gana el frío.
