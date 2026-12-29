---
title: Varilla que cae, descrita desde un extremo
topics: [lagrange, cuerpo-rigido]
paper: false
---
# pt
Uma haste muito fina e homogênea de massa $m$ e comprimento $L$ está inicialmente na posição vertical sobre uma superfície horizontal. A haste é perturbada e começa a cair, descrevendo um movimento no plano $xy$, sendo o eixo $y$ orientado verticalmente para cima. Sendo $g$ a aceleração da gravidade, $\mu$ o coeficiente de atrito cinético entre a haste e a superfície e $\theta$ o ângulo que a haste faz com a superfície, e desprezando a resistência do ar, considere as afirmações a seguir.

I\. Genericamente, quando confinada ao plano $xy$, a haste possui 3 graus de liberdade: $x_{\mathrm A}$, $y_{\mathrm A}$ e $\theta$, onde $(x_{\mathrm A},y_{\mathrm A})$ é a posição de uma das extremidades da haste.

II\. Se a haste deslizar mantendo o contato com a superfície, o sistema tem apenas 2 graus de liberdade independentes e a lagrangiana correspondente é

$$\mathcal L=\tfrac16mL^2\dot\theta^2-mg\left(\tfrac12L\sen\theta+\mu x_{\mathrm{A}}\right).$$

III\. Se a haste não deslizar e mantiver o contato com a superfície, o sistema tem apenas 1 grau de liberdade independente e a lagrangiana correspondente é

$$\mathcal L=\tfrac16mL^2\dot\theta^2-\tfrac12mgL\sen\theta.$$

Selecione a alternativa verdadeira.

- [x] Apenas as afirmações I e III são corretas.
- [ ] Apenas a afirmação I é correta.
- [ ] Apenas as afirmações II e III são corretas.
- [ ] Apenas as afirmações I e II são corretas.
- [ ] Todas as afirmações são corretas.

# es
Una varilla muy delgada y homogénea de masa $m$ y longitud $L$ está inicialmente en posición vertical sobre una superficie horizontal. La varilla se perturba y empieza a caer, con un movimiento en el plano $xy$, donde el eje $y$ apunta verticalmente hacia arriba. Sean $g$ la aceleración de la gravedad, $\mu$ el coeficiente de fricción cinética entre la varilla y la superficie y $\theta$ el ángulo que la varilla forma con la superficie. Desprecia la resistencia del aire y considera las afirmaciones siguientes.

I\. En general, cuando está confinada al plano $xy$, la varilla tiene 3 grados de libertad: $x_{\mathrm A}$, $y_{\mathrm A}$ y $\theta$, donde $(x_{\mathrm A},y_{\mathrm A})$ es la posición de uno de los extremos de la varilla.

II\. Si la varilla resbala manteniendo el contacto con la superficie, el sistema tiene solo 2 grados de libertad independientes y el lagrangiano correspondiente es

$$\mathcal L=\tfrac16mL^2\dot\theta^2-mg\left(\tfrac12L\sen\theta+\mu x_{\mathrm{A}}\right).$$

III\. Si la varilla no resbala y mantiene el contacto con la superficie, el sistema tiene solo 1 grado de libertad independiente y el lagrangiano correspondiente es

$$\mathcal L=\tfrac16mL^2\dot\theta^2-\tfrac12mgL\sen\theta.$$

Marca la alternativa verdadera.

- [x] Solo las afirmaciones I y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo las afirmaciones II y III son correctas.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Todas las afirmaciones son correctas.

# pistas
1. Para ubicar un cuerpo rígido en un plano sirve cualquier punto suyo, no solo el centro de masa, junto con un ángulo.
2. Un lagrangiano de dos coordenadas debe tener la energía cinética de las dos. Búscala en la afirmación II.
3. Si el extremo apoyado está fijo, toda la energía cinética es de rotación alrededor de él, con momento de inercia $\frac13mL^2$.

# errores
1. Descarta III, que es cierta. Sin resbalar, la varilla gira alrededor del punto de apoyo, con momento de inercia $\frac13mL^2$, y eso da $T=\frac16mL^2\dot\theta^2$.
2. Acepta II, que es falsa: le falta la energía cinética de $x_{\mathrm A}$, y la fricción cinética no sale de un potencial. También descarta I, que es cierta.
3. Cambia III por II. En II falta la energía cinética de $x_{\mathrm A}$, y la fricción cinética no se puede poner como un potencial $\mu mgx_{\mathrm A}$.
4. Acepta II. Ese lagrangiano no tiene $\dot x_{\mathrm A}$ y trata la fricción cinética, que disipa energía, como si viniera de un potencial.

# solución
**I es verdadera.** La posición de un extremo y el ángulo determinan dónde está cada punto de la varilla. Son 3 coordenadas independientes.

**II es falsa.** Los grados de libertad sí son 2, pero el lagrangiano no es ese. Si A es el extremo apoyado, el centro de masa está en

$$x_{\mathrm{cm}}=x_{\mathrm A}+\frac L2\cos\theta,\qquad y_{\mathrm{cm}}=\frac L2\sen\theta$$

Se deriva en el tiempo:

$$\dot x_{\mathrm{cm}}=\dot x_{\mathrm A}-\frac L2\dot\theta\sen\theta,\qquad\dot y_{\mathrm{cm}}=\frac L2\dot\theta\cos\theta$$

La energía cinética es la del centro de masa más la del giro alrededor de él, con momento de inercia $\frac1{12}mL^2$:

$$T=\frac m2\left(\dot x_{\mathrm{cm}}^2+\dot y_{\mathrm{cm}}^2\right)+\frac{mL^2}{24}\dot\theta^2$$

Al elevar al cuadrado, $\sen^2\theta+\cos^2\theta=1$ deja $\frac{mL^2}8\dot\theta^2$, y $\frac18+\frac1{24}=\frac16$:

$$T=\frac m2\dot x_{\mathrm A}^2-\frac{mL}2\,\dot x_{\mathrm A}\dot\theta\sen\theta+\frac{mL^2}6\dot\theta^2$$

Faltan los dos términos con $\dot x_{\mathrm A}$. Además, la fricción cinética disipa energía y su sentido depende de la velocidad, así que no se puede escribir como un potencial $\mu mgx_{\mathrm A}$. Entra en las ecuaciones de Lagrange como fuerza generalizada.

**III es verdadera.** Con el punto de apoyo fijo solo queda $\theta$. La varilla gira alrededor de su extremo, donde su momento de inercia es $\frac13mL^2$, y el centro de masa está a la altura $\frac L2\sen\theta$:

$$T=\frac12\left(\frac13mL^2\right)\dot\theta^2,\qquad V=\frac12mgL\sen\theta$$

$T-V$ es el lagrangiano de la afirmación.

**Comprobación.** La ecuación de movimiento de III es $\ddot\theta=-\dfrac{3g}{2L}\cos\theta$. En posición vertical, $\theta=\pi/2$, da cero: es un equilibrio, y por eso hay que perturbar la varilla para que caiga.
