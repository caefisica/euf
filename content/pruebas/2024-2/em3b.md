---
title: Campo entre los conductores de un cable coaxial
topics: [magnetostatica]
paper: false
---
# pt
Um cabo coaxial é constituído por um cilindro condutor interno de raio $a$ envolto por uma casca cilíndrica externa condutora fina, coaxial ao cilindro interno e de raio $b>a$. O cilindro interno é percorrido por uma corrente $I$ uniformemente distribuída em sua seção reta. O cilindro externo é percorrido por uma corrente de mesma intensidade, uniformemente distribuída na sua superfície, mas que flui em sentido oposto à corrente no cilindro interno. Considerando que o eixo de simetria do cabo coaxial é o eixo $z$, qual é o campo magnético $\mathbf B$ na região $a<\rho<b$ entre os condutores?

- [x] $\mathbf B=\dfrac{\mu_0I}{2\pi\rho}\hat\varphi$
- [ ] $\mathbf B=\dfrac{\mu_0I}{4\pi\rho}\hat\varphi$
- [ ] $\mathbf B=\dfrac{\mu_0Ia}{2\pi\rho^2}\hat\varphi$
- [ ] $\mathbf B=\dfrac{\mu_0Ib}{2\pi\rho^2}\hat\varphi$
- [ ] $\mathbf B=\dfrac{\mu_0Ib}{2\pi a\rho}\hat\varphi$

# es
Un cable coaxial está formado por un cilindro conductor interno de radio $a$, rodeado por una cáscara cilíndrica conductora delgada, coaxial con él y de radio $b>a$. Por el cilindro interno circula una corriente $I$ distribuida de manera uniforme en su sección transversal. Por el cilindro externo circula una corriente de la misma intensidad, distribuida de manera uniforme en su superficie, pero en sentido opuesto a la del cilindro interno. El eje de simetría del cable es el eje $z$. ¿Cuál es el campo magnético $\mathbf B$ en la región $a<\rho<b$, entre los conductores?

# pistas
1. Por simetría, el campo rodea el eje y solo depende de $\rho$. Usa la ley de Ampère.
2. Toma una circunferencia de radio $\rho$ centrada en el eje, entre los dos conductores.
3. ¿Cuál de las dos corrientes atraviesa esa circunferencia?

# errores

1. Usa $4\pi\rho$ como longitud de la circunferencia, que es $2\pi\rho$.
2. Cae como $1/\rho^2$. Entre los conductores la corriente encerrada siempre es $I$, y eso obliga a que el campo caiga como $1/\rho$.
3. Cae como $1/\rho^2$ y depende de $b$. La cáscara externa queda fuera de la circunferencia de Ampère, así que su radio no interviene.
4. Le sobra el factor $b/a$. En la ley de Ampère solo entra la corriente encerrada, no los radios de los conductores.

# solución
La corriente va a lo largo del eje y tiene simetría cilíndrica. El campo da vueltas alrededor del eje, en la dirección $\hat\varphi$, y su módulo depende solo de $\rho$. Eso permite usar la ley de Ampère.

**La circulación.** Tomamos una circunferencia de radio $\rho$ centrada en el eje, con $a<\rho< b$. El campo es tangente a ella y tiene el mismo módulo en todos sus puntos:

$$B\,(2\pi\rho)=\mu_0I_{\text{enc}}$$

**La corriente encerrada.** El cilindro interno queda completo dentro de la circunferencia, porque $\rho>a$. La cáscara externa queda fuera, porque $\rho< b$, y no aporta. Entonces $I_{\text{enc}}=I$.

**El campo.** Dividimos entre $2\pi\rho$. Con la corriente interna en $+\hat z$, la regla de la mano derecha da el sentido $+\hat\varphi$:

$$\mathbf B=\frac{\mu_0I}{2\pi\rho}\,\hat\varphi$$

**Comprobación.** Es el campo de un hilo recto infinito con corriente $I$. Fuera del cable, $\rho>b$, la corriente encerrada es $I-I=0$ y el campo se anula: para eso sirve la cáscara.

**Error común.** Buscar $a$ o $b$ en la respuesta. Entre los conductores solo importa la corriente encerrada, no el tamaño de los cilindros.

**Un detalle del enunciado.** No dice hacia dónde va la corriente. La respuesta supone que en el cilindro interno fluye en el sentido de $+\hat z$.
