---
title: Grados de libertad y lagrangiano de una varilla que cae
topics: [lagrange, cuerpo-rigido]
paper: false
---
# pt
Uma haste muito fina e homogênea de massa $m$ e comprimento $L$ está inicialmente na posição vertical sobre uma superfície horizontal. A haste é perturbada e começa a cair, descrevendo um movimento no plano $xy$, com o eixo $y$ orientado verticalmente para cima. Sendo $g$ a aceleração da gravidade, $\mu$ o coeficiente de atrito cinético entre a haste e a superfície e $\theta$ o ângulo que a haste faz com a superfície, e desprezando a resistência do ar, considere as afirmações a seguir.

I\. Genericamente, quando confinada ao plano $xy$, a haste possui 3 graus de liberdade: $x_{\mathrm{cm}}$, $y_{\mathrm{cm}}$ e $\theta$, onde $(x_{\mathrm{cm}},y_{\mathrm{cm}})$ é a posição do centro de massa da haste.

II\. Se a haste não deslizar e mantiver o contato com a superfície, o sistema tem apenas 1 grau de liberdade independente e a lagrangiana correspondente é

$$\mathcal L=\tfrac16mL^2\dot\theta^2-\tfrac12mgL\sen\theta.$$

III\. Se a haste deslizar mantendo o contato com a superfície, o sistema tem apenas 2 graus de liberdade independentes e a lagrangiana correspondente é

$$\mathcal L=\tfrac16mL^2\dot\theta^2-mg\left(\tfrac12L\sen\theta+\mu x_{\mathrm{cm}}\right).$$

Selecione a alternativa verdadeira.

- [x] Apenas as afirmações I e II são corretas.
- [ ] Apenas a afirmação I é correta.
- [ ] Apenas as afirmações II e III são corretas.
- [ ] Apenas as afirmações I e III são corretas.
- [ ] Todas as afirmações são corretas.

# es
Una varilla muy delgada y homogénea de masa $m$ y longitud $L$ está inicialmente en posición vertical sobre una superficie horizontal. La varilla se perturba y empieza a caer, con un movimiento en el plano $xy$, donde el eje $y$ apunta verticalmente hacia arriba. Sean $g$ la aceleración de la gravedad, $\mu$ el coeficiente de fricción cinética entre la varilla y la superficie y $\theta$ el ángulo que la varilla forma con la superficie. Desprecia la resistencia del aire y considera las afirmaciones siguientes.

I\. En general, cuando está confinada al plano $xy$, la varilla tiene 3 grados de libertad: $x_{\mathrm{cm}}$, $y_{\mathrm{cm}}$ y $\theta$, donde $(x_{\mathrm{cm}},y_{\mathrm{cm}})$ es la posición del centro de masa de la varilla.

II\. Si la varilla no resbala y mantiene el contacto con la superficie, el sistema tiene solo 1 grado de libertad independiente y el lagrangiano correspondiente es

$$\mathcal L=\tfrac16mL^2\dot\theta^2-\tfrac12mgL\sen\theta.$$

III\. Si la varilla resbala manteniendo el contacto con la superficie, el sistema tiene solo 2 grados de libertad independientes y el lagrangiano correspondiente es

$$\mathcal L=\tfrac16mL^2\dot\theta^2-mg\left(\tfrac12L\sen\theta+\mu x_{\mathrm{cm}}\right).$$

Marca la alternativa verdadera.

- [x] Solo las afirmaciones I y II son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo las afirmaciones II y III son correctas.
- [ ] Solo las afirmaciones I y III son correctas.
- [ ] Todas las afirmaciones son correctas.

# pistas
1. Cuenta los grados de libertad de un cuerpo rígido en un plano y resta uno por cada condición que se impone.
2. Si la varilla no resbala, gira alrededor del punto de apoyo. El momento de inercia respecto a un extremo es $\frac13mL^2$.
3. ¿Se puede escribir la fricción cinética como un término de energía potencial? ¿Y dónde está la energía cinética del movimiento horizontal?

# errores
1. Descarta II, que es cierta. Sin resbalar, la varilla gira alrededor del punto de apoyo, con momento de inercia $\frac13mL^2$, y eso da $T=\frac16mL^2\dot\theta^2$.
2. Acepta III, que es falsa: le falta la energía cinética de $x_{\mathrm{cm}}$, y la fricción cinética no sale de un potencial. También descarta I, que es cierta.
3. Cambia II por III. En III falta la energía cinética de $x_{\mathrm{cm}}$, y la fricción cinética no se puede poner como un potencial $\mu mgx_{\mathrm{cm}}$.
4. Acepta III. Ese lagrangiano no tiene $\dot x_{\mathrm{cm}}$ y trata la fricción cinética, que disipa energía, como si viniera de un potencial.

# solución
**I es verdadera.** Un cuerpo rígido en un plano necesita dos coordenadas para un punto y un ángulo para la orientación.

**II es verdadera.** El punto de apoyo está fijo, y eso quita dos grados de libertad: solo queda $\theta$. La varilla gira alrededor de su extremo, donde su momento de inercia es $\frac13mL^2$:

$$T=\frac12\left(\frac13mL^2\right)\dot\theta^2=\frac16mL^2\dot\theta^2$$

El centro de masa está a la altura $\frac L2\sen\theta$, así que $V=\frac12mgL\sen\theta$. La diferencia $T-V$ es el lagrangiano de la afirmación. La fricción estática no hace trabajo.

**III es falsa.** Los grados de libertad sí son 2, $x_{\mathrm{cm}}$ y $\theta$, pero el lagrangiano falla por dos razones:

- La energía cinética debe incluir el movimiento horizontal. Es la del centro de masa más la del giro alrededor de él, con momento de inercia $\frac1{12}mL^2$. El extremo toca el piso, así que $y_{\mathrm{cm}}=\frac L2\sen\theta$ y $\dot y_{\mathrm{cm}}=\frac L2\cos\theta\,\dot\theta$:

$$T=\frac m2\dot x_{\mathrm{cm}}^2+\frac{mL^2}{8}\cos^2\theta\,\dot\theta^2+\frac{mL^2}{24}\dot\theta^2$$

- La fricción cinética disipa energía. Su sentido depende de la velocidad y la normal no vale $mg$ mientras la varilla cae. No sale de un potencial $\mu mgx_{\mathrm{cm}}$: entra como fuerza generalizada en las ecuaciones de Lagrange.

**Comprobación.** Con el lagrangiano de III, $\dot x_{\mathrm{cm}}$ no aparece y $\partial\mathcal L/\partial x_{\mathrm{cm}}=-\mu mg$. La ecuación para $x_{\mathrm{cm}}$ sería $0=-\mu mg$, que es imposible.
