---
title: Onda en un dieléctrico polarizada según 2x̂ − ŷ
topics: [ondas, materiales]
paper: true
---
# pt
Uma onda eletromagnética plana propaga-se ao longo da direção $\hat z$ num meio dielétrico, não magnético ($\mu=\mu_0$), homogêneo e isotrópico. O campo elétrico da onda é dado, em notação complexa, por $\mathbf E(z,t)=E_0\exp[i(kz-\omega t)]$ $(2\hat x-\hat y)$, com $k=1{,}2\times10^7\ \mathrm{m^{-1}}$, $\omega=3{,}0\times10^{15}\ \mathrm{Hz}$ e $E_0$ constante. Calcule: *i)* a velocidade de fase $v_f$ da onda; *ii)* o índice de refração $n$ do meio dielétrico; *iii)* o campo magnético $\mathbf B(z,t)$ da onda. A velocidade da luz no vácuo é $c=3{,}0\times10^8\ \mathrm{m/s}$.

- [x] $v_f=2{,}5\times10^8\ \mathrm{m/s}$; $n=1{,}2$; $\mathbf B(z,t)=\dfrac{kE_0}\omega$ $\exp[i(kz-\omega t)]$ $(\hat x+2\hat y)$
- [ ] $v_f=2{,}5\times10^8\ \mathrm{m/s}$; $n=1{,}2$; $\mathbf B(z,t)=\dfrac{kE_0}\omega$ $\exp[i(kz-\omega t)]$ $(\hat x-2\hat y)$
- [ ] $v_f=4{,}0\times10^8\ \mathrm{m/s}$; $n=7{,}5$; $\mathbf B(z,t)=-\dfrac{kE_0}\omega$ $\exp[i(kz-\omega t)]$ $(\hat x+2\hat y)$
- [ ] $v_f=4{,}0\times10^8\ \mathrm{m/s}$; $n=7{,}5$; $\mathbf B(z,t)=-\dfrac{kE_0}\omega$ $\exp[i(kz-\omega t)]$ $(\hat x-2\hat y)$
- [ ] $v_f=7{,}5\times10^8\ \mathrm{m/s}$; $n=4{,}0$; $\mathbf B(z,t)=\dfrac{kE_0}\omega$ $\exp[i(kz-\omega t)]$ $(2\hat x+\hat y)$

# es
Una onda electromagnética plana se propaga en la dirección $\hat z$ en un medio dieléctrico, no magnético ($\mu=\mu_0$), homogéneo e isótropo. El campo eléctrico de la onda está dado, en notación compleja, por $\mathbf E(z,t)=E_0\exp[i(kz-\omega t)]$ $(2\hat x-\hat y)$, con $k=1{,}2\times10^7\ \mathrm{m^{-1}}$, $\omega=3{,}0\times10^{15}\ \mathrm{Hz}$ y $E_0$ constante. Calcula: *i)* la velocidad de fase $v_f$ de la onda; *ii)* el índice de refracción $n$ del medio dieléctrico; *iii)* el campo magnético $\mathbf B(z,t)$ de la onda. La velocidad de la luz en el vacío es $c=3{,}0\times10^8\ \mathrm{m/s}$.

# pistas
1. La velocidad de fase sale de $\omega$ y $k$, y el índice de refracción la compara con $c$.
2. La ley de Faraday para una onda plana da $\mathbf B=\dfrac1\omega\,\mathbf k\times\mathbf E$.
3. Usa $\hat z\times\hat x=\hat y$ y $\hat z\times\hat y=-\hat x$.

# errores

1. El campo magnético no es perpendicular al eléctrico: $(2\hat x-\hat y)\cdot(\hat x-2\hat y)=4$.
2. El 4,0 sale de dividir al revés, $k/\omega$, y da una velocidad mayor que $c$. Con ese signo de $\mathbf B$, además, la onda iría hacia $-\hat z$.
3. Divide al revés, $k/\omega$, y obtiene una velocidad mayor que $c$. Además, su campo magnético no es perpendicular al eléctrico.
4. La velocidad es mayor que $c$ y no corresponde a $n=4{,}0$. Además, su campo magnético no es perpendicular al eléctrico.

# solución
**Velocidad de fase.** La fase de la onda es $kz-\omega t$. Un punto de fase constante cumple $kz-\omega t=\text{cte}$, y al derivar respecto del tiempo queda $\dd z/\dd t=\omega/k$:

$$v_f=\frac\omega k=\frac{3{,}0\times10^{15}}{1{,}2\times10^7}=2{,}5\times10^8\ \mathrm{m/s}$$

**Índice de refracción.** Es cuántas veces más lenta es la luz en el medio que en el vacío:

$$n=\frac c{v_f}=\frac{3{,}0}{2{,}5}=1{,}2$$

**Campo magnético.** La ley de Faraday es $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$. Los dos campos llevan el factor $\exp[i(kz-\omega t)]$. Derivarlo respecto de $z$ lo multiplica por $ik$, y respecto de $t$, por $-i\omega$. Con $\mathbf k=k\hat z$,

$$i\mathbf k\times\mathbf E=i\omega\mathbf B\quad\Rightarrow\quad\mathbf B=\frac1\omega\,\mathbf k\times\mathbf E=\frac k\omega\,\hat z\times\mathbf E$$

Usamos $\hat z\times\hat x=\hat y$ y $\hat z\times\hat y=-\hat x$ para el producto con la polarización:

$$\hat z\times(2\hat x-\hat y)=2\hat y+\hat x=\hat x+2\hat y$$

Entonces

$$\mathbf B=\frac{kE_0}\omega\,\exp[i(kz-\omega t)]\,(\hat x+2\hat y)$$

**Comprobación.** $\mathbf B$ tiene que ser perpendicular a $\mathbf E$:

$$(2\hat x-\hat y)\cdot(\hat x+2\hat y)=2-2=0$$

Además, $v_f< c$ y $n>1$, como corresponde a un dieléctrico común.

**Error común.** Un campo magnético con la dirección mal calculada falla esa prueba: el producto escalar no da cero.

**Un detalle del enunciado.** Da $\omega$ en Hz. Como es una frecuencia angular, su unidad es rad/s, y no hay que multiplicarla por $2\pi$.
