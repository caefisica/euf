---
title: Componentes z y y de un espín 1/2 y retorno de su estado
topics: [evolucion, momento-angular]
paper: false
---
# pt
Considere que o hamiltoniano de uma partícula de spin 1/2 seja dado por

$$H=\frac{\hbar\Delta}{2}\hat\sigma_z,$$

onde $\Delta$ é uma constante positiva e $\hat\sigma_z$ representa a matriz de Pauli diagonal. Analise as seguintes afirmações sobre a evolução temporal do sistema e assinale abaixo a alternativa correta.

I. O valor médio da componente $z$ do spin da partícula será independente do tempo apenas se o seu estado inicial for um autoestado de $\hat\sigma_z$.
II. O valor médio da componente $y$ do spin da partícula será sempre zero independentemente do seu estado inicial.
III. A cada intervalo de tempo $\tau=2\pi/\Delta$ o vetor de estado da partícula retorna ao seu estado original, i. e., $\ket{\psi(t+2\pi/\Delta)}=\ket{\psi(t)}$.

- [x] As afirmações I, II e III estão incorretas
- [ ] Apenas a afirmação I está correta
- [ ] Apenas a afirmação II está correta
- [ ] Apenas a afirmação III está correta
- [ ] As afirmações I, II e III estão corretas

# es
Considera que el hamiltoniano de una partícula de espín 1/2 es

$$H=\frac{\hbar\Delta}{2}\hat\sigma_z,$$

donde $\Delta$ es una constante positiva y $\hat\sigma_z$ representa la matriz de Pauli diagonal. Analiza las siguientes afirmaciones sobre la evolución temporal del sistema y marca la alternativa correcta.

I. El valor medio de la componente $z$ del espín de la partícula será independiente del tiempo solo si su estado inicial es un autoestado de $\hat\sigma_z$.
II. El valor medio de la componente $y$ del espín de la partícula será siempre cero, sea cual sea su estado inicial.
III. Cada intervalo de tiempo $\tau=2\pi/\Delta$ el vector de estado de la partícula vuelve a su estado original, es decir, $\ket{\psi(t+2\pi/\Delta)}=\ket{\psi(t)}$.

- [x] Las afirmaciones I, II y III son incorrectas
- [ ] Solo la afirmación I es correcta
- [ ] Solo la afirmación II es correcta
- [ ] Solo la afirmación III es correcta
- [ ] Las afirmaciones I, II y III son correctas

# pistas
1. Escribe el estado inicial en la base de autoestados de $\hat\sigma_z$ y añade a cada uno su fase.
2. Un valor medio no cambia si su operador conmuta con $H$. ¿Depende eso del estado inicial?
3. Para el retorno, mira el factor $\ee^{\mp i\Delta\tau/2}$ y fíjate en el 2 del denominador.

# errores

1. La I falla por el «solo si». $\hat\sigma_z$ conmuta con $H$, así que $\mean{S_z}$ no varía con ningún estado inicial.
2. La II es falsa. Si el espín empieza en la dirección $x$, $\mean{S_y}=\frac\hbar2\sen\Delta t$.
3. La III es falsa. En ese tiempo el vector queda multiplicado por $\ee^{\mp i\pi}=-1$. El estado físico es el mismo, pero el vector no.
4. Ninguna lo es. $\mean{S_z}$ nunca varía, $\mean{S_y}$ puede oscilar y el vector de estado vuelve con el signo cambiado.

# solución
Los autoestados de $\hat\sigma_z$, $\ket{\mathord{+}}$ y $\ket{\mathord{-}}$, lo son también de $H$, con energías $\pm\hbar\Delta/2$. Cada uno gana la fase $\ee^{-iEt/\hbar}$. Un estado inicial $a\ket{\mathord{+}}+b\ket{\mathord{-}}$ evoluciona así:

$$\ket{\psi(t)}=a\,\ee^{-i\Delta t/2}\ket{\mathord{+}}+b\,\ee^{i\Delta t/2}\ket{\mathord{-}}$$

**I es falsa.** El valor medio de la componente $z$ es

$$\mean{S_z}=\frac\hbar2\left(|a|^2-|b|^2\right)$$

No depende del tiempo para **ningún** estado inicial, porque $\hat\sigma_z$ conmuta con $H$. La palabra «solo» la hace falsa.

**II es falsa.** Llamamos $c_+$ y $c_-$ a los dos coeficientes en el instante $t$. Con la matriz $\hat\sigma_y$,

$$\mean{S_y}=\frac\hbar2\left(-i\,c_+^*c_-+i\,c_-^*c_+\right)$$

Con $a=b=1/\sqrt2$, el primer producto es

$$c_+^*c_-=\frac12\,\ee^{i\Delta t/2}\,\ee^{i\Delta t/2}=\frac12\,\ee^{i\Delta t}$$

El segundo es su conjugado, y el paréntesis queda

$$\frac{\ee^{i\Delta t}-\ee^{-i\Delta t}}{2i}=\sen\Delta t$$

Entonces

$$\mean{S_y}=\frac\hbar2\,\sen\Delta t$$

que no es siempre cero.

**III es falsa.** En $\tau=2\pi/\Delta$ las fases son

$$\ee^{\mp i\Delta\tau/2}=\ee^{\mp i\pi}=-1$$

y entonces $\ket{\psi(t+\tau)}=-\ket{\psi(t)}$. El vector cambia de signo.

Las tres son incorrectas.

**Comprobación.** El espín medio gira alrededor de $z$ con velocidad angular $\Delta$: da una vuelta en $2\pi/\Delta$ y su componente $z$ no cambia. El vector de estado, en cambio, necesita $4\pi/\Delta$ para volver a ser el mismo, porque las fases llevan $\Delta/2$.

**Error común.** Dar III por buena porque un signo global no se puede medir. El estado físico sí es el mismo, pero la afirmación pide la igualdad de los vectores.
