---
title: Corriente inducida por un imán que oscila en una espira
topics: [induccion]
paper: true
annulled: true
---
# pt
A figura abaixo representa um sistema massa-mola constituído por uma pequena barra magnética de massa $m$ acoplada a uma mola de constante $k$. A direção da magnetização da barra é indicada pelo vetor $\mathbf M$. A posição de equilíbrio do sistema coincide com o centro de uma espira circular, na qual o sentido positivo da corrente é indicado por uma seta.

![Barra magnética pendurada em uma mola, com o polo norte para cima e a magnetização M para cima. Embaixo há uma espira horizontal ligada a um amperímetro. A seta da corrente, na parte da frente da espira, aponta para a direita.](em8a-iman.svg)

Em $t=0$, a mola é contraída e a barra parte do repouso em uma posição acima do plano da espira, passando a oscilar através da espira. Suponha que o raio da espira é muito maior do que a amplitude de oscilação e despreze efeitos de dissipação. Entre os gráficos abaixo, indique aquele que melhor representa a corrente $i(t)$ na espira, em unidades arbitrárias, como função do tempo $t$, medido em unidades de $2\pi/\omega$, sendo $\omega=\sqrt{k/m}$.

![Cinco gráficos de i contra t, de 0 a 1. I: parte do máximo e tem dois períodos, sempre positiva ou nula. II: um cosseno de um período. III: um seno de um período. IV: parte de zero, primeiro negativa, com dois períodos. V: constante e negativa até 0,5; depois, constante e positiva.](em8a-corrientes.svg)

- [x] IV
- [ ] V
- [ ] II
- [ ] II
- [ ] I

# es
La figura representa un sistema masa-resorte formado por una pequeña barra magnética de masa $m$ unida a un resorte de constante $k$. El vector $\mathbf M$ indica la dirección de la magnetización de la barra. La posición de equilibrio del sistema coincide con el centro de una espira circular, en la que una flecha indica el sentido positivo de la corriente.

![Barra magnética colgada de un resorte, con el polo norte hacia arriba y la magnetización M hacia arriba. Debajo hay una espira horizontal conectada a un amperímetro. La flecha de la corriente, en la parte delantera de la espira, apunta hacia la derecha.](em8a-iman.svg)

En $t=0$, el resorte está comprimido y la barra parte del reposo en una posición por encima del plano de la espira, y empieza a oscilar a través de ella. Supón que el radio de la espira es mucho mayor que la amplitud de oscilación y desprecia los efectos de disipación. Entre los gráficos siguientes, indica el que mejor representa la corriente $i(t)$ en la espira, en unidades arbitrarias, en función del tiempo $t$, medido en unidades de $2\pi/\omega$, con $\omega=\sqrt{k/m}$.

![Cinco gráficos de i contra t, de 0 a 1. I: parte del máximo y tiene dos períodos, siempre positiva o nula. II: un coseno de un período. III: un seno de un período. IV: parte de cero, primero negativa, con dos períodos. V: constante y negativa hasta 0,5; después, constante y positiva.](em8a-corrientes.svg)

# pistas
1. El flujo del imán por la espira es máximo cuando está en el centro, y es igual a la misma distancia por arriba que por abajo.
2. ¿Cuántas veces pasa el imán por el centro en un período de la oscilación?
3. Al acercarse desde arriba, el flujo hacia arriba crece. Por la ley de Lenz, ¿qué sentido tiene la corriente?

# errores
1. Una corriente constante exige un flujo que cambie a ritmo constante. El imán parte del reposo, así que la corriente empieza en cero.
2. Un coseno empieza en su máximo, y en $t=0$ el imán está quieto. Además, el flujo se repite dos veces por período, no una.
3. Es el mismo gráfico que la opción anterior: la prueba lo repite. Empieza en su máximo con el imán en reposo.
4. Tiene la frecuencia correcta, pero empieza en su máximo y nunca cambia de signo. El flujo sube y baja, así que la corriente tiene que invertirse.

# solución
La corriente sigue a la fem inducida, $\mathcal E=-\dd\Phi/\dd t$. Basta saber cómo cambia el flujo del imán por la espira.

**Flujo.** Tratamos el imán como un dipolo de momento $\mathcal M$, dirigido hacia arriba, a una altura $z$ sobre el centro de una espira de radio $a$. Su flujo por la espira, con la normal hacia arriba, es

$$\Phi(z)=\frac{\mu_0\mathcal M}{2}\,\frac{a^2}{(a^2+z^2)^{3/2}}$$

Como la amplitud es mucho menor que $a$, usamos $(1+z^2/a^2)^{-3/2}\approx1-\frac32\,z^2/a^2$:

$$\Phi(z)\approx\frac{\mu_0\mathcal M}{2a}\left(1-\frac{3z^2}{2a^2}\right)$$

El flujo es máximo en el centro y depende de $z^2$: vale lo mismo arriba que abajo.

**Movimiento.** El imán parte del reposo en $z=z_0>0$:

$$z(t)=z_0\cos(\omega t)$$

**Fem.** Derivamos el flujo respecto al tiempo:

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=\frac{\mu_0\mathcal M}{2a}\,\frac{3}{2a^2}\,2z\dot z=\frac{3\mu_0\mathcal M}{2a^3}\,z\dot z$$

Con $\dot z=-\omega z_0\sen(\omega t)$ y $\sen(\omega t)\cos(\omega t)=\frac12\sen(2\omega t)$:

$$\mathcal E=-\frac{3\mu_0\mathcal M\,\omega z_0^2}{4a^3}\,\sen(2\omega t)$$

**Signo.** La flecha de la espira va hacia la derecha por delante. Vista desde arriba, es el sentido antihorario, que corresponde a la normal hacia arriba que usamos. La corriente en ese sentido es entonces

$$i(t)\propto-\sen(2\omega t)$$

Empieza en cero, primero es negativa y hace dos ciclos en un período del imán. Es el **gráfico IV**.

**Comprobación.** Al inicio el imán baja hacia la espira y el flujo hacia arriba crece. Por la ley de Lenz, la corriente se opone y crea un campo hacia abajo: va en sentido horario visto desde arriba, que es el negativo.

**Un detalle del enunciado.** Esta pregunta fue anulada. La prueba publicada no dice por qué, pero dos de sus opciones son iguales: las dos dicen II, y el gráfico III no aparece en ninguna.
