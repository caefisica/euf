---
title: Presión bajo un cubo en reposo empujado por la arista superior
topics: [cuerpo-rigido]
paper: true
---
# pt
Um cubo homogêneo de massa $m$ e lado $L$ está em repouso sobre uma superfície horizontal, plana, dura e rugosa. Uma força externa de módulo $F>0$ é aplicada uniformemente sobre a aresta superior direita, como ilustrado na figura. A aceleração da gravidade é $-g\hat z$, o coeficiente de atrito estático entre o cubo e a superfície é $\mu$ e na região abaixo do cubo existe uma pressão $P(x)$, onde a coordenada $x$ varia no intervalo $-L/2\le x\le L/2$.

![Cubo sobre uma superfície horizontal. A força F aponta para a direita na aresta superior direita. O peso mg aponta para baixo a partir do centro. O eixo x é horizontal, com a origem embaixo do centro do cubo.](mc2a-cubo.svg)

Considere as seguintes afirmações:

I\. A força de atrito total entre o bloco e a superfície é $-\mu mg\hat x$.

II\. A pressão $P(x)=mg/L^2$ é constante.

III\. Pelo equilíbrio de forças, a pressão é tal que $L\displaystyle\int_{-L/2}^{L/2}\dd x\,P(x)=mg$.

IV\. Pelo equilíbrio de torques, a pressão é tal que $\displaystyle\int_{-L/2}^{L/2}\dd x\,xP(x)=F$.

Assinale a alternativa correta.

- [x] Apenas as afirmações III e IV são corretas.
- [ ] Apenas as afirmações I e II são corretas.
- [ ] Apenas as afirmações II e IV são corretas.
- [ ] Apenas a afirmação II é correta.
- [ ] Apenas as afirmações I e III são corretas.

# es
Un cubo homogéneo de masa $m$ y lado $L$ está en reposo sobre una superficie horizontal, plana, dura y rugosa. Se aplica una fuerza externa de módulo $F>0$ de manera uniforme sobre la arista superior derecha, como muestra la figura. La aceleración de la gravedad es $-g\hat z$, el coeficiente de rozamiento estático entre el cubo y la superficie es $\mu$ y en la región debajo del cubo existe una presión $P(x)$, donde la coordenada $x$ varía en el intervalo $-L/2\le x\le L/2$.

![Cubo sobre una superficie horizontal. La fuerza F apunta hacia la derecha en la arista superior derecha. El peso mg apunta hacia abajo desde el centro. El eje x es horizontal, con el origen debajo del centro del cubo.](mc2a-cubo.svg)

Considera las siguientes afirmaciones:

I\. La fuerza de rozamiento total entre el bloque y la superficie es $-\mu mg\hat x$.

II\. La presión $P(x)=mg/L^2$ es constante.

III\. Por el equilibrio de fuerzas, la presión cumple $L\displaystyle\int_{-L/2}^{L/2}\dd x\,P(x)=mg$.

IV\. Por el equilibrio de torques, la presión cumple $\displaystyle\int_{-L/2}^{L/2}\dd x\,xP(x)=F$.

Marca la alternativa correcta.

- [x] Solo las afirmaciones III y IV son correctas.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Solo las afirmaciones II y IV son correctas.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. El cubo está en reposo: la suma de fuerzas y la suma de torques valen cero.
2. El rozamiento estático no siempre vale $\mu N$. ¿Qué lo determina aquí?
3. Toma torques respecto al punto $x=0$ del suelo, por donde pasan la recta del peso y la del rozamiento. ¿Qué fuerza compensa el torque de $F$?

# errores
1. Usa el rozamiento máximo $\mu mg$ y una presión uniforme. El cubo está en reposo, así que el rozamiento vale lo que hace falta para equilibrar $F$, y una presión uniforme no compensa su torque.
2. IV es correcta, pero contradice a II: si $P$ fuera constante, $\int xP\,\dd x$ sería cero y no $F$.
3. Es la presión que habría sin la fuerza $F$. Con $F$ aplicada arriba, el cubo tiende a volcar y aprieta más el suelo por el lado derecho.
4. III es correcta, pero I toma el valor máximo del rozamiento estático. En reposo, el rozamiento es $-F\hat x$, y solo llega a $\mu mg$ cuando el cubo está por deslizar.

# solución
El cubo está en reposo, así que la suma de fuerzas y la suma de torques son cero. Con esas condiciones se revisa cada afirmación.

**Fuerzas horizontales (I).** Sobre el cubo actúan $F$ hacia la derecha y el rozamiento $f$:

$$F+f=0\quad\Rightarrow\quad f=-F$$

El rozamiento total es $-F\hat x$. El valor $\mu mg$ es solo el máximo posible. La afirmación I es **falsa**.

**Fuerzas verticales (III).** Una franja de la base de ancho $\dd x$ tiene área $L\,\dd x$ y recibe del suelo la fuerza $P(x)L\,\dd x$. La suma de todas equilibra el peso:

$$L\int_{-L/2}^{L/2}P(x)\,\dd x=mg$$

La afirmación III es **verdadera**.

**Torques (IV).** Tomamos torques respecto al punto $x=0$ del suelo. El peso pasa por ese punto y el rozamiento actúa a lo largo del suelo, así que ninguno de los dos da torque. Quedan dos:

- la fuerza $F$, a una altura $L$, con torque $FL$ en sentido horario;
- la presión: la franja en $x$ empuja hacia arriba con $P(x)L\,\dd x$ y brazo $x$, con torque antihorario $xP(x)L\,\dd x$.

Al igualarlos:

$$L\int_{-L/2}^{L/2}xP(x)\,\dd x=FL$$

Dividimos entre $L$:

$$\int_{-L/2}^{L/2}xP(x)\,\dd x=F$$

La afirmación IV es **verdadera**.

**Presión constante (II).** Si $P$ fuera constante, saldría de la integral y quedaría

$$P\int_{-L/2}^{L/2}x\,\dd x=0$$

Pero esa integral vale $F>0$. La afirmación II es **falsa**.

Solo III y IV son correctas.

**Comprobación.** $\int xP\,\dd x>0$ dice que la presión es mayor donde $x>0$, del lado derecho. Es lo esperado: $F$ tiende a volcar el cubo hacia la derecha.
