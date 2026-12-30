---
title: Momento angular en un oscilador anisotrópico
topics: [momento-angular, oscilador]
paper: false
---
# pt
Considere uma partícula quântica de massa $m$ e sem spin sujeita a um potencial harmônico tridimensional anisotrópico, cujo hamiltoniano é dado por

$$\hat H=\frac{\hat p_x^2+\hat p_y^2+\hat p_z^2}{2m}+\frac12m\omega_{xy}^2(\hat x^2+\hat y^2)\allowbreak+\frac12m\omega_z^2\hat z^2$$

Analise as seguintes afirmações sobre esse sistema e identifique abaixo a alternativa correta.

I. O hamiltoniano do sistema comuta com os operadores $\hat{\mathbf L}^2$ e $\hat L_z$, sendo $\hat{\mathbf L}$ e $\hat L_z$, respectivamente, o operador momentum angular total e a sua componente ao longo da direção $z$.
II. Como o potencial ao qual a partícula está sujeita não é um potencial coulombiano, as relações de comutação $[\hat{\mathbf L}^2,\hat L_k]=0$, para $k=x,y$ e $z$, não são satisfeitas.
III. Dado que o potencial ao qual a partícula está sujeita tem simetria de rotação em torno do eixo $z$, os autovalores de $\hat L_z$ são contínuos, sendo zero o seu menor valor possível.

- [x] Nenhuma das afirmações está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Todas as afirmações estão corretas.

# es
Una partícula cuántica de masa $m$ y sin espín está sujeta a un potencial armónico tridimensional anisotrópico. Su hamiltoniano es

$$\hat H=\frac{\hat p_x^2+\hat p_y^2+\hat p_z^2}{2m}+\frac12m\omega_{xy}^2(\hat x^2+\hat y^2)\allowbreak+\frac12m\omega_z^2\hat z^2$$

Analiza las siguientes afirmaciones sobre este sistema e identifica la alternativa correcta.

I. El hamiltoniano del sistema conmuta con los operadores $\hat{\mathbf L}^2$ y $\hat L_z$, donde $\hat{\mathbf L}$ y $\hat L_z$ son el operador momento angular total y su componente a lo largo de la dirección $z$.
II. Como el potencial al que está sujeta la partícula no es coulombiano, las relaciones de conmutación $[\hat{\mathbf L}^2,\hat L_k]=0$, para $k=x,y$ y $z$, no se cumplen.
III. Como el potencial al que está sujeta la partícula tiene simetría de rotación alrededor del eje $z$, los autovalores de $\hat L_z$ son continuos, y cero es su menor valor posible.

- [x] Ninguna de las afirmaciones es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Todas las afirmaciones son correctas.

# pistas
1. $\hat H$ conmuta con una componente de $\hat{\mathbf L}$ si no cambia al rotar alrededor de ese eje. ¿Alrededor de qué ejes es simétrico este potencial?
2. $[\hat{\mathbf L}^2,\hat L_k]=0$ sale de la definición de $\hat{\mathbf L}$. ¿Aparece el potencial en esa cuenta?
3. La función de onda debe volver a su valor después de una vuelta completa alrededor de $z$. ¿Qué exige eso?

# errores

1. La I es falsa: $\hat H$ conmuta con $\hat L_z$, pero no con $\hat{\mathbf L}^2$. Para eso el potencial debería ser igual en todas las direcciones.
2. La II es falsa: $[\hat{\mathbf L}^2,\hat L_k]=0$ sale de la definición del momento angular y vale con cualquier potencial.
3. La III es falsa: los autovalores de $\hat L_z$ son $m_\ell\hbar$, con $m_\ell$ entero, y pueden ser negativos.
4. Las tres son falsas. $\hat H$ no conmuta con $\hat{\mathbf L}^2$, $[\hat{\mathbf L}^2,\hat L_k]=0$ vale siempre, y $\hat L_z$ tiene autovalores discretos.

# solución
Anisotrópico quiere decir $\omega_{xy}\ne\omega_z$. El potencial es simétrico al rotar alrededor de $z$, pero no alrededor de $x$ ni de $y$.

**Afirmación I: falsa.** Con $\hat L_z$ sí conmuta, por la simetría alrededor de $z$. Con $\hat{\mathbf L}^2$ no. Para verlo se separa el potencial en una parte central y un resto:

$$V=\frac12m\omega_{xy}^2r^2+\frac12m(\omega_z^2-\omega_{xy}^2)z^2$$

La energía cinética y la parte con $r^2$ no cambian en ninguna rotación, y conmutan con $\hat{\mathbf L}^2$. Queda $z^2$. En coordenadas esféricas $z^2=r^2\cos^2\theta$, y $\hat{\mathbf L}^2$ contiene derivadas en $\theta$. Basta un caso: se aplican los dos órdenes a una función $f(r)$, que no depende de los ángulos. Como $\hat{\mathbf L}^2f=0$,

$$[\hat{\mathbf L}^2,z^2]\,f=\hat{\mathbf L}^2(z^2f)$$

La parte angular de $z^2$ se escribe con polinomios de Legendre, $\cos^2\theta=\frac13+\frac23P_2(\cos\theta)$. El primer término tiene $\ell=0$ y el segundo $\ell=2$, con autovalor $\ell(\ell+1)\hbar^2=6\hbar^2$:

$$\hat{\mathbf L}^2(z^2f)=6\hbar^2\cdot\frac23P_2\,r^2f=4\hbar^2P_2(\cos\theta)\,r^2f\ne0$$

$\hat H$ no conmuta con $\hat{\mathbf L}^2$, y la afirmación pide las dos cosas.

**Afirmación II: falsa.** Las relaciones $[\hat{\mathbf L}^2,\hat L_k]=0$ salen de $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$ y de $[\hat x_j,\hat p_k]=i\hbar\delta_{jk}$. El potencial no aparece. Se cumplen en cualquier sistema.

**Afirmación III: falsa.** En función del ángulo $\varphi$ alrededor de $z$, las autofunciones de $\hat L_z$ son $\ee^{im_\ell\varphi}$. Deben repetirse después de una vuelta:

$$\ee^{im_\ell(\varphi+2\pi)}=\ee^{im_\ell\varphi}\quad\Rightarrow\quad\ee^{2\pi im_\ell}=1$$

Eso obliga a que $m_\ell$ sea entero. Los autovalores $m_\ell\hbar$ son discretos, y pueden ser negativos.

Ninguna de las tres es correcta.

**Comprobación.** Si $\omega_z=\omega_{xy}$, el término con $z^2$ desaparece. El potencial es central y la afirmación I pasa a ser verdadera. La anisotropía es lo que la hace falsa.

**Error común.** Creer que conmutar con $\hat L_z$ basta para conmutar con $\hat{\mathbf L}^2$. Para eso hace falta simetría alrededor de los tres ejes.
