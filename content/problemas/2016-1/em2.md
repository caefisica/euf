---
title: De las ecuaciones de Maxwell a las ondas
topics: [maxwell, ondas]
---

# pt

Considere as equações de Maxwell na forma diferencial e resolva cada item abaixo.

(a) Derive, mostrando todos os passos, as equações de onda no vácuo em sua forma vetorial para os campos elétrico e magnético. Lembre-se: $\nabla\times(\nabla\times\mathbf V)=\nabla(\nabla\cdot\mathbf V)\allowbreak-\nabla^2\mathbf V$ e $\nabla\cdot(\nabla\times\mathbf V)=0$.

(b) Escreva a equação de onda para uma função escalar qualquer $f(\vec r,t)$ e, comparando com as expressões obtidas no item (a), determine a velocidade de propagação para ambos os campos.

(c) Uma possível solução da equação obtida no item (a) é a solução do tipo onda plana linearmente polarizada. Suponha um campo eletromagnético do tipo onda plana linearmente polarizada que esteja se propagando na direção $\hat z$. Considerando que $\omega$ é a frequência angular, $k$ o número de onda, $E_0$ e $B_0$ as amplitudes dos campos elétrico e magnético, respectivamente, escreva explicitamente qual é o módulo e a direção de $\vec E$ e $\vec B$ em função da posição e do tempo.

(d) Partindo agora das equações de Maxwell na presença de cargas e correntes, derive a equação que relaciona as densidades de carga e de corrente elétrica (equação da continuidade). Que lei de conservação é expressa matematicamente por esta equação?

# es

Considera las ecuaciones de Maxwell en forma diferencial y resuelve cada parte.

(a) Deduce, mostrando todos los pasos, las ecuaciones de onda en el vacío en forma vectorial para los campos eléctrico y magnético. Recuerda: $\nabla\times(\nabla\times\mathbf V)=\nabla(\nabla\cdot\mathbf V)\allowbreak-\nabla^2\mathbf V$ y $\nabla\cdot(\nabla\times\mathbf V)=0$.

(b) Escribe la ecuación de onda para una función escalar cualquiera $f(\vec r,t)$ y, al compararla con las expresiones de (a), determina la velocidad de propagación de ambos campos.

(c) Una solución posible de la ecuación de (a) es la onda plana linealmente polarizada. Supón un campo electromagnético de este tipo que se propaga en la dirección $\hat z$. Si $\omega$ es la frecuencia angular, $k$ el número de onda, y $E_0$ y $B_0$ las amplitudes de los campos eléctrico y magnético, escribe explícitamente el módulo y la dirección de $\vec E$ y $\vec B$ en función de la posición y del tiempo.

(d) Ahora parte de las ecuaciones de Maxwell con cargas y corrientes, y deduce la ecuación que relaciona las densidades de carga y de corriente eléctrica (ecuación de continuidad). ¿Qué ley de conservación expresa esta ecuación?

# pistas

(a) Toma el rotacional de la ley de Faraday y usa la ley de Ampère-Maxwell en el lado derecho.

(b) En la ecuación de onda, el coeficiente de la segunda derivada en el tiempo es $1/v^2$.

(c) $\nabla\cdot\vec E=0$ no deja que el campo apunte en la dirección de propagación. La ley de Faraday da la dirección de $\vec B$.

(d) Toma la divergencia de la ley de Ampère-Maxwell.

# resultados

(a) $\nabla^2\vec E=\mu_0\varepsilon_0\dfrac{\partial^2\vec E}{\partial t^2}$ y $\nabla^2\vec B=\mu_0\varepsilon_0\dfrac{\partial^2\vec B}{\partial t^2}$

(b) $\nabla^2f=\dfrac1{v^2}\dfrac{\partial^2f}{\partial t^2}$, así que $v=\dfrac1{\sqrt{\mu_0\varepsilon_0}}=c$ para los dos campos.

(c) $\vec E=E_0\cos(kz-\omega t)\,\hat x$ y $\vec B=B_0\cos(kz-\omega t)\,\hat y$, con $\omega=ck$ y $B_0=E_0/c$.

Tu $\vec E$ puede apuntar en otra dirección perpendicular a $\hat z$. Lo que debe cumplirse es que $\vec E$, $\vec B$ y $\hat z$ sean perpendiculares entre sí, con $\vec E\times\vec B$ hacia $+\hat z$.

(d) $\dfrac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$. Expresa la conservación de la carga eléctrica.

# solución

(a) En el vacío, sin cargas ni corrientes, las ecuaciones de Maxwell son:

