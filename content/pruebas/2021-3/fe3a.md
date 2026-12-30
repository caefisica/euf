---
title: Volumen que explora una bacteria
topics: [probabilidad]
paper: true
---
# pt
Certas bactérias marinhas podem explorar seu entorno por meio de um processo em duas etapas. Elas deslocam-se em linha reta, com velocidades da ordem de $100\un{\mu m/s}$, durante cerca de $100\un{ms}$, e em seguida reorientam-se aleatoriamente em um curto período de tempo, repetindo o processo.

Indique, entre as opções abaixo, a ordem de grandeza do volume de água que uma dessas bactérias pode explorar em $\Delta t=10$ minutos. Dica: modele o movimento de uma bactéria como uma caminhada aleatória em 3 dimensões com passos descorrelacionados, e pense sobre qual é o comprimento de cada passo e sobre quantos "passos" a bactéria dará durante o tempo $\Delta t$.

- [x] $V\sim10^{-9}\un{m^3}$
- [ ] $V\sim10^{-3}\un{m^3}$
- [ ] $V\sim10^{-6}\un{m^3}$
- [ ] $V\sim10^{0}\un{m^3}$
- [ ] $V\sim10^{-12}\un{m^3}$

# es
Ciertas bacterias marinas pueden explorar su entorno mediante un proceso de dos etapas. Se desplazan en línea recta, con velocidades del orden de $100\un{\mu m/s}$, durante unos $100\un{ms}$, y luego se reorientan al azar en un tiempo corto, y repiten el proceso.

Indica, entre las opciones, el orden de magnitud del volumen de agua que una de estas bacterias puede explorar en $\Delta t=10$ minutos. Ayuda: modela el movimiento de la bacteria como una caminata aleatoria en 3 dimensiones con pasos no correlacionados, y piensa cuál es la longitud de cada paso y cuántos "pasos" dará la bacteria durante el tiempo $\Delta t$.

# pistas
1. Calcula la longitud de un paso, $\ell=v\tau$, y el número de pasos, $N=\Delta t/\tau$.
2. En una caminata aleatoria la distancia típica al punto de partida no crece como $N$, sino como $\sqrt N$.
3. El volumen explorado es del orden del cubo de esa distancia.

# errores

1. Exige un alcance de $10\un{cm}$. En diez minutos la bacteria solo nada $6\un{cm}$, aunque fuera en línea recta.
2. Exige un alcance de $1\un{cm}$. Con pasos al azar es $\ell\sqrt N\approx0{,}8\un{mm}$, unas diez veces menor.
3. Exige un alcance de $1\un m$. En diez minutos la bacteria solo nada $6\un{cm}$, aunque fuera en línea recta.
4. Corresponde a un alcance de $0{,}1\un{mm}$, solo diez pasos. Con $6000$ pasos al azar el alcance es de unos $\sqrt{6000}\approx77$ pasos.

# solución
La bacteria da pasos rectos y después de cada uno elige una dirección al azar. Es una caminata aleatoria: hay que hallar el largo del paso, el número de pasos y la distancia típica que alcanza.

**Largo de un paso.** Velocidad por tiempo:

$$\ell=(100\un{\mu m/s})(0{,}1\un s)$$

$$\ell=10\un{\mu m}=10^{-5}\un m$$

**Número de pasos.** En 10 minutos hay $600\un s$, y cada paso dura $0{,}1\un s$. El tiempo de reorientarse es corto y no se cuenta:

$$N=\frac{600\un s}{0{,}1\un s}=6000$$

**Distancia típica.** El desplazamiento total es la suma de los pasos, $\mathbf R=\sum_i\boldsymbol\ell_i$. Su cuadrado medio es

$$\langle R^2\rangle=\sum_i\langle\ell_i^2\rangle+\sum_{i\neq j}\langle\boldsymbol\ell_i\cdot\boldsymbol\ell_j\rangle$$

Los pasos no están correlacionados: el producto $\boldsymbol\ell_i\cdot\boldsymbol\ell_j$ es positivo tantas veces como negativo, y su promedio es cero. Quedan los $N$ términos iguales de la primera suma:

$$\langle R^2\rangle=N\ell^2\quad\Rightarrow\quad R\approx\ell\sqrt N$$

Como $\sqrt{6000}\approx77$,

$$R\approx77\times10^{-5}\un m\approx0{,}8\un{mm}$$

**Volumen.** La bacteria se mueve en tres dimensiones, dentro de una región de tamaño $R$. Para el orden de magnitud, $R\sim10^{-3}\un m$:

$$V\sim R^3\sim(10^{-3}\un m)^3=10^{-9}\un{m^3}$$

**Comprobación.** Con una esfera de radio $R$, $\frac43\pi R^3\approx2\times10^{-9}\un{m^3}$, el mismo orden de magnitud. Es cerca de un milímetro cúbico.

**Error común.** Usar $N\ell$ como distancia. Son $6\un{cm}$, lo que recorrería en línea recta, y su cubo es del orden de $10^{-4}\un{m^3}$. Las vueltas al azar reducen mucho el alcance.
