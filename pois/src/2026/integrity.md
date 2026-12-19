desc: Problem Set 2 of POIS 2026, taught and solved. Groups, hash functions, the birthday bound, Merkle-Damgard, MACs and their attacks, CCA security and authenticated encryption.
lead: All 29 questions of Problem Set 2. The first page hid messages. This one makes sure nobody changed them.

You need PRFs ([[1.7]]) and the CPA game ([[1.8]]) from the previous page.

{{times}}

## 2.1 Groups {#groups 40}

A **group** is a set $\G$ with one operation, written here as multiplication, that has four properties.

1. **Closed.** If $a,b\in\G$ then $ab\in\G$.
2. **Associative.** $(ab)c=a(bc)$.
3. **Identity.** There is an element $1$ with $1a=a1=a$.
4. **Inverses.** Each $a$ has some $a^{-1}$ with $aa^{-1}=a^{-1}a=1$.

A **subgroup** is a subset that is itself a group under the same operation. $\langle g\rangle$ means everything you can reach from $g$, the set $\{g^0,g^1,g^2,\dots\}$.

::: q PS2.1 | Powers of one element form a subgroup | count
$\G$ is a finite group and $g\in\G$. Show that $\langle g\rangle$ is a subgroup of $\G$. Is the set $\{g^0,g^1,\dots\}$ necessarily a subgroup when $\G$ is infinite?
== ask
Check the group properties for the set of powers of $g$. The only one that needs thought is the inverse. Then find an infinite group where it fails.
== use
In a finite group the powers must repeat at some point. So some positive power of $g$ equals 1.
== write
- **Closed.** $g^a\cdot g^b=g^{a+b}$, which is again a power of $g$.
- **Associative.** This is inherited from $\G$.
- **Identity.** $g^0=1$ is in the set.
- **Inverses.** $\G$ is finite, so the list $g^0,g^1,g^2,\dots$ must repeat. Say $g^i=g^j$ with $i<j$.
- Multiply both sides by $g^{-i}$. This gives $g^{m}=1$ with $m=j-i>0$.
- For any $g^a$ choose a multiple $tm\ge a$. Then $g^a\cdot g^{tm-a}=(g^m)^t=1$. So $g^{tm-a}$ is the inverse of $g^a$, and it is in the set because its exponent is not negative.
- So $\langle g\rangle$ is a subgroup.
- **Infinite case: no.** Take the integers $\Z$ with addition and $g=1$. The "powers" are $0,1,2,3,\dots$. The inverse of 1 is $-1$, which is not in the set.
:::

::: q PS2.2 | The product of two groups | count
Prove that if $\G,\mathbb H$ are groups, then $\G\times\mathbb H$ is a group.
== ask
$\G\times\mathbb H$ is the set of pairs $(g,h)$. Define how to multiply pairs and check the four properties.
== use
Do everything separately in each coordinate.
== write
- Define $(g_1,h_1)\cdot(g_2,h_2)=(g_1g_2,\ h_1h_2)$, using the operation of $\G$ in the first place and of $\mathbb H$ in the second.
- **Closed.** $g_1g_2\in\G$ and $h_1h_2\in\mathbb H$, so the result is a pair of the right kind.
- **Associative.** $((g_1,h_1)(g_2,h_2))(g_3,h_3)=((g_1g_2)g_3,(h_1h_2)h_3)$. This equals $(g_1(g_2g_3),h_1(h_2h_3))=(g_1,h_1)((g_2,h_2)(g_3,h_3))$, because both groups are associative.
- **Identity.** $(1_{\G},1_{\mathbb H})\cdot(g,h)=(g,h)$, and the same from the right.
- **Inverses.** $(g,h)\cdot(g^{-1},h^{-1})=(1_{\G},1_{\mathbb H})$, and the same from the right.
:::

::: q PS2.3 | Arithmetic in $\Z_{21}^*$ | compute
(a) How many elements are in $\Z_{21}^*$? List them. (b) What is $\varphi(21)$? (c) Compute $[11^{-1}\bmod 21]$. (d) Compute $[2^{2403}\bmod 21]$ by hand.
== ask
List the numbers below 21 that share no factor with it, then use Euler's theorem to shrink a huge exponent.
== use
$21=3\cdot 7$. The material is in [[B.4]].
== write
**(a)**

- $\Z_{21}^*$ holds the numbers from 1 to 20 that are not divisible by 3 or 7.
- They are $1,2,4,5,8,10,11,13,16,17,19,20$. There are **12**.

**(b)**

- $\varphi(21)=(3-1)(7-1)=\mathbf{12}$, which agrees with (a).

**(c)**

- $11\cdot 2=22=21+1$, so $11\cdot 2\equiv 1$ and $11^{-1}=\mathbf 2$.

**(d)**

- By Euler's theorem $2^{12}\equiv 1\pmod{21}$, so only the exponent mod 12 matters.
- $2403=12\cdot 200+3$, so $2^{2403}=(2^{12})^{200}\cdot 2^3\equiv 1\cdot 8=\mathbf 8$.
- **Check.** $2^6=64=3\cdot 21+1\equiv 1$, and $2403\bmod 6=3$. This also gives 8.
:::

## 2.2 Hash functions {#hash 80}

A **hash function** $H$ squeezes a long input into a short output of $n$ bits. Many inputs must share an output, since there are more inputs than outputs. A **collision** is a pair $x\ne x'$ with $H(x)=H(x')$. Collisions exist, and the requirement is that nobody can *find* one.

Formally there is a public key $s\leftarrow\Gen(1^n)$ that selects the function $H^s$. The adversary knows $s$.

::: game Three games for hash functions
C: Picks $s\leftarrow\Gen(1^n)$.
... Collision resistance
C> $s$
A> $x,\ x'$
W: Wins if $x\ne x'$ and $H^s(x)=H^s(x')$.
... Second-preimage resistance
C> $s$ and a uniform $x$
A> $x'$
W: Wins if $x'\ne x$ and $H^s(x')=H^s(x)$.
... Preimage resistance
C> $s$ and $y=H^s(x)$ for a uniform $x$
A> $x'$
W: Wins if $H^s(x')=y$.
:::

The function is resistant in each sense if every PPT adversary wins with negligible probability. The games differ in how much freedom the adversary has. In the first it picks both inputs. In the second one input is fixed. In the third it sees only the output.

**The birthday attack.** Hash $q$ different inputs. By the birthday fact in [[B.2]], a collision is likely when $q\approx 2^{n/2}$. So $n$-bit hashes give only $n/2$ bits of collision resistance, and 256-bit outputs are the normal choice.

::: q PS2.9 | The songs on the phone | compute
A student has $n$ songs and plays songs uniformly at random with replacement. How many songs must be played so that the probability of at least one repeat is at least 50%? (1) Derive an equation for the number of plays in terms of $n$. (2) Estimate it for $n=3500$.
== ask
This is the birthday problem with $n$ days. Derive the formula instead of quoting it.
== use
Work out the probability of *no* repeat first. Use $1-x\approx e^{-x}$ for small $x$.
== write
- Let $q$ be the number of plays. The $i$-th new song avoids the $i-1$ earlier ones with probability $1-\frac{i-1}n$. So
- $$\Pr[\text{no repeat}]=\prod_{i=1}^{q-1}\left(1-\frac in\right)$$
- For small $x$, $1-x\approx e^{-x}$. So the product is about $e^{-(1+2+\dots+(q-1))/n}=e^{-q(q-1)/(2n)}$.
? $1+2+\dots+(q-1)=\frac{q(q-1)}2$.
- We want this to be at most $\frac12$. Take natural logs. This gives $\frac{q(q-1)}{2n}\ge\ln 2$.
- So $q(q-1)\ge 2n\ln 2$. Solving the quadratic gives
- $$q\approx\frac12+\sqrt{\frac14+2n\ln 2}\approx 1.18\sqrt n$$
? The quadratic is $q^2-q-2n\ln 2=0$. The positive root is $\frac{1+\sqrt{1+8n\ln 2}}2$. For large $n$ it is about $\sqrt{2\ln 2}\sqrt n$, and $\sqrt{2\cdot 0.693}=1.177$.
- For $n=3500$, $2n\ln 2=7000\times 0.6931=4852$. Then $q\approx 0.5+\sqrt{4852.3}\approx 0.5+69.7=70.2$.
- So about **70 songs** are enough.
== note
Multiplying out the exact product gives a repeat with probability 50.07% at 70 plays and just under 50% at 69, so 70 is also the exact answer.
:::

::: q PS2.5 | Hashing twice | reduce
$(\Gen,H)$ is collision resistant. Is $(\Gen,\hat H)$ with $\hat H^s(x)=H^s(H^s(x))$ necessarily collision resistant?
== ask
Does applying a good hash function twice always give a good hash function?
== use
Take a collision in the double hash and look at the middle values. Are they equal or different?
== write
- **Yes.** Suppose $\adv$ finds a collision $x\ne x'$ with $H^s(H^s(x))=H^s(H^s(x'))$ with probability $\varepsilon$.
- Let $u=H^s(x)$ and $u'=H^s(x')$. There are two cases.
- **If $u=u'$**, then $x,x'$ is a collision in $H^s$.
- **If $u\ne u'$**, then $H^s(u)=H^s(u')$, so $u,u'$ is a collision in $H^s$.
- Either way we get a collision in $H^s$ with one or two hash computations. So $\red$ runs $\adv$ and outputs whichever pair works, and succeeds with probability $\varepsilon$.
- $H$ is collision resistant, so $\varepsilon$ is negligible and $\hat H$ is collision resistant.
== note
Compare [[PS1.27]] (a). Applying a *one-way* function twice can fail. Collision resistance survives because the adversary has to present actual inputs.
:::

