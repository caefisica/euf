---
title: "Barra inclinada en un campo magnético: ¿fuerza y torque no nulos?"
topics: [magnetostatica, induccion]
paper: false
---
# pt
Uma barra metálica muito fina, homogênea e de comprimento $d$ move-se sem girar e com velocidade constante $\vec v$. A velocidade $\vec v$ faz um ângulo $\theta\neq\frac\pi2$ com a barra, como mostrado na figura abaixo. A barra move-se numa região onde há um campo magnético constante e uniforme $\vec B$, perpendicular à barra e a $\vec v$. Qual(is) das seguintes afirmações é(são) verdadeira(s)?

I. Existe uma diferença de potencial elétrico não nula entre as extremidades da barra.
II. A força total devido a $\vec B$ sobre a barra é não nula.
III. O torque total devido a $\vec B$ sobre a barra é não nulo.

![Uma barra inclinada, que sobe para a direita. A velocidade v aponta para a direita e forma um ângulo agudo θ com a barra. O campo B entra na página.](em5a-barra.svg)

- [x] Apenas I e III
- [ ] I, II e III
- [ ] Apenas I e II
- [ ] Apenas II
- [ ] Apenas III

# es
Una barra metálica muy delgada, homogénea y de longitud $d$ se mueve sin girar y con velocidad constante $\vec v$. La velocidad $\vec v$ forma un ángulo $\theta\neq\frac\pi2$ con la barra, como muestra la figura. La barra se mueve en una región donde hay un campo magnético constante y uniforme $\vec B$, perpendicular a la barra y a $\vec v$. ¿Cuáles de las siguientes afirmaciones son verdaderas?

I. Hay una diferencia de potencial eléctrico no nula entre los extremos de la barra.
II. La fuerza total debida a $\vec B$ sobre la barra no es cero.
III. El torque total debido a $\vec B$ sobre la barra no es cero.

![Una barra inclinada, que sube hacia la derecha. La velocidad v apunta hacia la derecha y forma un ángulo agudo θ con la barra. El campo B entra en la página.](em5a-barra.svg)

- [x] Solo I y III
- [ ] I, II y III
- [ ] Solo I y II
- [ ] Solo II
- [ ] Solo III

# pistas
1. Los electrones libres de la barra se mueven con ella. ¿Hacia dónde los empuja $q\,\vec v\times\vec B$?
2. La barra es neutra, pero sus cargas se separan hacia los extremos. Suma las fuerzas magnéticas sobre las dos cargas.
3. Dos fuerzas opuestas aplicadas en puntos distintos pueden hacer girar un cuerpo. Mira si son paralelas a la barra.

# errores

1. Da por verdadera la II. La barra es neutra, así que las fuerzas sobre las cargas positivas y negativas se cancelan.
2. Da por verdadera la II, que es falsa, y por falsa la III. La fuerza total es cero, pero las fuerzas opuestas en los extremos hacen girar la barra.
3. Falla en las tres. La II es falsa, porque la barra es neutra, y la I y la III son verdaderas.
4. Da por falsa la I. El campo empuja las cargas positivas y negativas hacia extremos opuestos, y aparece una diferencia de potencial.

# solución
Las cargas de la barra se mueven con ella, así que el campo actúa sobre cada una con la fuerza $q\,\vec v\times\vec B$. Vemos qué hace esa fuerza con la barra.

**I es verdadera.** El vector $\vec v\times\vec B$ es perpendicular a $\vec v$ y vale $vB$, porque $\vec v$ y $\vec B$ son perpendiculares. La barra forma un ángulo $\theta$ con $\vec v$, así que la componente de $\vec v\times\vec B$ a lo largo de la barra es $vB\sen\theta$. Esa componente separa las cargas, hasta que el campo eléctrico interno $E$ la equilibra:

$$qE=qvB\sen\theta\quad\Rightarrow\quad E=vB\sen\theta$$

La diferencia de potencial es ese campo por la longitud:

$$\left|\Delta V\right|=vBd\sen\theta\neq0$$

**II es falsa.** La barra es neutra. La fuerza magnética sobre todas sus cargas es

$$\vec F=\left(\sum q\right)\vec v\times\vec B=0$$

En el equilibrio tampoco hay corriente, así que no aparece ninguna fuerza adicional.

**III es verdadera.** Un extremo queda con carga positiva y el otro con carga negativa. El campo empuja esas cargas en sentidos opuestos, y las dos fuerzas son perpendiculares a $\vec v$. Como $\theta\neq\frac\pi2$, no son paralelas a la barra y forman un par. Para calcularlo sumamos el torque de cada carga $q_i$, en la posición $\vec r_i$. La fuerza por unidad de carga es igual para todas y sale de la suma:

$$\vec\tau=\sum_i\vec r_i\times(q_i\,\vec v\times\vec B)=\vec p\times(\vec v\times\vec B)$$

donde $\vec p=\sum_iq_i\vec r_i$ es el momento dipolar de la barra, que apunta a lo largo de ella. El ángulo entre la barra y $\vec v\times\vec B$ es el complemento de $\theta$, y su seno es $\left|\cos\theta\right|$:

$$\left|\vec\tau\right|=p\,vB\left|\cos\theta\right|\neq0$$

**Comprobación.** Con $\theta=\frac\pi2$, las fuerzas quedan a lo largo de la barra y el torque es cero. Por eso el enunciado excluye ese ángulo.

**Error común.** Concluir que el torque es cero porque la fuerza total es cero. Un par de fuerzas opuestas tiene resultante nula y aun así hace girar.
