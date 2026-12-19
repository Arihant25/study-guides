desc: The definitions, constructions, standard attacks and numbers of POIS 2026 on one page, for revision before the quizzes, the mid-sem and the end-sem.
lead: What to know by heart. Each block links to the page that explains it.

Cover the right side of each table and say it aloud. Then check.

{{times}}

## F.1 Definitions you may have to state {#defs 30}

PPT means probabilistic polynomial time. All of these must hold for every PPT adversary, except perfect secrecy, which must hold for every adversary at all.

| Notion | The adversary gets | It wins if | Chance of winning |
|---|---|---|---|
| Perfect secrecy | one ciphertext | it guesses $b$ | $\frac12$ exactly |
| EAV security | one ciphertext | it guesses $b$ | about $\frac12$ |
| CPA security | an encryption oracle, then one challenge | it guesses $b$ | about $\frac12$ |
| CCA security | encryption and decryption oracles | it guesses $b$ without decrypting the challenge | about $\frac12$ |
| MAC | a tagging oracle | it outputs a valid tag on a **new** message | negligible |
| Signature | $pk$ and a signing oracle | it outputs a valid signature on a **new** message | negligible |
| Collision resistance | the hash key $s$ | it finds $x\ne x'$ with $H^s(x)=H^s(x')$ | negligible |

In the table, "about $\frac12$" means at most $\frac12+\negl(n)$, and "negligible" means at most $\negl(n)$. Write the formula in the exam.

**Other definitions**