$$\nabla\cdot\vec E=0,\quad\nabla\cdot\vec B=0$$

$$\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\quad\nabla\times\vec B=\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$$

**Campo eléctrico.** Tomamos el rotacional de la ley de Faraday. Las derivadas en el espacio y en el tiempo se pueden intercambiar:

$$\nabla\times(\nabla\times\vec E)=-\frac{\partial}{\partial t}(\nabla\times\vec B)=-\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$$

La identidad del enunciado, con $\nabla\cdot\vec E=0$, da para el lado izquierdo:

$$\nabla\times(\nabla\times\vec E)=\nabla(\nabla\cdot\vec E)-\nabla^2\vec E=-\nabla^2\vec E$$

Igualamos las dos expresiones:

$$\nabla^2\vec E=\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$$

**Campo magnético.** Tomamos el rotacional de la ley de Ampère-Maxwell y usamos la de Faraday:

$$\nabla\times(\nabla\times\vec B)=\mu_0\varepsilon_0\frac{\partial}{\partial t}(\nabla\times\vec E)=-\mu_0\varepsilon_0\frac{\partial^2\vec B}{\partial t^2}$$

Como $\nabla\cdot\vec B=0$, el lado izquierdo es $-\nabla^2\vec B$:

$$\nabla^2\vec B=\mu_0\varepsilon_0\frac{\partial^2\vec B}{\partial t^2}$$

(b) Una función escalar $f(\vec r,t)$ que se propaga con velocidad $v$ cumple:

$$\nabla^2f=\frac1{v^2}\frac{\partial^2f}{\partial t^2}$$

En (a), cada componente de $\vec E$ y de $\vec B$ cumple esta ecuación, con $\mu_0\varepsilon_0$ en el lugar de $1/v^2$:

$$\frac1{v^2}=\mu_0\varepsilon_0\Rightarrow v=\frac1{\sqrt{\mu_0\varepsilon_0}}=c$$

Los dos campos se propagan a la velocidad de la luz.

(c) Una onda plana que avanza hacia $+\hat z$ depende de la posición y del tiempo solo por medio de $kz-\omega t$.

**Dirección de $\vec E$.** Como el campo solo depende de $z$, $\nabla\cdot\vec E=0$ queda $\partial E_z/\partial z=0$. La onda no tiene componente en $\hat z$, así que $\vec E$ es perpendicular a la propagación. Elegimos el eje $x$ en su dirección:

$$\vec E=E_0\cos(kz-\omega t)\,\hat x$$

**Relación entre $\omega$ y $k$.** Reemplazamos en la ecuación de onda. Cada derivada en $z$ da un factor $k$ y cada una en $t$, un factor $\omega$:

$$-k^2\vec E=-\frac{\omega^2}{c^2}\vec E\Rightarrow\omega=ck$$

**Campo magnético.** La única derivada que queda en el rotacional es $\partial E_x/\partial z$, en la dirección $\hat y$:

$$\nabla\times\vec E=\frac{\partial E_x}{\partial z}\,\hat y=-kE_0\sin(kz-\omega t)\,\hat y$$

Por la ley de Faraday, esto es $-\partial\vec B/\partial t$:

$$\frac{\partial\vec B}{\partial t}=kE_0\sin(kz-\omega t)\,\hat y$$

Integramos en el tiempo. La integral de $\sin(kz-\omega t)$ es $\cos(kz-\omega t)/\omega$, y dejamos fuera cualquier campo constante, que no es parte de la onda:

$$\vec B=\frac k\omega E_0\cos(kz-\omega t)\,\hat y=B_0\cos(kz-\omega t)\,\hat y$$

con $B_0=kE_0/\omega=E_0/c$. Los campos oscilan en fase, son perpendiculares entre sí y $\vec E\times\vec B$ apunta hacia $+\hat z$.

(d) Con cargas y corrientes usamos dos de las ecuaciones de Maxwell:

$$\nabla\cdot\vec E=\frac\rho{\varepsilon_0},\quad\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$$

Tomamos la divergencia de la segunda. La divergencia de un rotacional es cero:

$$0=\mu_0\nabla\cdot\vec J+\mu_0\varepsilon_0\frac{\partial}{\partial t}(\nabla\cdot\vec E)$$

Reemplazamos $\nabla\cdot\vec E=\rho/\varepsilon_0$ y dividimos entre $\mu_0$:

$$\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0$$

Expresa la **conservación de la carga eléctrica**: si la carga de una región disminuye, es porque sale como corriente por su superficie.