::: q PS2.14 | From collisions to preimages | reduce
Give formal definitions of second-preimage resistance and preimage resistance. Then (a) prove that collision resistance implies second-preimage resistance, and (b) prove that if a compression function from $2n$ bits to $n$ bits is second-preimage resistant then it is preimage resistant.
== ask
Show that the three properties form a ladder. (b) is the interesting one. An attacker that inverts $H$ might hand back the very $x$ you started from, which is useless. Show that this is rare.
== use
In (b), $H$ shrinks a lot, so a typical output has about $2^n$ preimages. The inverter cannot know which one you hold.
== write
- **Second-preimage resistance.** For every PPT $\adv$, with $s\leftarrow\Gen(1^n)$ and a uniform $x$, the probability that $\adv(s,x)$ outputs $x'\ne x$ with $H^s(x')=H^s(x)$ is negligible.
- **Preimage resistance.** For every PPT $\adv$, with $s\leftarrow\Gen(1^n)$, a uniform $x$ and $y=H^s(x)$, the probability that $\adv(s,y)$ outputs $x'$ with $H^s(x')=y$ is negligible.

**(a)**

- Suppose $\adv$ finds second preimages with probability $\varepsilon$. Given $s$, $\red$ picks a uniform $x$ itself, runs $x'=\adv(s,x)$ and outputs $(x,x')$.
- Whenever $\adv$ wins, $x\ne x'$ and $H^s(x)=H^s(x')$, which is a collision. So $\varepsilon$ is negligible.

**(b)**

