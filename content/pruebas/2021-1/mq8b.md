---
title: "Dos partículas idénticas: qué función es de cada tipo"
topics: [identicas]
paper: false
---
# pt
Considere as seguintes funções de onda para um sistema de duas partículas idênticas não interagentes.

$$\Psi(\mathbf r_1,\mathbf r_2)=\frac{1}{\sqrt2}\left[\psi_\alpha(\mathbf r_1)\psi_\beta(\mathbf r_2)+\psi_\alpha(\mathbf r_2)\psi_\beta(\mathbf r_1)\right]$$

$$\Phi(\mathbf r_1,\mathbf r_2)=\frac{1}{\sqrt2}\left[\psi_\alpha(\mathbf r_1)\psi_\beta(\mathbf r_2)-\psi_\alpha(\mathbf r_2)\psi_\beta(\mathbf r_1)\right]$$

onde os índices 1 e 2 nas coordenadas identificam cada partícula, e os índices $\alpha$ e $\beta$ representam conjuntos de números quânticos que especificam completamente os estados individuais.

Indique a alternativa correta.

- [x] As funções $\Psi(\mathbf r_1,\mathbf r_2)$ e $\Phi(\mathbf r_1,\mathbf r_2)$ representam, respectivamente, um sistema de bósons e um sistema de férmions.
- [ ] A função $\Psi(\mathbf r_1,\mathbf r_2)$ pode representar um sistema de partículas de *spin* semi-inteiro.
- [ ] A função $\Phi(\mathbf r_1,\mathbf r_2)$ pode representar um sistema de partículas de *spin* inteiro.
- [ ] As funções $\Psi(\mathbf r_1,\mathbf r_2)$ e $\Phi(\mathbf r_1,\mathbf r_2)$ representam, respectivamente, um sistema de férmions e um sistema de bósons.
- [ ] Um sistema de bósons deve ser representado pela composição $\big[\Psi(\mathbf r_1,\mathbf r_2)\allowbreak+\Phi(\mathbf r_1,\mathbf r_2)\big]/2$.

# es
Considera las siguientes funciones de onda para un sistema de dos partículas idénticas que no interactúan.

$$\Psi(\mathbf r_1,\mathbf r_2)=\frac{1}{\sqrt2}\left[\psi_\alpha(\mathbf r_1)\psi_\beta(\mathbf r_2)+\psi_\alpha(\mathbf r_2)\psi_\beta(\mathbf r_1)\right]$$

$$\Phi(\mathbf r_1,\mathbf r_2)=\frac{1}{\sqrt2}\left[\psi_\alpha(\mathbf r_1)\psi_\beta(\mathbf r_2)-\psi_\alpha(\mathbf r_2)\psi_\beta(\mathbf r_1)\right]$$

donde los índices 1 y 2 de las coordenadas identifican a cada partícula, y los índices $\alpha$ y $\beta$ representan conjuntos de números cuánticos que especifican por completo los estados individuales.

Indica la alternativa correcta.

- [x] Las funciones $\Psi(\mathbf r_1,\mathbf r_2)$ y $\Phi(\mathbf r_1,\mathbf r_2)$ representan, respectivamente, un sistema de bosones y un sistema de fermiones.
- [ ] La función $\Psi(\mathbf r_1,\mathbf r_2)$ puede representar un sistema de partículas de espín semientero.
- [ ] La función $\Phi(\mathbf r_1,\mathbf r_2)$ puede representar un sistema de partículas de espín entero.
- [ ] Las funciones $\Psi(\mathbf r_1,\mathbf r_2)$ y $\Phi(\mathbf r_1,\mathbf r_2)$ representan, respectivamente, un sistema de fermiones y un sistema de bosones.
- [ ] Un sistema de bosones debe representarse con la composición $\big[\Psi(\mathbf r_1,\mathbf r_2)\allowbreak+\Phi(\mathbf r_1,\mathbf r_2)\big]/2$.

# pistas
1. Intercambia $\mathbf r_1$ con $\mathbf r_2$ en cada función. ¿Cuál queda igual y cuál cambia de signo?
2. ¿Qué simetría deben tener los bosones? ¿Y los fermiones?
3. El espín entero corresponde a los bosones y el semientero a los fermiones.

# errores

1. Las partículas de espín semientero son fermiones, y su función debe cambiar de signo al intercambiarlas. $\Psi$ no cambia.
2. Las partículas de espín entero son bosones, y su función debe ser simétrica. $\Phi$ es antisimétrica.
3. Está invertido. $\Psi$ es simétrica y corresponde a bosones; $\Phi$ es antisimétrica y corresponde a fermiones.
4. Al sumarlas queda solo $\frac1{\sqrt2}\psi_\alpha(\mathbf r_1)\psi_\beta(\mathbf r_2)$, que no es simétrica ni antisimétrica. No sirve para partículas idénticas.

# solución
**El intercambio.** Se cambia $\mathbf r_1$ por $\mathbf r_2$ en cada función. En las dos, el primer término se convierte en el segundo y el segundo en el primero:

$$\Psi(\mathbf r_2,\mathbf r_1)=\frac{1}{\sqrt2}\big[\psi_\alpha(\mathbf r_2)\psi_\beta(\mathbf r_1)\allowbreak+\psi_\alpha(\mathbf r_1)\psi_\beta(\mathbf r_2)\big]=+\Psi(\mathbf r_1,\mathbf r_2)$$

$$\Phi(\mathbf r_2,\mathbf r_1)=\frac{1}{\sqrt2}\big[\psi_\alpha(\mathbf r_2)\psi_\beta(\mathbf r_1)\allowbreak-\psi_\alpha(\mathbf r_1)\psi_\beta(\mathbf r_2)\big]=-\Phi(\mathbf r_1,\mathbf r_2)$$

$\Psi$ es simétrica y $\Phi$ es antisimétrica.

**La regla.** El postulado de simetrización dice que el estado completo de un sistema de bosones idénticos es simétrico al intercambiar dos de ellos, y el de fermiones idénticos es antisimétrico. El teorema espín-estadística añade que los bosones tienen espín entero y los fermiones, semientero. Aquí $\alpha$ y $\beta$ especifican por completo cada estado, espín incluido, así que estas funciones son el estado completo.

- $\Psi$, simétrica: bosones, partículas de espín entero.
- $\Phi$, antisimétrica: fermiones, partículas de espín semientero.

La afirmación correcta es la que asigna, en ese orden, bosones a $\Psi$ y fermiones a $\Phi$. Las que dan espín semientero a $\Psi$ o espín entero a $\Phi$ tienen la simetría al revés.

**La composición de las dos.** Al sumarlas, el segundo término se cancela:

$$\frac{\Psi+\Phi}{2}=\frac{1}{\sqrt2}\psi_\alpha(\mathbf r_1)\psi_\beta(\mathbf r_2)$$

Este producto dice que la partícula 1 está en $\alpha$ y la 2 en $\beta$. Al intercambiarlas da otra función. No es simétrica ni antisimétrica, así que no sirve para partículas idénticas de ningún tipo.

**Comprobación.** Con $\alpha=\beta$, $\Phi=0$: dos partículas no pueden ocupar el mismo estado. Es el principio de exclusión de Pauli, que se cumple para fermiones.

**Error común.** Olvidar que $\alpha$ y $\beta$ incluyen el espín. Si fueran solo la parte espacial, dos electrones con espines en el estado singlete podrían tener una parte espacial simétrica como $\Psi$. El enunciado lo descarta al decir que los índices especifican por completo los estados.
