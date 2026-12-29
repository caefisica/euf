---
title: Un bloque en un plano inclinado mientras sube el líquido
topics: [newton]
paper: false
---
# pt
A figura ilustra um bloco de densidade $\rho$ sobre um plano inclinado de ângulo $\alpha$ que é ligeiramente menor que o ângulo máximo de inclinação para que o bloco não deslize. O sistema todo está dentro de um recipiente com líquido de densidade $\rho'=\rho/2$ e cujo nível se eleva lentamente.

![Um bloco apoiado em um plano inclinado de ângulo α. O líquido cobre a parte baixa do plano e ainda não chega ao bloco.](mc2a-bloque-liquido.svg)

Desconsiderando os efeitos de arraste do líquido e assumindo que o coeficiente de atrito entre o bloco e o plano inclinado é **inalterado** pela presença do líquido, quais das afirmações a seguir são verdadeiras?

I. Assim que a camada de líquido atingir o bloco, a força normal entre o bloco e o plano inclinado começa a diminuir.
II. O bloco desliza assim que a camada de líquido o atingir.
III. O bloco desliza apenas após a camada de líquido submergir $1/2$ de seu volume.

- [x] Apenas I
- [ ] Apenas II
- [ ] Apenas III
- [ ] I e II
- [ ] I e III

# es
La figura muestra un bloque de densidad $\rho$ sobre un plano inclinado de ángulo $\alpha$, ligeramente menor que el ángulo máximo de inclinación para que el bloque no deslice. Todo el sistema está dentro de un recipiente con un líquido de densidad $\rho'=\rho/2$, cuyo nivel sube lentamente.

![Un bloque apoyado en un plano inclinado de ángulo α. El líquido cubre la parte baja del plano y todavía no llega al bloque.](mc2a-bloque-liquido.svg)

Sin considerar los efectos de arrastre del líquido y suponiendo que el coeficiente de fricción entre el bloque y el plano inclinado **no cambia** por la presencia del líquido, ¿cuáles de las siguientes afirmaciones son verdaderas?

I. En cuanto la capa de líquido alcanza el bloque, la fuerza normal entre el bloque y el plano inclinado empieza a disminuir.
II. El bloque desliza en cuanto la capa de líquido lo alcanza.
III. El bloque desliza solo después de que la capa de líquido sumerge $1/2$ de su volumen.

- [x] Solo I
- [ ] Solo II
- [ ] Solo III
- [ ] I y II
- [ ] I y III

# pistas
1. El líquido agrega una sola fuerza: el empuje, vertical hacia arriba.
2. El peso y el empuje son verticales. Júntalos en un peso aparente $P-E$ y descomponlo en las direcciones del plano.
3. Compara la fricción que hace falta para sostener el bloque con la máxima disponible, $\mu N$. ¿Depende esa comparación de $P-E$?

# errores

1. El bloque no desliza: el empuje reduce la fricción máxima y la componente del peso en la misma proporción. Además, la I es verdadera.
2. La condición $\tan\alpha\le\mu$ no depende de cuánto se sumerge el bloque, así que no hay una fracción a partir de la cual deslice. Además, la I es verdadera.
3. Acierta con la I, pero que baje la normal no basta para deslizar. También baja la fuerza que tira del bloque por el plano.
4. Acierta con la I, pero sumergir la mitad no cambia nada: la condición para no deslizar sigue siendo $\tan\alpha\le\mu$.

# solución
Sea $P$ el peso y $E$ el empuje, que crece con la fracción sumergida. Los dos son verticales y de sentido opuesto, así que el bloque se comporta como si pesara $P-E$.

**Equilibrio.** Con el bloque quieto, las fuerzas suman cero en cada dirección. El peso aparente $P-E$ se descompone según el plano:

- Perpendicular al plano, la normal sostiene la componente con el coseno: $N=(P-E)\cos\alpha$.
- A lo largo del plano, la fricción sostiene la componente con el seno: $F_\text{fr}=(P-E)\sen\alpha$.

**I es verdadera.** Por el principio de Arquímedes, $E$ es el peso del líquido desplazado. Cuando el líquido alcanza el bloque, $E$ empieza a crecer y $N$ disminuye.

**II y III son falsas.** La fricción estática llega como máximo a $\mu N$. El bloque no desliza mientras $F_\text{fr}\le\mu N$:

$$(P-E)\sen\alpha\le\mu(P-E)\cos\alpha$$

Como $P-E>0$, se divide entre $(P-E)\cos\alpha$ sin cambiar el sentido de la desigualdad:

$$\tan\alpha\le\mu$$

El factor $P-E$ se cancela. La condición es la misma que sin líquido, y ya se cumplía. El bloque no desliza con ninguna fracción sumergida.

**Comprobación.** Con el bloque todo sumergido, $E=P/2$. Entonces $P-E=P/2>0$: el bloque sigue apoyado, no flota, y la condición $\tan\alpha\le\mu$ vale durante toda la subida.

**Error común.** Ver que la normal baja y concluir que el bloque desliza. La fricción máxima baja, pero la componente del peso que hay que sostener baja en la misma proporción.

**Un detalle del enunciado.** La prueba impresa repite la opción "Apenas II". Aquí la segunda dice "Apenas III", que es la que falta. No cambia la respuesta.