- Suppose $\adv$ finds preimages with probability $\varepsilon$. Given $(s,x)$, $\red$ computes $y=H^s(x)$, runs $x'=\adv(s,y)$ and outputs $x'$.
- $\red$ wins if $H^s(x')=y$ **and** $x'\ne x$. So $\Pr[\red\text{ wins}]\ge\varepsilon-\Pr[x'=x]$.
- Bound $\Pr[x'=x]$. Given $y$, the string $x$ is uniform among the preimages of $y$, and $x'$ depends only on $s$, $y$ and $\adv$'s own coins. So if $y$ has $N_y$ preimages, $\Pr[x'=x\mid y]\le 1/N_y$.
- The output $y$ occurs with probability $N_y/2^{2n}$. So
- $$\Pr[x'=x]\le\sum_y\frac{N_y}{2^{2n}}\cdot\frac1{N_y}=\frac{\text{number of outputs}}{2^{2n}}\le\frac{2^n}{2^{2n}}=2^{-n}$$
- So $\red$ wins with probability at least $\varepsilon-2^{-n}$. This must be negligible, so $\varepsilon$ is negligible.
== note
Without enough compression (b) fails. The identity function is perfectly second-preimage resistant, since no second preimage exists, and it is trivial to invert.
:::

::: q PS2.15 | Joining two hash functions | counter
$(\Gen_1,H_1)$ and $(\Gen_2,H_2)$ are hash functions. $\Gen$ runs both to get $s_1,s_2$, and $H^{s_1,s_2}(x)=H_1^{s_1}(x)\cat H_2^{s_2}(x)$. (a) Prove that if at least one of them is collision resistant, so is $H$. (b) Decide whether the same holds for second-preimage resistance and for preimage resistance, with proofs.
== ask
You have two hash functions and do not know which one is good. If you output both, do you keep the property of the good one?
== use
A collision for the pair is a collision for both parts. For preimages think differently. The extra output can *help* the attacker by leaking the input.
== write
**(a)**

- Say $H_1$ is the collision-resistant one. Suppose $\adv$ finds a collision in $H$ with probability $\varepsilon$.
- Given $s_1$, $\red$ runs $\Gen_2$ to get $s_2$, runs $\adv(s_1,s_2)$ and outputs its pair $x\ne x'$.
- If $H(x)=H(x')$, then both halves agree, so in particular $H_1^{s_1}(x)=H_1^{s_1}(x')$. So $\red$ succeeds with probability $\varepsilon$, which must be negligible. The case of $H_2$ is the same.

**(b) Second-preimage resistance: yes**

- Say $H_1$ is second-preimage resistant. Given $(s_1,x)$ with a uniform $x$, $\red$ generates $s_2$, runs $\adv((s_1,s_2),x)$ and outputs its $x'$.
- If $x'\ne x$ and $H(x')=H(x)$, then $H_1^{s_1}(x')=H_1^{s_1}(x)$. So $\red$ wins whenever $\adv$ does.

**(b) Preimage resistance: no**

- Let $h$ be a preimage-resistant hash function from $2n$ bits to $n$ bits. Write $x=x_1\cat x_2$ with $|x_1|=|x_2|=2n$.
- Let $H_1(x)=h(x_1)$ and $H_2(x)=x_1$. Both compress, from $4n$ bits to $n$ and $2n$ bits.
- $H_1$ is preimage resistant. A preimage of $h(x_1)$ under $H_1$ contains a preimage under $h$.
- But $H(x)=h(x_1)\cat x_1$. Given this, output $x_1\cat 0^{2n}$. It is a correct preimage every time.
- So $H$ is not preimage resistant, even though $H_1$ is.
? For collisions and second preimages, the adversary already knows the input, so showing more output cannot help it. For preimages the input is the secret, and $H_2$ reveals it.
:::

::: q PS2.12 | Recovering a key in square-root time | attack
Fix $H:\bits^n\to\bits^{2n}$ and define $F_k(x)=H(k\oplus x)$. Show that an attacker with oracle access to $F_k(\cdot)$ can recover the $n$-bit key $k$ with constant probability in time about $2^{n/2}$.
== ask
Trying all keys takes $2^n$ steps. Find the key in roughly the square root of that, by trading queries for offline work.
== use
Build two lists of $2^{n/2}$ values, one from the oracle and one from $H$ itself. Choose the inputs so that a match is guaranteed, then read $k$ off the match.
== write
- Split strings into halves of $n/2$ bits and write $k=k_1\cat k_2$.
- **List 1, from the oracle.** For every $a\in\bits^{n/2}$ ask $F_k(a\cat 0^{n/2})$. This equals $H((k_1\oplus a)\cat k_2)$.
- **List 2, offline.** For every $b\in\bits^{n/2}$ compute $H(0^{n/2}\cat b)$.
- Sort List 2 and look for a value that is in both lists. When $F_k(a\cat 0^{n/2})=H(0^{n/2}\cat b)$, take $a\cat b$ as the candidate for $k$.
- **The right candidate is always found.** For $a=k_1$ and $b=k_2$, the first list has $H(0^{n/2}\cat k_2)$ and so does the second.
- **Check candidates.** Ask $F_k(x)$ at one new $x$ and compare with $H(a\cat b\oplus x)$.
- **False matches are rare.** There are $2^{n/2}\cdot 2^{n/2}=2^n$ pairs, and unrelated outputs of $2n$ bits agree with probability about $2^{-2n}$. So about $2^{-n}$ false matches are expected.
? This treats $H$ as a typical (random-looking) function. If $H$ had many collisions, several keys would fit and no attack could tell them apart.
- **Cost.** $2^{n/2}$ queries, $2^{n/2}$ hash computations, and sorting. That is about $2^{n/2}$ up to a factor of $n$, against $2^n$ for brute force.
:::

## 2.3 Hashing long inputs {#md 90}

A **compression function** $h$ takes a fixed number of bits, say $n+n'$, and outputs $n$. Real messages can be of any length. The **Merkle–Damgård transform** builds a hash for long inputs from $h$.

1. Cut $x$ into blocks $x_1,\dots,x_B$ of $n'$ bits. Pad the last one with zeros.
2. Add one more block $x_{B+1}$ holding the length of $x$.
3. Set $z_0=0^n$ and compute $z_i=h(z_{i-1}\cat x_i)$.
4. Output $z_{B+1}$.

::: remember Why it works
Suppose two inputs give the same final value. Walk backwards through the two chains. At each step, either the inputs to $h$ differ and you have a collision in $h$, or they are the same and you go one step further back. The length block makes sure the walk cannot run past the start of one message while the other continues.
:::

The next three questions test this argument. One asks you to repeat it, and two ask what goes wrong when the length block is missing.

::: q PS2.6 | Merkle–Damgård one bit at a time | reduce
Generalise the Merkle–Damgård transform to the case where $(\Gen,h)$ takes inputs of length $n+1$ and gives outputs of length $n$. It should accept inputs of any length $L<2^n$. Prove that the transform is collision resistant if $(\Gen,h)$ is.
== ask
The compression function swallows only one bit per step. So a block is a single bit. The length of the message no longer fits into one block, so it has to be fed in bit by bit as well.
== use
Write $L$ as exactly $n$ bits and append it. Then do the backward walk.
== write
- **Construction.** Let $x=x_1\dots x_L$ with bits $x_i$. Write $L$ as an $n$-bit string $\langle L\rangle$, which fits because $L<2^n$.
- Let $w=x\cat\langle L\rangle$, a string of $B=L+n$ bits. Set $z_0=0^n$ and $z_i=h^s(z_{i-1}\cat w_i)$ for $i=1,\dots,B$. Output $H^s(x)=z_B$.
- **Proof.** Suppose $\adv$ outputs $x\ne x'$ with $H^s(x)=H^s(x')$. We extract a collision in $h^s$. Use primes for the values that belong to $x'$, with lengths $L,L'$ and $B,B'$.
- **Case 1, $L\ne L'$.** Compare the last $n$ steps of the two chains, going backwards from $z_B=z'_{B'}$.
- At each step the outputs of $h^s$ are equal. If the inputs $(z_{B-j-1}\cat w_{B-j})$ and $(z'_{B'-j-1}\cat w'_{B'-j})$ differ, this is a collision.
- Otherwise the inputs are equal, so the bits $w_{B-j}$ and $w'_{B'-j}$ are equal and the earlier $z$ values are equal. Go to the next $j$.
- If no collision appears in $n$ steps, all $n$ bits of $\langle L\rangle$ and $\langle L'\rangle$ agree. That contradicts $L\ne L'$. So a collision appears.
- **Case 2, $L=L'$.** Now $B=B'$. Since $x\ne x'$, the strings $w$ and $w'$ differ at some position.
- Let $i$ be the largest index at which the inputs $z_{i-1}\cat w_i$ and $z'_{i-1}\cat w'_i$ differ. Such an $i$ exists.
- Then $z_i=z'_i$, so this is a collision in $h^s$.
? If $i=B$, the outputs are equal because $H^s(x)=H^s(x')$.
? If $i<B$, the inputs at step $i+1$ are equal, and they begin with $z_i$ and $z'_i$.
- In both cases a collision in $h^s$ is found in polynomial time. So $H$ is collision resistant if $h$ is.
:::

::: q PS2.7 | Letting the message choose the start value | attack
Change the transform as follows. Append a 1 to $x$, then enough zeros so that the length is $n$ more than a multiple of $n'$. Parse the result as $z_0,x_1,\dots,x_B$ with $|z_0|=n$ and $|x_i|=n'$. Compute $z_i=h^s(z_{i-1}\cat x_i)$ and output $z_B$. Show how to find a collision for **any** $(\Gen,h)$.
== ask
The starting value now comes from the message, and the length is not included. Find two messages with the same hash, whatever $h$ is.
== use
If the message may choose the start value, start the second message in the *middle* of the first one's chain.
== write
- Take any $x$ of at least $n+n'$ bits. After padding it is $z_0,x_1,x_2,\dots,x_B$ with $B\ge 2$.
- Compute $z_1=h^s(z_0\cat x_1)$.
- Let $x'$ be $x$ with its first $n+n'$ bits replaced by the $n$ bits of $z_1$.
- After padding, $x'$ becomes $z_1,x_2,\dots,x_B$.
? The end of $x'$ is the same as the end of $x$. Its length differs by exactly $n'$, so it gets the same number of padding zeros.
- Hashing $x'$ starts from $z_1$ and then uses $x_2,\dots,x_B$. These are exactly steps 2 to $B$ for $x$. So both give $z_B$.
- $|x'|=|x|-n'$, so $x'\ne x$. This is a collision, found with one computation of $h^s$.
:::

::: q PS2.8 | Leaving out the length | counter
Change the transform as follows. Append a 1 to $x$, then zeros up to a multiple of $n'$. Parse it as $x_1,\dots,x_B$, set $z_0=0^n$, compute $z_i=h^s(z_{i-1}\cat x_i)$ and output $z_B$. Assuming collision-resistant compression functions exist, show there is a collision-resistant $(\Gen,h)$ for which this transform is **not** collision resistant.
== ask
The start value is fixed again, so the attack of [[PS2.7]] is gone. The length is still missing. Design one unusual but valid $h$ that exposes this.
== use
Pattern 5. Make $h$ send one special input back to the start value $0^n$. Then a block can be added in front of any message without any effect.
== write
- Let $g^s:\bits^{n+n'}\to\bits^{n-1}$ be collision resistant. Define $h^s$ with $n$-bit outputs by
- $h^s(0^{n+n'})=0^n$, and $h^s(w)=1\cat g^s(w)$ for every other $w$.
- **$h$ is collision resistant.** Let $w\ne w'$ with $h^s(w)=h^s(w')$. The input $0^{n+n'}$ gives an output that starts with 0 and all others start with 1, so neither is the special input.
- Then $g^s(w)=g^s(w')$ with $w\ne w'$, a collision in $g^s$. So finding one is infeasible.
- **The transform is broken.** Take any message $x$ and let $x'=0^{n'}\cat x$.
- The padding of $x'$ is the same as for $x$, with the extra first block $0^{n'}$.
- The first step for $x'$ is $z_1=h^s(0^n\cat 0^{n'})=0^n$. This is the start value, so the rest of the computation is identical to that of $x$.
- So $x$ and $x'$ are different and have the same hash, for every $x$.
:::

**Merkle trees.** To hash $t$ inputs, hash them in pairs, then hash the results in pairs, and continue up to a single root. To prove that $x_i$ is under the root, you send only the $\log_2 t$ neighbours on the path. If $t$ is fixed, the tree is collision resistant by the same backward argument.

::: q PS2.13 | A Merkle tree with a varying number of inputs | reduce
Modify the construction of a Merkle tree so that it is collision resistant even when the number of inputs $t$ may vary.
== ask
With $t$ free, an inner node can be presented as if it were a leaf. Tie the number of inputs to the hash.
== use
Use the same remedy as Merkle–Damgård. Hash the length in at the end.
== write
- **The problem.** Let $t=4$ with inputs $x_1,\dots,x_4$ of $n$ bits, and $u_1=h(x_1\cat x_2)$, $u_2=h(x_3\cat x_4)$. Then the two inputs $(u_1,u_2)$ give the same root $h(u_1\cat u_2)$. This is a collision with $t=2$.
- **Construction.** Let $h^s:\bits^{2n}\to\bits^n$ be collision resistant. Given $x_1,\dots,x_t$ with $t<2^n$, add blocks $0^n$ until the number of leaves is the next power of two, $2^d$. Compute the usual root $r$.
- Output $H^s(x_1,\dots,x_t)=h^s(r\cat\langle t\rangle)$, where $\langle t\rangle$ is $t$ written with $n$ bits.
- **Proof.** Let two different input lists, with $t$ and $t'$ entries, have the same output. So $h^s(r\cat\langle t\rangle)=h^s(r'\cat\langle t'\rangle)$.
- If $r\cat\langle t\rangle\ne r'\cat\langle t'\rangle$, this is a collision in $h^s$.
- Otherwise $t=t'$ and $r=r'$. Both trees now have the same shape and the same number of padding leaves.
- Compare the trees from the root down. At each node the two values are equal. If the two children pairs differ, this is a collision in $h^s$. If they are equal, go down to both children.
- If no collision appears, all leaves are equal, so the two lists are the same. That is a contradiction.
- So any collision in $H^s$ gives one in $h^s$ in polynomial time.
:::

::: q PS2.28 | A hash function from discrete logs | reduce
$\Gen$ runs $\mathcal G(1^n)$ to get a group $\G$ of order $q$ and $h_1$, then picks uniform $h_2,\dots,h_t\in\G$. The key is $s=\langle\G,q,(h_1,\dots,h_t)\rangle$. For $x_i\in\Z_q$, $H^s(x_1,\dots,x_t)=\prod_ih_i^{x_i}$. (a) Prove that if DLP is hard and $q$ is prime, this is a fixed-length collision-resistant hash for any $t=\mathrm{poly}(n)$. (b) Discuss how it gives compression regardless of how many bits a group element needs, as long as that is polynomial in $n$.
== ask
Hashing multiplies powers of random group elements. Show that a collision reveals a discrete logarithm. Then show that the input can always be made longer than the output.
== use
Plant the discrete log challenge $y$ inside the $h_i$. A collision becomes a linear equation in the unknown $\log y$.
== write
**(a)**

- Let $g=h_1$ be the generator, and let $y=g^\alpha$ be the challenge, with $\alpha$ unknown. If $y=1$ then $\alpha=0$ and we are done. So let $y\ne 1$.
- **Plant the challenge.** For $i=2,\dots,t$ pick uniform $a_i,b_i\in\Z_q$ and set $h_i=g^{a_i}y^{b_i}$. Run $\adv$ on this key.
- Each $h_i$ is uniform in $\G$, as in the real scheme. Also $h_i$ reveals nothing about $b_i$.
? For every possible $b_i$ there is exactly one $a_i$ that gives the same $h_i$, namely $a_i=\log_gh_i-\alpha b_i$. So all values of $b_i$ are equally likely given $h_i$.
- **Use the collision.** Suppose $\adv$ returns $x\ne x'$ with equal hashes. Let $\delta_i=x_i-x_i'\bmod q$. Then $\prod_ih_i^{\delta_i}=1$.
- Compare exponents of $g$. With $\log_gh_i=a_i+\alpha b_i$,
- $$\delta_1+\sum_{i\ge2}\delta_ia_i+\alpha\sum_{i\ge 2}\delta_ib_i\equiv 0\pmod q$$
- Some $\delta_i\ne 0$ with $i\ge 2$.
? If only $\delta_1$ were nonzero, then $g^{\delta_1}=1$ with $0<\delta_1<q$. This is impossible because $g$ has order $q$.
- Let $S=\sum_{i\ge 2}\delta_ib_i$. The $b_i$ are uniform given everything $\adv$ saw, and $q$ is prime, so $S=0$ with probability only $1/q$.
- If $S\ne 0$, it has an inverse mod $q$, and $\alpha=-TS^{-1}\bmod q$, where $T=\delta_1+\sum_{i\ge 2}\delta_ia_i$.
- So if $\adv$ succeeds with probability $\varepsilon$, we solve DLP with probability at least $\varepsilon-\frac1q$. So $\varepsilon$ is negligible.

**(b)**

- The input $(x_1,\dots,x_t)$ can carry $t\lfloor\log_2q\rfloor$ bits. The output is one group element, written with some $p(n)$ bits.
- $p(n)$ can be much larger than $\log_2q$. For example, $q$ may have 256 bits while elements of $\Z_p^*$ take 2048 bits. Then $t=2$ would *expand* the input.
- Choose $t>\dfrac{p(n)}{\lfloor\log_2q\rfloor}$. Then $t\lfloor\log_2q\rfloor>p(n)$, so the function compresses.
- This $t$ is polynomial because $p(n)$ is. Part (a) holds for every polynomial $t$, so the result is still collision resistant.
:::

## 2.4 MACs, and how they break {#mac 100}

Encryption hides a message but does not stop someone from changing it. A **message authentication code** (MAC) attaches a short **tag** that only someone with the key can make.

- $\Mac_k(m)$ outputs a tag $t$.
- $\Vrfy_k(m,t)$ outputs 1 (accept) or 0 (reject).

::: game The forgery game
C: Picks a uniform key $k$.
A> any message $m$
C> $t=\Mac_k(m)$
... repeated as often as the adversary likes
A> a pair $(m^*,t^*)$
W: The adversary wins if $\Vrfy_k(m^*,t^*)=1$ and $m^*$ was never queried.
:::

A MAC is **secure** (existentially unforgeable under chosen-message attack) if every PPT adversary wins with negligible probability.

::: reading
The adversary may pick *any* new message, even a meaningless one. If it can forge a tag on anything new, the MAC is broken. Sending an old message again with its old tag is called a replay. It does not count, and the application has to handle it with counters or timestamps.
:::

**The basic MAC.** For $n$-bit messages, $\Mac_k(m)=F_k(m)$ with a PRF $F$ is secure. Predicting the tag of a new message means predicting a random function at a new point, which works with probability $2^{-n}$.

**CBC-MAC** handles longer messages. Start with $t_0=0^n$, compute $t_i=F_k(t_{i-1}\oplus m_i)$ and output **only the last** $t_\ell$. It is secure for messages of one fixed length. It is not secure when lengths vary.

::: warn How to write a MAC attack
State every query, the forged pair, why it is accepted and why the message is new. Four lines are enough for full marks.
:::

::: q PS2.22 | Two halves, two tags | attack
For messages $m_0\cat m_1$ with $|m_0|=|m_1|=n-1$, $\Mac_k$ outputs $t=F_k(0\cat m_0)\cat F_k(1\cat m_1)$. Is this MAC secure? Prove your answer.
== ask
Each half of the message has its own tag, and a label 0 or 1 says which half it is. Can you build a new message from pieces of old ones?
== use
Nothing ties the two halves of one message together.
== write
- **Not secure.** Pick $a\ne a'$ and $b\ne b'$, each of $n-1$ bits.
- Query $a\cat b$ and get $F_k(0\cat a)\cat F_k(1\cat b)$.
- Query $a'\cat b'$ and get $F_k(0\cat a')\cat F_k(1\cat b')$.
- Output the message $a\cat b'$ with tag $F_k(0\cat a)\cat F_k(1\cat b')$, which is the first half of the first tag and the second half of the second.
- It is accepted, because it is exactly $\Mac_k(a\cat b')$.
- It is new, because $a\cat b'$ is neither of the two queries. The attack succeeds with probability 1.
== note
The labels 0 and 1 do stop the halves from being swapped. They do not stop mixing.
:::

::: q PS2.23 | Three XOR MACs | attack
$F$ is a PRF and $\langle i\rangle$ is an $n/2$-bit encoding of $i$. Show that each MAC is insecure, even for fixed-length messages. (a) $t=F_k(m_1)\oplus\cdots\oplus F_k(m_\ell)$ with $m_i\in\bits^n$. (b) $t=F_k(\langle 1\rangle\cat m_1)\oplus\cdots\oplus F_k(\langle\ell\rangle\cat m_\ell)$ with $m_i\in\bits^{n/2}$. (c) Choose uniform $r\in\bits^n$, compute $t=F_k(r)\oplus F_k(\langle 1\rangle\cat m_1)\oplus\cdots\oplus F_k(\langle\ell\rangle\cat m_\ell)$, and let the tag be $(r,t)$.
== ask
Three attempts, each repairing the previous one. (a) ignores order. (b) adds positions. (c) adds randomness.
== use
XOR ignores order and lets terms cancel. In (c), nothing stops the *adversary* from choosing $r$ in its forgery.
== write
**(a)**

- For $\ell\ge 2$, take $m=(m_1,m_2,\dots,m_\ell)$ with $m_1\ne m_2$. Query it and get $t$.
- Output $(m_2,m_1,m_3,\dots,m_\ell)$ with the same $t$. XOR does not depend on the order, so it is accepted. The message is new.

**(b)**

- Take $\ell\ge 2$. Pick $a\ne a'$ and $b\ne b'$, and keep blocks 3 to $\ell$ fixed. Call their XOR contribution $R$. Write $A=F_k(\langle 1\rangle\cat a)$ and $B=F_k(\langle 2\rangle\cat b)$, and $A',B'$ in the same way.
- Query $(a,b,\dots)$, $(a',b,\dots)$ and $(a,b',\dots)$. The tags are $t_1=A\oplus B\oplus R$, $t_2=A'\oplus B\oplus R$ and $t_3=A\oplus B'\oplus R$.
- Compute $t_1\oplus t_2\oplus t_3=A'\oplus B'\oplus R$. This is the tag of $(a',b',\dots)$.
? $A$ and $B$ each appear twice and cancel. $R$ appears three times, so one copy is left.
- That message was not queried, so this is a forgery.

**(c)**

- Take one-block messages, $\ell=1$. The tag of $m_1$ is $(r,\ F_k(r)\oplus F_k(\langle 1\rangle\cat m_1))$.
- The adversary makes **no queries**. It picks any $m_1\in\bits^{n/2}$ and sets $r=\langle 1\rangle\cat m_1$, which has $n$ bits.
- Then $F_k(r)\oplus F_k(\langle 1\rangle\cat m_1)=0^n$. So $(r,0^n)$ is a valid tag on $m_1$, and the message is new.
? The verifier recomputes the XOR using the $r$ it was sent. It cannot check that $r$ was chosen at random.
== note
In (c) the two terms cancel because the input $r$ can look like an input $\langle i\rangle\cat m_i$. For a fixed $\ell\ge 2$ the trick cancels only one block and leaves the others, so write the attack for $\ell=1$. The standard repair is to separate the inputs, using $F_k(0\cat r)$ and $F_k(1\cat\langle i\rangle\cat m_i)$.
:::

::: q PS2.24 | A tag that leaks the next message | attack
For messages $m_1\cat m_2$ with $|m_1|=|m_2|=n$, the tag is $F_k(m_1)\cat F_k(F_k(m_2))$. Show that this MAC is insecure.
== ask
The second half applies $F_k$ twice. Find a way to learn values that let you assemble a new tag.
== use
The first half of a tag gives you $F_k$ of anything. Use one of those outputs as a message block.
== write
- Query $x\cat x$ for any $x\in\bits^n$. The tag is $u\cat v$ with $u=F_k(x)$ and $v=F_k(F_k(x))=F_k(u)$.
- Output the message $u\cat x$ with the tag $v\cat v$.
- **Accepted.** The correct tag of $u\cat x$ is $F_k(u)\cat F_k(F_k(x))=v\cat v$.
- **New.** $u\cat x\ne x\cat x$ unless $F_k(x)=x$, which happens with negligible probability for a PRF. If it does happen, use another $x$.
- One query is enough, and the attack succeeds with probability close to 1.
:::

::: q PS2.25 | A secure MAC that is not a PRF | counter
Any deterministic MAC can be viewed as a keyed function. Give a secure deterministic MAC in which $\Mac$ is **not** a pseudorandom function.
== ask
Every PRF gives a MAC. Show the reverse fails. Unforgeable is a weaker demand than random-looking.
== use
Pattern 5. Add something to the tag that is harmless for forging but clearly not random.
== write
- Let $F$ be a PRF and define $\Mac_k(m)=F_k(m)\cat 0$. $\Vrfy$ recomputes the tag and compares.
- It is deterministic.
- **Secure.** Suppose $\adv$ forges with probability $\varepsilon$. Build a forger for the basic MAC $F_k(m)$. It answers each query by appending 0 to the tag it gets, and at the end deletes the last bit of $\adv$'s forged tag. It succeeds with probability $\varepsilon$, so $\varepsilon$ is negligible.
- **Not a PRF.** The last output bit is always 0. For a random function it is 0 with probability $\frac12$. Asking $q$ different messages and checking that every last bit is 0 has advantage $1-2^{-q}$.
:::

::: q PS2.26 | CBC-MAC with mixed lengths | attack
Basic CBC-MAC is used with messages of different lengths. (a) $\Vrfy$ accepts any length, but the sender only authenticates messages of length $2n$. Show how to forge a tag on a message of length $4n$. (b) The receiver only accepts 3-block messages, but the sender authenticates messages of any length that is a multiple of $n$. Show how to forge a tag on a new message.
== ask
Two situations where only one side fixes the length. Show that neither is enough.
== use
After some blocks, the internal state equals a tag you have seen. XOR that tag into your next block to cancel the state, so that the rest behaves like a fresh message.
== write
**(a)**

- Query two 2-block messages $(a,b)$ and $(c,d)$. The tags are $t=F_k(F_k(a)\oplus b)$ and $t'=F_k(F_k(c)\oplus d)$.
- Output the 4-block message $(a,\ b,\ c\oplus t,\ d)$ with tag $t'$.
- **Check.** After blocks 1 and 2 the state is $t$. Block 3 gives $F_k(t\oplus c\oplus t)=F_k(c)$. Block 4 gives $F_k(F_k(c)\oplus d)=t'$.
- The message has length $4n$, so it was never queried.

**(b)**

- Query the 1-block message $(a)$ and get $t=F_k(a)$.
- Query the 2-block message $(b,c)$ and get $t'=F_k(F_k(b)\oplus c)$.
- Output the 3-block message $(a,\ b\oplus t,\ c)$ with tag $t'$.
- **Check.** After block 1 the state is $t$. Block 2 gives $F_k(t\oplus b\oplus t)=F_k(b)$. Block 3 gives $F_k(F_k(b)\oplus c)=t'$.
- It has three blocks, so the receiver accepts it, and no 3-block message was ever queried.
:::

::: q PS2.11 | CBC-MAC with a random IV | attack
A MAC picks a random $IV\in\mathcal X$ and outputs $(IV,t)$ with $t=F_{\text{CBC}}(x_1\oplus IV,x_2,\dots,x_v)$. Verification recomputes $t$ from the given $IV$. Show that this MAC is completely insecure, and is not even a prefix-free secure PRF.
== ask
For CBC *encryption* a random $IV$ is essential. Show that for CBC-*MAC* it is fatal. **Prefix-free** security is a weaker demand, in which the adversary may never use a message that is a prefix of another. Show that even this fails.
== use
Only $x_1\oplus IV$ matters. The adversary can change both without changing the XOR.
== write
- Query any message $(x_1,\dots,x_v)$ and get $(IV,t)$.
- Pick any $\Delta\ne 0$. Output the message $(x_1\oplus\Delta,x_2,\dots,x_v)$ with the tag $(IV\oplus\Delta,\ t)$.
- **Accepted.** The verifier computes $(x_1\oplus\Delta)\oplus(IV\oplus\Delta)=x_1\oplus IV$. All the other inputs are the same, so the result is $t$.
- **New.** The first block has changed. One query is enough, it always works, and $\Delta$ lets the adversary set the first block to anything it likes. So it is completely insecure.
- **Not even prefix-free secure.** The two messages have the same length and differ in the first block, so neither is a prefix of the other. The attack is allowed in the prefix-free game as well.
- A secure PRF, even a prefix-free one, would make the value on the second message unpredictable. Here it is known in advance to be $t$.
:::

::: q PS2.27 | Timing the verifier | attack
Tags are $n$ bytes long. $V(k,m,t)$ computes $t'=S(k,m)$ and then compares byte by byte, for $i=0$ to $n-1$. If $t[i]\ne t'[i]$ it rejects and exits at once. (a) Show that an attacker who can measure response times can forge a tag on any message $m$ with at most $256\cdot n$ queries to $V$. (b) How would you implement $V$ to prevent this?
== ask
The loop stops at the first wrong byte. So the running time says how many bytes at the start are right. Turn that into a forgery.
== use
Find the tag one byte at a time. A byte has only 256 values.
== write
**(a)**

- Fix the target message $m$. The attacker finds $t'=S(k,m)$ from left to right.
- **Step $i$.** Suppose bytes $t'[0],\dots,t'[i-1]$ are known. For each value $v\in\{0,\dots,255\}$, submit $m$ with the tag made of the known bytes, then $v$, then zeros. Measure the time.
- If $v\ne t'[i]$, the loop exits at index $i$. If $v=t'[i]$, the loop goes on to index $i+1$ and takes longer. So the slowest $v$ is the correct byte.
- For the last byte, the correct value is the one for which $V$ accepts.
- Each byte takes at most 256 queries, so the total is at most $256n$. At the end the attacker holds a valid tag on $m$.
? Guessing the whole tag would take up to $256^n$ tries. Testing the bytes separately turns a product into a sum.

**(b)**

- Make the running time independent of where the mismatch is. Always compare all $n$ bytes.
- Set $d=0$. For $i=0$ to $n-1$ do $d\leftarrow d\ \mathrm{OR}\ (t[i]\oplus t'[i])$. After the loop, accept if $d=0$.
- There is no early exit and no branch that depends on secret data. In practice use a library function for this, since a compiler might optimise the loop.
- An alternative is to pick a fresh random key $r$ for each call and compare $\Mac_r(t)$ with $\Mac_r(t')$. The time then depends on values the attacker cannot predict.
:::

## 2.5 Proving a MAC secure {#mac-proofs 40}

::: q PS2.10 | Combining two MACs | reduce
Build a MAC from $\mathcal I_1=(S_1,V_1)$ and $\mathcal I_2=(S_2,V_2)$ that is secure if **either one** is secure. (a) $S((k_1,k_2),m)=(S_1(k_1,m),S_2(k_2,m))$, accepting if and only if both tags verify. (b) Both are deterministic with tags in $\bits^n$, and $S((k_1,k_2),m)=S_1(k_1,m)\oplus S_2(k_2,m)$. Show both are secure if either $\mathcal I_1$ or $\mathcal I_2$ is.
== ask
You have two MACs and one of them may turn out to be broken. Show that each combination is as strong as the better one.
== use
The reduction attacks the secure MAC. It creates the key of the *other* MAC itself, so it can compute that part.
== write
**(a)**

- Say $\mathcal I_1$ is secure. Suppose $\adv$ forges for $\mathcal I$ with probability $\varepsilon$. Build $\red$ that forges for $\mathcal I_1$.
- $\red$ picks a uniform $k_2$ itself. When $\adv$ asks for $m$, $\red$ gets $t_1=S_1(k_1,m)$ from its own oracle, computes $t_2=S_2(k_2,m)$ and returns $(t_1,t_2)$. This is a perfect simulation.
- $\adv$ outputs $(m^*,(t_1^*,t_2^*))$ with $m^*$ new. $\red$ outputs $(m^*,t_1^*)$.
- If $\adv$'s forgery is accepted, then in particular $V_1(k_1,m^*,t_1^*)$ accepts. $\red$ never asked its oracle for $m^*$. So $\red$ forges with probability $\varepsilon$, which must be negligible.
- If $\mathcal I_2$ is the secure one, swap the roles.

**(b)**

- Say $\mathcal I_1$ is secure. $\red$ picks $k_2$ itself. For a query $m$ it gets $t_1$ from its oracle and returns $t_1\oplus S_2(k_2,m)$.
- $\adv$ outputs a new $m^*$ with $t^*$. $\red$ outputs $(m^*,\ t^*\oplus S_2(k_2,m^*))$.
- The tags are deterministic, so $t^*$ is accepted only if $t^*=S_1(k_1,m^*)\oplus S_2(k_2,m^*)$. Then $t^*\oplus S_2(k_2,m^*)=S_1(k_1,m^*)$, a valid tag for $\mathcal I_1$ on a new message.
- So $\red$ forges with probability $\varepsilon$, which must be negligible. The other case is symmetric.
== note
This uses the definition above, where the forged **message** must be new. Some books also count a new *tag* on an old message. Under that stronger definition (a) can fail. If $\mathcal I_2$ is broken, an adversary may find a second valid $t_2$ for a message it has already queried.
:::

::: q PS2.19 | Protecting a whole database | reduce
Records $m_1,\dots,m_n$ are stored with tags $t_i=S(k,m_i)$. An attacker could still remove or duplicate records. So the owner also computes $t=S(k',(t_1,\dots,t_n))$ with a second key and keeps $(k,k',t)$ on their own machine. (a) Show that updating a single record $m_j$ is efficient. (b) Does this ensure integrity of the database? Let the MAC come from a secure PRF $F$ with $|\mathcal T|$ super-polynomial. Show that $F_n((k,k'),(m_1,\dots,m_n))=F(k',(F(k,m_1),\dots,F(k,m_n)))$ is a secure PRF on $\M^n$.
== ask
A tag of tags. (a) Show that a small change needs little work. (b) Show that the construction, seen as one function of the whole database, is a PRF. Then it is also a secure MAC for the whole database.
== use
Replace the inner and the outer PRF by random functions. The only danger is two different databases with the same list of inner tags.
== write
**(a)**

- Fetch the list $(t_1,\dots,t_n)$ and check that $S(k',(t_1,\dots,t_n))=t$, so that the stored tags can be trusted.
- Compute the new $t_j'=S(k,m_j')$ and replace $t_j$ by it.
- Recompute $t=S(k',(t_1,\dots,t_j',\dots,t_n))$ and store it locally.
- This is one tag on a record and one tag on a list of $n$ short tags. None of the other records is read.

**(b)**

- **Step 1.** Replace the outer $F(k',\cdot)$ by a random function $R'$. The cost is at most $\varepsilon_1$, the PRF advantage.
- **Step 2.** Replace the inner $F(k,\cdot)$ by a random function $R$. The cost is at most $\varepsilon_2$.
- Now the function is $R'(R(m_1),\dots,R(m_n))$. If all $Q$ different queries give different lists $(R(m_1),\dots,R(m_n))$, then $R'$ is applied to different inputs, and all answers are independent and uniform. That is a random function.
- **Collision chance for one pair.** Two different databases differ in some position $j$, so $m_j\ne m_j'$. Their lists are equal only if $R(m_j)=R(m_j')$, which has probability $1/|\mathcal T|$. So the chance is at most $1/|\mathcal T|$.
- Over all pairs the chance is at most $\frac{Q^2}{2|\mathcal T|}$. As long as no collision has happened, the answers reveal nothing about $R$, so choosing queries adaptively does not help.
- The total advantage is at most $\varepsilon_1+\varepsilon_2+\frac{Q^2}{2|\mathcal T|}$. It is negligible because $|\mathcal T|$ is super-polynomial.
- **Conclusion.** So yes, integrity is ensured. A PRF with a large output space is a secure MAC, so nobody without the keys can produce another database, with records changed, removed, added or reordered, that matches $t$. The old database cannot be replayed either, because the current $t$ is kept on the owner's machine.
:::

## 2.6 Chosen ciphertexts and authenticated encryption {#cca 110}

So far the adversary could only ask for encryptions. A real server also *decrypts* whatever arrives and may reveal something about the result. The **CCA** game (chosen-ciphertext attack) adds a decryption oracle.

::: game The CCA game
C: Picks $k\leftarrow\Gen(1^n)$.
A> a message $m$, or a ciphertext $c$
C> $\Enc_k(m)$, or $\Dec_k(c)$
A> $m_0,\ m_1$ of equal length
C> $c^*=\Enc_k(m_b)$ for a secret bit $b$
A: May keep asking, but not for the decryption of $c^*$ itself.
A> $b'$
W: CCA-secure if every PPT adversary wins with probability at most $\frac12+\negl(n)$.
:::

A scheme is **malleable** if you can change a ciphertext so that the plaintext changes in a known way. Every malleable scheme fails CCA. Change $c^*$ a little, ask for its decryption, and undo the change.

A scheme is **unforgeable** if no PPT adversary with an encryption oracle can output a ciphertext that decrypts to a valid message it did not ask for. **Authenticated encryption** means CCA-secure and unforgeable.

| Order | What is sent | Verdict |
|---|---|---|
| Encrypt and authenticate | $\Enc_{k_1}(m),\ \Mac_{k_2}(m)$ | Unsafe. The tag may leak $m$. |
| Authenticate then encrypt | $\Enc_{k_1}(m\cat\Mac_{k_2}(m))$ | CPA-secure and unforgeable, but not always CCA-secure |
| Encrypt then authenticate | $c=\Enc_{k_1}(m),\ \Mac_{k_2}(c)$ | Authenticated encryption, given a MAC where not even a new tag on an old message can be found |

::: q PS2.21 | CBC, OFB and CTR fail under CCA | attack
Show that the CBC, OFB and CTR modes of operation do not give CCA-secure encryption schemes.
== ask
Break all three with one decryption query each.
== use
Flip one bit of the ciphertext. Where does the flip appear in the plaintext? The formulas are in the table in [[1.8]].
== write
- Let $\Delta=10^{n-1}$, so XOR with $\Delta$ flips the first bit. Use one-block messages $m_0=0^n$ and $m_1=1^n$. The challenge is $c^*=\langle IV,c\rangle$.
- **OFB and CTR.** Here $c=m_b\oplus z$, where $z$ depends only on $k$ and $IV$.
- Ask for the decryption of $\langle IV,\ c\oplus\Delta\rangle$. It differs from $c^*$, so this is allowed.
- The answer is $c\oplus\Delta\oplus z=m_b\oplus\Delta$. XOR it with $\Delta$ to get $m_b$.
- **CBC.** Here $c=F_k(IV\oplus m_b)$, and decryption computes $F_k^{-1}(c)\oplus IV$.
- Ask for the decryption of $\langle IV\oplus\Delta,\ c\rangle$. The answer is $F_k^{-1}(c)\oplus IV\oplus\Delta=m_b\oplus\Delta$. XOR it with $\Delta$ to get $m_b$.
- In all three cases the adversary learns $m_b$ and wins with probability 1.
:::

::: q PS2.17 | Encrypting a random pad, again | reduce
$(\Gen,\Enc,\Dec)$ is CPA-secure. $\Enc_1(k,m)$ samples a uniform $r\in\bits^n$ and outputs $c_0=\Enc(k,r)$, $c_1=r\oplus m$. (a) Specify $\Dec_1$. (b) Prove that the new scheme is CPA-secure.
== ask
This is the same question as [[PS1.23]]. It was set twice in 2026, so learn it well.
== use
In the challenge, let $c_0$ encrypt either the true pad $r$ or an unrelated $r'$.
== write
- $\Dec_1(k,(c_0,c_1))=\Dec(k,c_0)\oplus c_1$. Correct, since $r\oplus(r\oplus m)=m$.
- Suppose $\adv$ wins with probability $p$. $\red$ answers a query $m$ by picking $r$, asking its own oracle for $\Enc(k,r)$ and returning it with $r\oplus m$.
- For the challenge $m_0,m_1$, $\red$ picks uniform $r,r'$, sends them as its own challenge and gets $c_0^*$. It flips $b$ and gives $\adv$ the pair $(c_0^*,r\oplus m_b)$. If $\adv$ guesses $b$, $\red$ answers "$r$", otherwise "$r'$".
- If $c_0^*$ encrypts $r$, this is the real game and $\adv$ wins with probability $p$. If it encrypts $r'$, $r\oplus m_b$ is a one-time pad and $\adv$ wins with probability $\frac12$.
- So $\Pr[\red\text{ wins}]=\frac p2+\frac14\le\frac12+\negl(n)$, which gives $p\le\frac12+2\,\negl(n)$.
== note
The full version, with a reason for each line, is at [[PS1.23]].
:::

::: q PS2.18 | Encrypting with a strong permutation | reduce
$F$ is a strong pseudorandom permutation on $n$ bits. For $m\in\bits^{n/2}$, $\Enc$ picks a uniform $r\in\bits^{n/2}$ and outputs $c=F_k(r\cat m)$. Show how to decrypt, and prove that the scheme is CCA-secure for messages of length $n/2$.
== ask
Put random padding in front of the message and run the block cipher once. Show that even a decryption oracle does not help.
== use
**Strong** means it still looks like a random permutation when the adversary can also query the inverse. So replace it by a truly random permutation. Then changing any bit of $c$ gives a completely unrelated plaintext.
== write
- **Decryption.** Compute $F_k^{-1}(c)$ and output its last $n/2$ bits.
- **Step 1.** Replace $F_k,F_k^{-1}$ by a uniform permutation $f$ and its inverse. $\red$ can answer encryption and decryption queries with its two oracles, so this changes the winning probability by at most $\varepsilon_{\text{PRP}}$.
- Let $c^*=f(r^*\cat m_b)$ be the challenge. Let $X_0=r^*\cat m_0$ and $X_1=r^*\cat m_1$.
- **Bad event.** Some query, other than the challenge, touches $X_0$ or $X_1$. That means an encryption query uses the input $X_0$ or $X_1$, or a decryption query has the answer $X_0$ or $X_1$.
- **Encryption queries.** Each uses a fresh uniform $r$, and $r=r^*$ has probability $2^{-n/2}$.
- **Decryption queries.** Each ciphertext $c\ne c^*$ that has not appeared before decrypts to a uniform value among the at least $2^n-q$ unused ones. It equals the one relevant value with probability at most $\frac1{2^n-q}$. Values that came up before the challenge match the fresh $r^*$ with probability at most $2^{-n/2}$ each.
- So with $q$ queries in total, $\Pr[\text{Bad}]\le\frac{2q}{2^{n/2}}$ for large $n$.
- **If Bad does not happen, $b$ is hidden.** Take any $f$ that fits what $\adv$ saw with $b=0$. Let $f'$ be $f$ with the outputs on $X_0$ and $X_1$ swapped. Then $f'$ with $b=1$ gives exactly the same view.
? The challenge is $f(X_0)=c^*$ in the first case, and $f'(X_1)=f(X_0)=c^*$ in the second.
? No other query touches $X_0$ or $X_1$, so all other answers are the same.
? $f$ and $f'$ are equally likely, so the view is equally likely with $b=0$ and $b=1$.
- So $\adv$ wins with probability $\frac12$ when Bad does not happen. In total,
- $$\Pr[\adv\text{ wins}]\le\frac12+\frac{2q}{2^{n/2}}+\varepsilon_{\text{PRP}}$$
- This is $\frac12$ plus a negligible amount, so the scheme is CCA-secure.
:::

::: q PS2.20 | Unforgeable but not CCA-secure | counter
Show a CPA-secure private-key encryption scheme that is unforgeable but is not CCA-secure.
== ask
Unforgeability stops new *messages*. It does not stop a second ciphertext for the *same* message. Use that gap.
== use
Add a useless bit to the ciphertext that decryption ignores.
== write
- Let $(\Gen,\Enc,\Dec)$ be CPA-secure and unforgeable, for example encrypt-then-authenticate.
- Define $\Enc'_k(m)=\Enc_k(m)\cat 0$. $\Dec'_k(c\cat\beta)=\Dec_k(c)$ for either value of the bit $\beta$.
- **CPA-secure.** Adding a constant 0 gives no information. A reduction appends the 0 itself.
- **Unforgeable.** If $c\cat\beta$ decrypts to a valid message that was never queried, then $c$ is a forgery for the original scheme.
- **Not CCA-secure.** The challenge is $c^*=c\cat 0$. Ask for the decryption of $c\cat 1$.
- This is a different string, so it is allowed. The answer is $m_b$, and the adversary wins with probability 1.
:::

::: q PS2.16 | Authenticate, then encrypt | reduce
Prove that authenticate-then-encrypt, with any CPA-secure encryption scheme and any secure MAC, gives a CPA-secure encryption scheme that is unforgeable.
== ask
The scheme sends $\Enc_{k_E}(m\cat t)$ with $t=\Mac_{k_M}(m)$. Prove two separate properties with two separate reductions.
== use
In each reduction, $\red$ picks the *other* key itself.
== write
- **Scheme.** $k=(k_E,k_M)$, independent keys. $\Enc'_k(m)=\Enc_{k_E}(m\cat\Mac_{k_M}(m))$. $\Dec'_k(c)$ decrypts $c$ to $m\cat t$ and outputs $m$ if $\Vrfy_{k_M}(m,t)=1$, and $\bot$ (reject) otherwise.

**CPA-secure**

- Suppose $\adv$ wins the CPA game for the scheme with probability $\frac12+\varepsilon$. Build $\red$ against $\Enc$.
- $\red$ picks $k_M$ itself. For a query $m$ it computes $t=\Mac_{k_M}(m)$ and asks its own oracle for $\Enc_{k_E}(m\cat t)$.
- For the challenge $m_0,m_1$ it computes both tags and sends $m_0\cat t_0$ and $m_1\cat t_1$, which have equal length, as its own challenge. It passes the answer to $\adv$ and repeats $\adv$'s guess.
- The simulation is perfect, so $\red$ wins with probability $\frac12+\varepsilon$, and $\varepsilon$ is negligible.

**Unforgeable**

- Suppose $\adv$ outputs, with probability $\varepsilon$, a ciphertext $c$ with $\Dec'_k(c)=m^*\ne\bot$, where $m^*$ was never queried. Build $\red$ against the MAC.
- $\red$ picks $k_E$ itself. For a query $m$ it gets $t$ from its MAC oracle and returns $\Enc_{k_E}(m\cat t)$.
- When $\adv$ outputs $c$, $\red$ decrypts it with $k_E$ to get $m^*\cat t^*$ and outputs $(m^*,t^*)$.
- If $\adv$ succeeds, $\Vrfy_{k_M}(m^*,t^*)=1$ and $m^*$ was never sent to the MAC oracle. So this is a forgery with probability $\varepsilon$, and $\varepsilon$ is negligible.
:::

::: q PS2.29 | Five ways to combine encryption and a MAC | counter
$(\Enc,\Dec)$ is computationally indistinguishable and $\mathsf{MAC}$ is unforgeable under CMA. Keys $K_1,K_2$ are independent. Decide for each whether it is secure, meaning both indistinguishable and unforgeable. (a) $M,\ \mathsf{MAC}_{K_2}(\Enc_{K_1}(M))$ (b) $\Enc_{K_1}(M,\mathsf{MAC}_{K_2}(M))$ (c) $\Enc_{K_1}(M),\ \mathsf{MAC}_{K_2}(M)$ (d) $\Enc_{K_1}(M),\ \mathsf{MAC}_{K_2}(\Enc_{K_1}(M))$ (e) $\Enc_{K_1}(M,A)$, where $A$ is Alice's identity and Bob checks that the second half of the plaintext is $A$.
== ask
For each message format ask two questions. Can an eavesdropper learn something about $M$? Can an attacker make Bob accept a message that Alice did not send?
== use
Write "private?" and "unforgeable?" for each one. Remember that a MAC gives no promise at all about hiding its message.
== write
- **(a) Not secure.** $M$ is sent in the clear, so there is no privacy. It is also unusable, because $\Enc$ is randomised and Bob cannot recompute the ciphertext that was authenticated.
- **(b) Secure.** This is authenticate-then-encrypt. $M$ and the tag are both inside the encryption, so it is indistinguishable. A ciphertext that decrypts to a new $M$ with a valid tag contains a MAC forgery. The two reductions are in [[PS2.16]].
- **(c) Not secure.** The tag is computed on $M$ and sent in the clear. A MAC need not hide its message.
? Example. If $\Mac$ is secure, so is $\Mac'_k(M)=M\cat\Mac_k(M)$. With it, the tag shows $M$ completely.
? Even with a good MAC, a deterministic tag shows when the same $M$ is sent twice. Under chosen plaintexts this breaks indistinguishability.
- It is unforgeable, since a new $M$ needs a valid MAC on it. But privacy fails.
- **(d) Secure.** This is encrypt-then-authenticate. The tag depends only on the ciphertext, so it adds no information about $M$, and indistinguishability is kept.
- It is unforgeable because a new message $M'$ needs a new ciphertext, and a valid tag on a new ciphertext is a MAC forgery. This is the best choice of the five.
- **(e) Not secure.** It is private, but encryption alone does not protect against changes.
? Example. Let $\Enc$ be counter mode, $c=(M\cat A)\oplus\text{key stream}$. Flip any bit in the first half of $c$. Bob decrypts to $M\oplus\Delta$ and $A$, and the check on $A$ passes.
- So an attacker can make Bob accept a message Alice never sent. Also, $A$ is public, so it proves nothing.
- **Summary.** (b) and (d) are secure. (a) and (c) fail on privacy. (e) fails on unforgeability.
== note
If "secure" had meant CCA security, (b) would fail for some choices of $\Enc$, and (d) is the one that works in general.
:::

## 2.7 Send now, open later {#timed 15}

::: q PS2.4 | A message that opens at a set time | explain
There is one public channel between Alice and Bob. No active adversary is present, though passive ones may be. Alice wants to send a message at time $t$ so that Bob can read it only after time $t+t_1$, where $t_1$ may be arbitrarily large. The channel has no delay. Design a simple protocol using private-key and public-key cryptography.
== ask
Bob must *hold* the message early but be unable to read it yet. Eavesdroppers must never be able to read it.
== use
Separate the locked box from its key. Send the box now and the key later. The key has to travel safely over the same public channel.
== write
- **Setup.** Bob generates a public-key pair $(pk,sk)$ and sends $pk$ to Alice. There is no active adversary, so $pk$ arrives unchanged and no certificates are needed.
- **At time $t$.** Alice picks a fresh uniform symmetric key $k$ and sends $c_1=\Enc^{\text{sym}}_k(m)$.
- **At time $t+t_1$.** Alice sends $c_2=\Enc^{\text{pub}}_{pk}(k)$. There is no delay, so Bob gets it at once. He computes $k=\Dec_{sk}(c_2)$ and then $m=\Dec_k(c_1)$.
- **Bob cannot read early.** Before $t+t_1$ he has only $c_1$. The key $k$ is uniform and he has received nothing that depends on it otherwise. Reading $m$ would break the CPA security of the symmetric scheme.
- **Eavesdroppers never read it.** They see $pk,c_1,c_2$. By the security of the public-key scheme $c_2$ hides $k$, and then $c_1$ hides $m$.
- **Why use both kinds.** The long message is encrypted once with the fast symmetric scheme. Only the short key needs public-key encryption. The waiting time $t_1$ can be as long as Alice likes, because she simply keeps $k$ until then.
== note
Alice has to be online at time $t+t_1$. If she cannot be, she can give $k$ to a trusted party, or use a time-lock puzzle, where finding $k$ needs a known number of steps that cannot be done in parallel.
:::

::: remember For this page
- Collision proofs walk backwards until the inputs differ.
- MAC attacks mix, reorder or cancel pieces of old tags.
- For any "either one is secure" claim, the reduction creates the other key itself.
- Malleable means not CCA-secure. Encrypt first, then authenticate the ciphertext.
:::
