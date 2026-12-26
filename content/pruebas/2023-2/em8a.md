---
title: "Dos cilindros superpuestos con corrientes opuestas: P sobre el punto medio"
topics: [magnetostatica]
paper: true
---
# pt
A figura abaixo ilustra a seção reta de dois condutores cilíndricos paralelos idênticos e muito longos (parte cinza) que carregam, em sentidos opostos, densidades de corrente de módulo $J$ uniformemente distribuídas em seu interior. Essa distribuição de correntes é equivalente àquela advinda de dois cilindros paralelos muito longos de seção reta circular de raio $R$, cujos eixos distam de $d<R$, tal que as correntes se cancelem na parte superposta (região branca). Qual é o campo magnético $\vec B$ no ponto P, que está (verticalmente) a uma distância $a$ do ponto médio do segmento que une os eixos dos cilindros e é normal a eles?

![Seções de dois cilindros de raio R que se cruzam, com os eixos à distância d. Na parte cinza da esquerda a corrente J sai da página e na da direita a corrente −J entra. A parte comum é branca. O ponto P está na parte branca, a uma altura a acima do ponto médio entre os eixos.](em8a-cilindros.svg)

- [x] $\vec B=\dfrac12\mu_0Jd\hat y$
- [ ] $\vec B=\dfrac12\mu_0J\dfrac{ad}{R}\hat y$
- [ ] $\vec B=-\dfrac12\mu_0J\sqrt{\left(\dfrac d2\right)^2+a^2}\hat y$
- [ ] $\vec B=-\dfrac12\mu_0J\dfrac{\left(\frac d2\right)^2+a^2}{R}\hat y$
- [ ] $\vec B=\dfrac12\mu_0J\dfrac{\left(\left(\frac d2\right)^2+a^2\right)^{3/2}}{R^2}\hat y$

# es
La figura muestra la sección recta de dos conductores cilíndricos paralelos, idénticos y muy largos (parte gris), que llevan en sentidos opuestos densidades de corriente de módulo $J$, distribuidas de manera uniforme en su interior. Esa distribución de corrientes equivale a la de dos cilindros paralelos muy largos de sección circular de radio $R$, cuyos ejes están a una distancia $d<R$, de modo que las corrientes se cancelan en la parte superpuesta (región blanca). ¿Cuál es el campo magnético $\vec B$ en el punto P, que está (en vertical) a una distancia $a$ del punto medio del segmento que une los ejes de los cilindros y es normal a ellos?

![Secciones de dos cilindros de radio R que se cruzan, con los ejes a una distancia d. En la parte gris de la izquierda la corriente J sale de la página y en la de la derecha la corriente −J entra. La parte común es blanca. El punto P está en la parte blanca, a una altura a por encima del punto medio entre los ejes.](em8a-cilindros.svg)

# pistas
1. Usa superposición: halla el campo de cada cilindro completo por separado y luego suma.
2. Dentro de un cilindro con $J$ uniforme, la ley de Ampère da un campo de módulo $\frac12\mu_0J\rho$, donde $\rho$ es la distancia a su eje.
3. Escríbelo como vector: $\vec B=\frac12\mu_0\,\vec J\times\vec\rho$. Al sumar, fíjate en la diferencia entre los dos vectores $\vec\rho$.

# solución
Para un cilindro con densidad uniforme, la ley de Ampère con un círculo de radio $\rho<R$ da $B\,(2\pi\rho)=\mu_0J\pi\rho^2$. En forma vectorial,

$$\vec B=\frac{\mu_0}{2}\,\vec J\times\vec\rho$$

donde $\vec\rho$ va del eje del cilindro al punto. La corriente del cilindro izquierdo sale de la página, $\vec J=J\hat z$, y la del derecho entra, $-J\hat z$. P está dentro de los dos cilindros:

$$\vec B=\frac{\mu_0J}{2}\,\hat z\times\left(\vec\rho_1-\vec\rho_2\right)$$

La resta $\vec\rho_1-\vec\rho_2$ es el vector que va del eje izquierdo al derecho, $d\,\hat x$, sin importar dónde esté P. Como $\hat z\times\hat x=\hat y$,

$$\vec B=\frac12\mu_0Jd\,\hat y$$

El campo es uniforme en toda la región blanca y no depende de $a$.

**Comprobación.** Con $a=0$, cada cilindro da un campo $\frac12\mu_0J\frac d2$ hacia $+\hat y$, y la suma es $\frac12\mu_0Jd$.

**Error común.** Sumar los módulos de los dos campos. Cada uno es proporcional a $\sqrt{(d/2)^2+a^2}$, pero sus componentes en $x$ se cancelan y solo sobreviven las componentes en $y$.

**Un detalle del enunciado.** El texto dice $d<R$, pero en la figura $d$ es algo mayor que $R$. No afecta la respuesta: basta que P esté dentro de los dos círculos.