- **Perfect secrecy.** $\Pr[M=m\mid C=c]=\Pr[M=m]$ for every distribution of $M$. It is equivalent to $\Pr[\Enc_K(m)=c]=\Pr[\Enc_K(m')=c]$ for all $m,m',c$.
- **Negligible.** $f$ is negligible if for every polynomial $p$ there is an $N$ with $f(n)<1/p(n)$ for all $n>N$.
- **One-way function.** $f$ is easy to compute. Given $f(x)$ for a uniform $x$, every PPT adversary finds *some* preimage only with negligible probability.
- **Hard-core predicate.** $hc$ is easy to compute from $x$, but from $f(x)$ nobody can guess it with probability noticeably above $\frac12$.
- **PRG.** $G$ stretches $n$ bits to $\ell(n)>n$. No PPT distinguisher can tell $G(s)$ from a uniform string of the same length.
- **PRF.** With a uniform key, no PPT distinguisher with oracle access can tell $F_k$ from a uniformly random function.
- **Authenticated encryption.** CCA-secure, and no adversary can produce a valid new ciphertext.

## F.2 Constructions {#constructions 25}

| Name and use | Formula |
|---|---|
| **One-time pad**<br>perfect secrecy, once, with $\lvert k\rvert=\lvert m\rvert$ | $c=m\oplus k$ |
| **PRG encryption**<br>EAV security for one message | $c=m\oplus G(k)$ |
| **PRF encryption**<br>CPA security | $\langle r,\ F_k(r)\oplus m\rangle$ |
| **CBC mode**<br>CPA with a random $IV$ and a permutation | $c_i=F_k(m_i\oplus c_{i-1})$, $c_0=IV$ |
| **OFB mode**<br>CPA with a random $IV$ | $y_i=F_k(y_{i-1})$, $c_i=m_i\oplus y_i$ |
| **CTR mode**<br>CPA with a random $ctr$, and parallel | $c_i=m_i\oplus F_k(ctr+i)$ |
| **GGM tree**<br>a PRF from a PRG | $F_k(x)=G_{x_n}(\cdots G_{x_1}(k))$ |
| **PRF as a MAC**<br>a secure MAC for fixed length | $t=F_k(m)$ |
| **CBC-MAC**<br>a secure MAC for **fixed** length only | $t_i=F_k(t_{i-1}\oplus m_i)$, $t_0=0$ |
| **Merkle–Damgård**<br>collision resistance from $h$ to $H$ | $z_i=h(z_{i-1}\cat x_i)$, length block last |
| **HMAC**<br>a MAC from a hash | $H(k_o\cat H(k_i\cat m))$, with $k_o=k\oplus opad$ and $k_i=k\oplus ipad$ |
| **Encrypt-then-MAC**<br>CCA security with two independent keys | $c=\Enc_{k_E}(m)$, $t=\Mac_{k_M}(c)$ |
| **RSA**<br>a trapdoor permutation | $x\mapsto x^e$, $y\mapsto y^d$, $ed\equiv1\pmod{\varphi(N)}$ |
| **El Gamal**<br>CPA under DDH, never CCA | $\langle g^r,\ h^rm\rangle$, $h=g^x$ |
| **Shamir**<br>perfect $t$-out-of-$n$ sharing | $s_i=f(i)$, $\deg f\le t-1$, $f(0)=s$ |
| **Beaver triple**<br>a multiplication on shares | $xy=c+db+ea+de$, with $d=x-a$, $e=y-b$ |

## F.3 Attacks to try first {#attacks 15}

| If you see | Try |
|---|---|
| no randomness in encryption | encrypt $m_0$ yourself and compare |
| a pad used twice | XOR the two ciphertexts |
| XOR of blocks inside a MAC | swap blocks, or use the same block twice |
| no block index or no length | reorder, shorten or extend |
| part of the ciphertext is XORed with the message | flip a bit and ask for a decryption |
| multiplication, as in RSA and El Gamal | multiply by something known |
| two halves handled separately | mix halves from two queries |
| a hash $H(k\cat m)$ | extend the message (Merkle–Damgård) |
| a tag for CBC-MAC with any length | ask for $m$ and get $t$, then output $m\cat(m\oplus t)$ with tag $t$ |
| the same value under exponent 3 to three people | Chinese remainder theorem and cube root |
| a verifier that skips something | start from the signature and compute the message |

## F.4 Numbers and formulas {#numbers 15}

**Counting**

- Birthday. Among $q$ uniform values out of $N$, $\Pr[\text{collision}]\le\frac{q(q-1)}{2N}$. About $1.18\sqrt N$ values give probability $\frac12$.
- Guessing. The union bound says $\Pr[A\cup B]\le\Pr[A]+\Pr[B]$.

**Number theory**

- Fermat: $x^{p-1}\equiv1\pmod p$ for $p\nmid x$. Euler: $x^{\varphi(N)}\equiv1\pmod N$ for $\gcd(x,N)=1$.
- $\varphi(pq)=(p-1)(q-1)$.
- Chinese remainder theorem. If $up+vq=1$, then $x=b\,up+a\,vq$ solves $x\equiv a\pmod p$, $x\equiv b\pmod q$.
- Euler's criterion. $y^{(p-1)/2}\equiv1\pmod p$ exactly when $y$ is a nonzero square mod $p$. Otherwise it is $-1$.
- Lagrange at 0: $\lambda_i=\prod_{j\ne i}\frac j{j-i}$. The $\lambda_i$ add up to 1.

**Protocols**

- Agreement needs $n>3f$ without signatures, and $n>2f$ with them. Broadcast with signatures works for any $f<n$ in $f+1$ rounds.
- Proof of work: $p=T/2^{256}$, with $1/p$ expected tries.
- Selfish mining pays above $\alpha=\frac13$ for $\gamma=0$, and above $\frac{1-\gamma}{3-2\gamma}$ in general.

**Quantum**

- $\Pr[i]=|\bk{v_i}\psi|^2$. Gates satisfy $U^\dagger U=I$.
- $H\ket0=\ket+$, $H\ket1=\ket-$, $\text{CNOT}\ket{a,b}=\ket{a,a\oplus b}$.
- $X=\kb01+\kb10$, $Y=-i\kb01+i\kb10$, $Z=\kb00-\kb11$. All have eigenvalues $\pm1$.
- Each half of a Bell state is $I/2$.
- Teleportation: Bob applies $X$ if $M_2=1$, then $Z$ if $M_1=1$.
- CHSH: at most 2 with local realism, $2\sqrt2$ for the singlet state.
- Shor: if $r$ is even and $x^{r/2}\not\equiv-1$, then $\gcd(x^{r/2}\pm1,N)$ are factors.

## F.5 Sentences that earn marks {#sentences 10}

::: exam Templates
- **Attack.** The adversary asks for …, receives …, computes … and outputs …. It wins with probability …, which is not negligible. So the scheme is not … secure.
- **Reduction.** Suppose a PPT adversary $\adv$ breaks the scheme with non-negligible advantage $\varepsilon$. We build $\red$ that breaks … as follows. It receives …. It runs $\adv$ and answers each query by …. The view of $\adv$ is the same as in the real game because …. So $\red$ wins with probability …, which contradicts ….
- **Counterexample.** Let $F$ be secure. Define $F'$ by …. $F'$ is still secure because …. But the construction with $F'$ is broken by ….
- **Counting.** Fix any $m$ and $c$. The number of keys with $\Enc_k(m)=c$ is …, which does not depend on $m$. Keys are uniform, so ….
- **Simulator.** Given only the party's input and output, pick … uniformly. This has the same distribution as the real view because ….
:::
