desc: Problem Set 2 of POIS 2026, taught and solved. Groups, hash functions, the birthday bound, Merkle-Damgard, MACs and their attacks, CCA security and authenticated encryption.
lead: How do you know that nobody changed a message on the way? This page answers that and solves all 29 questions of Problem Set 2.

Suppose you message your bank, "pay ₹100 to Ravi". Somebody on the way changes it to ₹900. Scrambling the message does not prevent this, because some scrambled messages can be changed without being read. The bank needs a way to check that the message is exactly what you sent.

There are two tools for this.

- A **hash** is a short fingerprint of a file. If the file changes, the fingerprint changes too.
- A **MAC** is a fingerprint that only somebody with the secret key can make. You attach it to your message, and the bank checks it.

The page begins with a little maths on groups, since a few questions ask for it. After that come hashes and then MACs. Near the end you combine a MAC with encryption.

Read [[1.7]] and [[1.8]] on the previous page before the MAC sections here. You can do groups and hashes without them.

{{times}}

## 2.1 Groups {#groups 55}

### In simple words

Think of a clock with the hours 0 to 11, and the operation "add hours". Four things are true of it.

- Adding two hours always gives an hour on the same clock. This is called **closed**.
- $(2+3)+4$ and $2+(3+4)$ are the same. This is called **associative**.
- Adding 0 changes nothing. 0 is the **identity**.
- Every hour can be undone. After going 5 ahead, go 7 more and you are back at 0. So 7 is the **inverse** of 5.

Any set with an operation that has these four properties is a **group**. That is all the word means. We care about groups because division ("undoing") always works in them, and RSA and Diffie–Hellman need that.

In the questions below, the operation is written as multiplication. So the identity is written 1 and the inverse of $a$ is written $a^{-1}$. If the group is a clock, read "multiply" as "add" and "1" as "0".

To prove that something is a group, check the four properties one by one. It is like filling a form.

A **group** is a set $\G$ with one operation, written here as multiplication, that has four properties.

1. **Closed.** If $a,b\in\G$ then $ab\in\G$.
2. **Associative.** $(ab)c=a(bc)$.
3. **Identity.** There is an element $1$ with $1a=a1=a$.
4. **Inverses.** Each $a$ has some $a^{-1}$ with $aa^{-1}=a^{-1}a=1$.

A **subgroup** is a subset that is itself a group under the same operation. $\langle g\rangle$ means everything you can reach from $g$, the set $\{g^0,g^1,g^2,\dots\}$.

::: q PS2.1 | Powers of one element form a subgroup | count | medium
$\G$ is a finite group and $g\in\G$. Show that $\langle g\rangle$ is a subgroup of $\G$. Is the set $\{g^0,g^1,\dots\}$ necessarily a subgroup when $\G$ is infinite?
== ask
Start with one element $g$ and collect all its powers $1,g,g^2,g^3$ and so on. Show that this collection is a group by itself when the big group is finite. Then show that it can fail if the big group is infinite.
== use
In a finite group the powers must repeat at some point. So some positive power of $g$ equals 1.
== idea
Take the clock with 12 hours and $g=3$. Its "powers" are $0,3,6,9$, and then 0 again. These four hours form a small clock of their own.

Three of the four properties are easy. A power times a power is a power, so it is closed. Associativity comes from the big group. And $g^0=1$ is there.

The inverse needs one idea. The group is finite, so the list $1,g,g^2,\dots$ cannot go on forever without repeating. It must come back to 1 at some point, say $g^m=1$. Now walking forward also takes you back. On the clock, after 3 hours you can go 9 more hours to reach 0. So the inverse of 3 is 9, which is already in the list. In general the inverse of $g^a$ is $g^{m-a}$, or the same with a larger multiple of $m$ if $a$ is bigger than $m$.

**When the group is infinite** the list may never come back. Take all whole numbers with addition, and $g=1$. You get $0,1,2,3,\dots$, and you never reach $-1$. So 1 has no inverse in the list.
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

::: q PS2.2 | The product of two groups | count | easy
Prove that if $\G,\mathbb H$ are groups, then $\G\times\mathbb H$ is a group.
== ask
You are given two groups, and you make pairs by taking one element from each. They want you to say how two such pairs should be multiplied. Then you have to check that the pairs form a group as well.
== use
Do everything separately in each coordinate.
== idea
Picture two clocks on the same wall, one with 12 hours and the other with 5. A "pair" is whatever the two clocks are showing at the moment. Suppose I ask you to add (3, 2) and (10, 4). You would add 3 and 10 on the first clock to get 1. Then you would add 2 and 4 on the second clock to get 1 again. The two clocks never affect each other.

Because of that, each of the four properties for the pair follows from the same property on the two separate clocks. Take the inverse, for example. To undo a pair you undo the first clock and you undo the second clock. Both of those are possible since each clock is a group. The identity is both clocks showing 0, and the other two properties go the same way.

Nothing clever is needed here, so the marks are for writing all four properties out properly. When the answer says $1_{\G}$, it means the identity element of the first group.
== write
- Define $(g_1,h_1)\cdot(g_2,h_2)=(g_1g_2,\ h_1h_2)$, using the operation of $\G$ in the first place and of $\mathbb H$ in the second.
- **Closed.** $g_1g_2\in\G$ and $h_1h_2\in\mathbb H$, so the result is a pair of the right kind.
- **Associative.** $((g_1,h_1)(g_2,h_2))(g_3,h_3)=((g_1g_2)g_3,(h_1h_2)h_3)$. This equals $(g_1(g_2g_3),h_1(h_2h_3))=(g_1,h_1)((g_2,h_2)(g_3,h_3))$, because both groups are associative.
- **Identity.** $(1_{\G},1_{\mathbb H})\cdot(g,h)=(g,h)$, and the same from the right.
- **Inverses.** $(g,h)\cdot(g^{-1},h^{-1})=(1_{\G},1_{\mathbb H})$, and the same from the right.
:::

::: q PS2.3 | Arithmetic in $\Z_{21}^*$ | compute | easy
(a) How many elements are in $\Z_{21}^*$? List them. (b) What is $\varphi(21)$? (c) Compute $[11^{-1}\bmod 21]$. (d) Compute $[2^{2403}\bmod 21]$ by hand.
== ask
First list the numbers below 21 that share no factor with 21 and count them. After that you need one division and one very large power, both done with remainders on division by 21.
== use
$21=3\cdot 7$. The material is in [[B.4]].
== idea
For (a), go through the numbers from 1 to 20 and strike out whatever is in the 3 times table or the 7 times table, because $21=3\times7$. Twelve numbers are left over, and $\Z_{21}^*$ is simply the name of that list.

Part (b) is then free, since $\varphi(21)$ means "how many numbers are in that list", which is 12. You can also get it from the formula as $(3-1)(7-1)$. It is good to write both so that the examiner can see they match.

In (c) they want the number which, when multiplied by 11, leaves remainder 1 on division by 21. The numbers are so small that trying a few is faster than any method. The second one you try works, because $11\times2=22$.

Part (d) looks scary until you remember that powers start repeating when you work with remainders. Euler's theorem tells us that $2^{12}\equiv1$ here, so whenever you find twelve 2s multiplied together you can drop them. Since 12 goes into 2403 exactly 200 times with 3 left over, the whole thing comes down to $2^3=8$. If you have ever worked out which day of the week your birthday falls on next year, you have already done this kind of sum.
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

## 2.2 Hash functions {#hash 100}

### In simple words

A **hash function** takes a file of any size and gives back a short string, say 256 bits. The string is called the hash, and it is like a fingerprint of the file. The same file always gives the same fingerprint. If you change even one letter, the fingerprint changes completely.

Say you download a 4 GB Linux file from a friend's mirror. The official website shows the file's hash. You compute the hash of your copy and compare. If they match, your copy is fine.

This works only if nobody can make a different file with the same hash. Two different inputs with the same hash are called a **collision**. Collisions must exist, because there are more files than 256-bit strings. If 13 people are asked for their birth month, two of them must give the same one. A good hash function has collisions that nobody can **find**.

There are three levels of safety.

| Name | What the attacker is trying to do |
|---|---|
| Collision resistance | Find *any* two inputs with the same hash |
| Second-preimage resistance | Given one input, find another one with the same hash |
| Preimage resistance | Given only a hash, find an input that gives it |

The first task is the easiest for the attacker, since he has full freedom. So a function that is secure even against that is the strongest.

**How many tries are needed?** In a class of only 23 students, the chance that two share a birthday is already more than half, although there are 365 days. The reason is that 23 students form 253 *pairs*. In the same way, an $n$-bit hash needs only about $2^{n/2}$ tries for a collision, and not $2^n$.

The letter $s$ below is a public label for the hash function that is being used. It is not a secret. You can ignore it while reading.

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

::: q PS2.9 | The songs on the phone | compute | medium
A student has $n$ songs and plays songs uniformly at random with replacement. How many songs must be played so that the probability of at least one repeat is at least 50%? (1) Derive an equation for the number of plays in terms of $n$. (2) Estimate it for $n=3500$.
== ask
Your playlist is on shuffle, and a song may come again at any time. After how many songs is the chance of hearing some song twice at least 50%? Find a formula for $n$ songs, then put $n=3500$.
== use
Work out the probability of *no* repeat first. Use $1-x\approx e^{-x}$ for small $x$.
== idea
It is easier to find the chance that **no** song repeats and then subtract it from 1.

The first song can be anything. The second has to differ from it, which happens with chance $1-\frac1n$. The third has to differ from two songs, which happens with chance $1-\frac2n$. This goes on for all $q$ songs. Every one of these has to happen, so you multiply the chances.

A long product like that is difficult to handle, so we replace it by something easier. When $x$ is small, $1-x$ is nearly the same as $e^{-x}$. You can check on a calculator that $e^{-0.01}=0.99005$, whereas $1-0.01=0.99$. Powers of $e$ are convenient because their exponents simply add up when you multiply them, and $1+2+\dots+(q-1)$ is $\frac{q(q-1)}2$. The chance of no repeat is therefore about $e^{-q(q-1)/(2n)}$.

Setting this equal to $\frac12$ and solving for $q$ gives roughly $1.18\sqrt n$. With $n=3500$ the square root is about 59, and the answer comes to about 70 songs.

Most people expect a much larger number when there are 3500 songs on the phone. This is the birthday effect, and it is the reason why hashes have to be long.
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
Multiplying out the exact product gives a repeat with probability 50.07% at 70 plays and just under 50% at 69. So 70 is also the exact answer.
:::

::: q PS2.5 | Hashing twice | reduce | medium
$(\Gen,H)$ is collision resistant. Is $(\Gen,\hat H)$ with $\hat H^s(x)=H^s(H^s(x))$ necessarily collision resistant?
== ask
$H$ is a good hash function, so nobody can find a collision. Now hash the result once more, $\hat H(x)=H(H(x))$. Is this still good for every good $H$?
== use
Take a collision in the double hash and look at the middle values. Are they equal or different?
== idea
Suppose somebody shows you two different files $x$ and $x'$ whose double hashes are equal. Look at the middle stage, after one round of hashing.

- **The middle values are equal.** Then $x$ and $x'$ already had the same hash after the first round. That is a collision in $H$.
- **The middle values are different.** Then two different strings went into the second round, and the same hash came out. That is again a collision in $H$.

In both cases you have found a collision in $H$, which was supposed to be impossible. So nobody can find a collision in the double hash, and the answer is yes.

This is a reduction with only two cases. "Look at where the two calculations become equal" is the idea behind every hash proof on this page.
== write
- **Yes.** Suppose $\adv$ finds a collision $x\ne x'$ with $H^s(H^s(x))=H^s(H^s(x'))$ with probability $\varepsilon$.
- Let $u=H^s(x)$ and $u'=H^s(x')$. There are two cases.
- **If $u=u'$**, then $x,x'$ is a collision in $H^s$.
- **If $u\ne u'$**, then $H^s(u)=H^s(u')$, so $u,u'$ is a collision in $H^s$.
- Either way we get a collision in $H^s$ with one or two hash computations. So $\red$ runs $\adv$ and outputs whichever pair works, and succeeds with probability $\varepsilon$.
- $H$ is collision resistant, so $\varepsilon$ is negligible and $\hat H$ is collision resistant.
== note
Compare [[PS1.27]] (a). Applying a *one-way* function twice can fail. Collision resistance is kept because the adversary has to present actual inputs.
:::

::: q PS2.14 | From collisions to preimages | reduce | hard
Give formal definitions of second-preimage resistance and preimage resistance. Then (a) prove that collision resistance implies second-preimage resistance, and (b) prove that if a compression function from $2n$ bits to $n$ bits is second-preimage resistant then it is preimage resistant.
== ask
Define the second and third levels of safety from the table above. Then show that (a) the first level gives the second and (b) the second gives the third. Use a hash that shrinks $2n$ bits to $n$ bits.
== use
In (b), $H$ shrinks a lot, so a typical output has about $2^n$ preimages. The inverter cannot know which one you hold.
== idea
To show "level 1 gives level 2", show that **breaking level 2 also breaks level 1**.

**(a)** Suppose someone can take any input $x$ and find another input $x'$ with the same hash. Then I pick an $x$ myself and give it to him. Now $x$ and $x'$ are two different inputs with the same hash. That is a collision, so level 1 is broken too.

**(b)** Suppose someone can take a hash value and find an input for it. I have an $x$ and I need a different $x'$ with the same hash. So I compute $y=H(x)$, give him only $y$, and he returns some input $x'$.

The catch is that he may return the same $x$ that I started with, and then I have gained nothing. But he never saw my $x$. There are $2^{2n}$ inputs and only $2^n$ hashes, so on average $2^n$ inputs share one hash. He has no way to know which of them is mine. The chance that he hits exactly mine works out to at most $2^{-n}$.

The sum in the answer is the average of "one over the number of inputs that share this hash", taken over all hashes.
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

::: q PS2.15 | Joining two hash functions | counter | medium
$(\Gen_1,H_1)$ and $(\Gen_2,H_2)$ are hash functions. $\Gen$ runs both to get $s_1,s_2$, and $H^{s_1,s_2}(x)=H_1^{s_1}(x)\cat H_2^{s_2}(x)$. (a) Prove that if at least one of them is collision resistant, so is $H$. (b) Decide whether the same holds for second-preimage resistance and for preimage resistance, with proofs.
== ask
You have two hash functions. At least one of them is good, but you do not know which one. So you compute both hashes and write them one after the other. Is the combination good, at each of the three levels?
== use
A collision for the pair is a collision for both parts. For preimages think differently. The extra output can *help* the attacker by leaking the input.
== idea
For **collisions** the answer is yes. If two inputs collide in the combination, both halves must agree, so the same two inputs also collide in the good function alone. Nobody can find such a pair. The argument for **second preimages** is the same word for word.

For **preimages** the answer is no, and this is the surprising part. At this level the input itself is the secret. The second hash function may be a badly designed one whose output contains part of the input. Once its output stands next to the good hash, the secret is out.

It is as if you had written a riddle on a card and a foolish friend wrote the answer below it. The riddle is as difficult as it ever was. But nobody needs to solve it any more. In the first two levels the attacker already knows the input. The foolish friend has nothing to give away there.

To prove it, let $H_1$ be a good hash of the first half of the input. Let $H_2$ simply print that first half.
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

::: q PS2.12 | Recovering a key in square-root time | attack | hard
Fix $H:\bits^n\to\bits^{2n}$ and define $F_k(x)=H(k\oplus x)$. Show that an attacker with oracle access to $F_k(\cdot)$ can recover the $n$-bit key $k$ with constant probability in time about $2^{n/2}$.
== ask
A key $k$ of $n$ bits is hidden inside the function $F_k(x)=H(k\oplus x)$, where $H$ is public. You may ask for $F_k(x)$ at points of your choice. Trying every key takes $2^n$ steps. Find the key in about $2^{n/2}$ steps, which is the square root.
== use
Build two lists of $2^{n/2}$ values, one from the oracle and one from $H$ itself. Choose the inputs so that a match is guaranteed, then read $k$ off the match.
== idea
To see how much is saved, take $n=40$. Trying every key needs about a lakh crore steps, while the square root of that is only about 10 lakh.

Cut the key into a left half $k_1$ and a right half $k_2$. We are going to make two lists that must have one entry in common. From that entry you can read off both halves.

1. For the first list, ask the box for $F_k(x)$ at every $x$ whose right half is all zeros. If the left half of $x$ is $a$, then the box hashes the string "$k_1\oplus a$ followed by $k_2$". When $a$ happens to be equal to $k_1$, the left part of this string becomes all zeros.
2. For the second list, work on your own and hash every string of the form "zeros followed by $b$".

Look at the first list where $a=k_1$. It has the hash of "zeros followed by $k_2$". The second list has the hash of the same string where $b=k_2$. So sort the lists, find the common entry, and read off the key as $a\cat b$.

Each list has only $2^{n/2}$ entries, because only half of the bits are changing. This is called a **meet in the middle** attack. Two unrelated entries could also match by accident, but with outputs of $2n$ bits that is very rare. You can always test your key on one more $x$.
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

## 2.3 Hashing long inputs {#md 110}

### In simple words

Suppose you have a small machine that takes two strings and gives back one string. It is called a **compression function**, and we write it as $h$. How can you hash a whole book with such a small machine?

You do it the way you add a long list of numbers on a calculator. The display always shows the total so far. Feed the running value and the first page into the machine, and whatever comes out is the new running value. Then feed that in with the second page, and continue until the book is over. The last running value is the hash of the book. This is the **Merkle–Damgård** method.

Below, the running value is called $z$. It starts from the fixed value $z_0$, and $z_i$ is what you have after page $i$.

After the last page of the book, one more page is added on which the **length** of the book is written. It may look unnecessary, but the questions below show what goes wrong without it.

A **compression function** $h$ takes a fixed number of bits, say $n+n'$, and outputs $n$. Real messages can be of any length. The **Merkle–Damgård transform** builds a hash for long inputs from $h$.

1. Cut $x$ into blocks $x_1,\dots,x_B$ of $n'$ bits. Pad the last one with zeros.
2. Add one more block $x_{B+1}$ holding the length of $x$.
3. Set $z_0=0^n$ and compute $z_i=h(z_{i-1}\cat x_i)$.
4. Output $z_{B+1}$.

::: remember Why it works
Suppose two inputs give the same final value. Walk backwards through the two chains. At each step, either the inputs to $h$ differ and you have a collision in $h$. Or they are the same and you go one step further back. The length block makes sure the walk cannot run past the start of one message while the other continues.
:::

The next three questions are about this argument. In one you repeat it, and in the other two you find out what goes wrong without the length block.

::: q PS2.6 | Merkle–Damgård one bit at a time | reduce | hard
Generalise the Merkle–Damgård transform to the case where $(\Gen,h)$ takes inputs of length $n+1$ and gives outputs of length $n$. It should accept inputs of any length $L<2^n$. Prove that the transform is collision resistant if $(\Gen,h)$ is.
== ask
Do the method above with a very small machine that takes in only **one bit** of the message at each step. Say exactly how to hash a message of any length with it. Then prove that a collision in the big hash always gives a collision in the small machine.
== use
Write $L$ as exactly $n$ bits and append it. Then do the backward walk.
== idea
**Construction.** Feed the message bit by bit. The length also has to be fed in. As only one bit goes in at a time, write the length as a binary number with $n$ bits and feed those one after the other at the end.

**Proof.** Suppose two different messages have the same final value. Walk backwards from the end, comparing the two calculations step by step.

At the last step, the two outputs are equal. Look at what went into the machine.

- If the two inputs are different, stop. Different inputs with the same output are a collision in the machine, and we are done.
- If the two inputs are the same, then the running values before this step were the same too. Move one step back and look again.

Can we walk all the way back without finding a difference? There are two cases.

- **The lengths are different.** The last $n$ steps feed in the two lengths. If no difference showed up, the lengths would be equal, which they are not.
- **The lengths are equal.** Then the walk covers all the message bits. If no difference showed up, the messages would be equal, which they are not.

So a difference must appear somewhere, and there is our collision.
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

::: q PS2.7 | Letting the message choose the start value | attack | medium
Change the transform as follows. Append a 1 to $x$, then enough zeros so that the length is $n$ more than a multiple of $n'$. Parse the result as $z_0,x_1,\dots,x_B$ with $|z_0|=n$ and $|x_i|=n'$. Compute $z_i=h^s(z_{i-1}\cat x_i)$ and output $z_B$. Show how to find a collision for **any** $(\Gen,h)$.
== ask
Somebody changes the method. The first part of the message itself is used as the starting value. The length is not added at the end. Find two messages with the same hash, whichever machine $h$ is used.
== use
If the message may choose the start value, start the second message in the *middle* of the first one's chain.
== idea
Suppose you are adding $5+8+3+9$ on a calculator. If you are allowed to choose the number you start from, you can take 13 and add only $3+9$. Here 13 is just $5+8$. You get the same total from a shorter list.

The same thing works here. Take a message with start value $z_0$ and pages $x_1,x_2,x_3$. After the first page the running value is $z_1$, which anybody can compute because the machine $h$ is public. Now write a second message whose **start value is $z_1$** and whose pages are $x_2,x_3$. From that point on both calculations do exactly the same thing, so they end in the same hash.

The second message is shorter, so it is certainly a different message, and that makes the pair a collision. If the length had been written at the end, as in the original method, the two calculations would have differed in the last step.

The remaining lines in the exam answer only check that the padding, meaning the 1 and the zeros at the end, comes out the same for both messages.
== write
- Take any $x$ of at least $n+n'$ bits. After padding it is $z_0,x_1,x_2,\dots,x_B$ with $B\ge 2$.
- Compute $z_1=h^s(z_0\cat x_1)$.
- Let $x'$ be $x$ with its first $n+n'$ bits replaced by the $n$ bits of $z_1$.
- After padding, $x'$ becomes $z_1,x_2,\dots,x_B$.
? The end of $x'$ is the same as the end of $x$. Its length differs by exactly $n'$, so it gets the same number of padding zeros.
- Hashing $x'$ starts from $z_1$ and then uses $x_2,\dots,x_B$. These are exactly steps 2 to $B$ for $x$. So both give $z_B$.
- $|x'|=|x|-n'$, so $x'\ne x$. This is a collision, found with one computation of $h^s$.
:::

::: q PS2.8 | Leaving out the length | counter | hard
Change the transform as follows. Append a 1 to $x$, then zeros up to a multiple of $n'$. Parse it as $x_1,\dots,x_B$, set $z_0=0^n$, compute $z_i=h^s(z_{i-1}\cat x_i)$ and output $z_B$. Assuming collision-resistant compression functions exist, show there is a collision-resistant $(\Gen,h)$ for which this transform is **not** collision resistant.
== ask
Now the starting value is fixed at zero again, but the length is still not added. Show that this can also fail. You may design a special machine $h$, but you must show that $h$ itself is a good one.
== use
Pattern 5. Make $h$ send one special input back to the start value $0^n$. Then a block can be added in front of any message without any effect.
== idea
We want a page that changes nothing, like adding 0 in a long sum. If such a page exists, put it in front of any message. The message is now different, and the hash is the same.

The running value starts at 00...0. So we design $h$ with one special rule. If the running value is all zeros and the page is all zeros, the output is all zeros. The all-zero page at the beginning then leaves the running value as it was.

Is this $h$ still collision resistant? For all other inputs we let it output a 1 followed by a good hash $g$. So the special output starts with 0 and all the others start with 1. The special input can never collide with anything. And a collision between two normal inputs would be a collision in $g$, which nobody can find. So $h$ is a good machine.

With this $h$, "message" and "zero page + message" always have the same hash. If the length were added at the end, the two lengths would differ, and the trick would not work.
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

::: q PS2.13 | A Merkle tree with a varying number of inputs | reduce | hard
Modify the construction of a Merkle tree so that it is collision resistant even when the number of inputs $t$ may vary.
== ask
A **Merkle tree** hashes many items in pairs, then hashes the results in pairs, and so on. One value is left at the top, as in a knockout tournament. Change it so that it is safe even if nobody has fixed the number of items in advance.
== use
Use the same remedy as Merkle–Damgård. Hash the length in at the end.
== idea
Let us first see what goes wrong. Take four items. The first round of the tournament gives two values $u_1$ and $u_2$. The final gives the top value $h(u_1\cat u_2)$. If somebody now presents a list with only two items, namely $u_1$ and $u_2$ themselves, the top value is $h(u_1\cat u_2)$ again. A list of four and a list of two have the same hash, and that is a collision.

The repair is the one we used for the book, where the length was written on the last page. Once you have the top value $r$, hash it one more time together with the number of items $t$, as $h(r\cat t)$.

The proof is again a backward walk. Suppose that two different lists have the same final hash. Either the last step is already a collision in $h$, or both lists have the same count and the same top value. When the counts are equal the two trees have the same shape. So we can walk down both of them from the top and compare. The lists are different, so at some place two different inputs must have given the same output. That is a collision in $h$.

The extra zero items are there only to bring the number of items up to a power of two. Nobody in the tournament is left without an opponent.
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

::: q PS2.28 | A hash function from discrete logs | reduce | hard
$\Gen$ runs $\mathcal G(1^n)$ to get a group $\G$ of order $q$ and $h_1$, then picks uniform $h_2,\dots,h_t\in\G$. The key is $s=\langle\G,q,(h_1,\dots,h_t)\rangle$. For $x_i\in\Z_q$, $H^s(x_1,\dots,x_t)=\prod_ih_i^{x_i}$. (a) Prove that if DLP is hard and $q$ is prime, this is a fixed-length collision-resistant hash for any $t=\mathrm{poly}(n)$. (b) Discuss how it gives compression regardless of how many bits a group element needs, as long as that is polynomial in $n$.
== ask
Build a hash function using the discrete logarithm from [[1.5]]. The public key is a list of random group elements $h_1,\dots,h_t$. The input is a list of numbers $x_1,\dots,x_t$, and the hash is $h_1^{x_1}h_2^{x_2}\cdots h_t^{x_t}$. (a) Show that finding a collision is as hard as finding discrete logs. (b) Show that the hash can always be made to shrink its input.
== use
Plant the discrete log challenge $y$ inside the $h_i$. A collision becomes a linear equation in the unknown $\log y$.
== idea
**First the simplest case**, $t=2$, with $h_1=g$ and $h_2=y$. Somebody gives you a collision,

$$g^{x_1}y^{x_2}=g^{x_1'}y^{x_2'}.$$

Say $y=g^\alpha$, where $\alpha$ is the unknown discrete log. Compare the exponents of $g$ on both sides. They must be equal, so $x_1+\alpha x_2=x_1'+\alpha x_2'$. This is one equation with one unknown, $\alpha$. Solve it, and you have the discrete log. Since nobody can find discrete logs, nobody can find collisions.

**For more than two elements**, we have one challenge $y$ but must fill many places $h_2,h_3,\dots$. So we mix $y$ into each of them with random numbers, $h_i=g^{a_i}y^{b_i}$. They look completely random to the attacker. When he returns a collision, we again get one equation for $\alpha$.

The equation is useless only if $\alpha$ drops out of it. The attacker does not know our $b_i$, so this happens with chance only $\frac1q$. Here $q$ is the size of the group, a huge number.

**(b)** The output is one group element, of fixed size. Each extra $x_i$ adds more input. So take $t$ big enough, and the input is longer than the output.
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

## 2.4 MACs, and how they break {#mac 125}

### In simple words

Encryption hides a message, but it does not stop anyone from **changing** it. Say you send your bank "pay ₹100 to Ravi". If somebody can change it to ₹900 on the way, hiding it has not helped you.

A **MAC** (message authentication code) solves this. Alice computes a short code from the message and the secret key, and sends it along with the message. The code is called a **tag**. Bob has the same key, so he computes the tag again and compares. If somebody has changed the message, the tag does not match. Without the key, nobody can make the right tag for the changed message.

**When is a MAC broken?** The attacker may collect tags on as many messages as he likes. He wins if he can produce a correct tag on just one **new** message, which he never asked about. This is called a **forgery**.

**How to find a forgery.** Most bad MACs compute something for each piece of the message separately and then join the results. So collect tags on a few messages and cut them into pieces. These you can then join into a tag for a new message. It is like cutting words out of different newspapers to write a new letter.

**CBC-MAC** works like the running value in [[2.3]]. Keep a running value $t$, starting at zero. For each block of the message, XOR the block onto the running value and pass the result through $F_k$. The last running value is the tag.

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

**The basic MAC.** For $n$-bit messages, $\Mac_k(m)=F_k(m)$ with a PRF $F$ is secure. Predicting the tag of a new message means predicting a random function at a new point. This works with probability $2^{-n}$.

**CBC-MAC** handles longer messages. Start with $t_0=0^n$, compute $t_i=F_k(t_{i-1}\oplus m_i)$ and output **only the last** $t_\ell$. It is secure for messages of one fixed length. It is not secure when lengths vary.

::: warn How to write a MAC attack
State every query, the forged pair, why it is accepted and why the message is new. Four lines are enough for full marks.
:::

::: q PS2.22 | Two halves, two tags | attack | easy
For messages $m_0\cat m_1$ with $|m_0|=|m_1|=n-1$, $\Mac_k$ outputs $t=F_k(0\cat m_0)\cat F_k(1\cat m_1)$. Is this MAC secure? Prove your answer.
== ask
The message has two halves. The tag is made of two separate tags, one for each half. Can you put together a valid tag for a message that was never sent?
== use
Nothing ties the two halves of one message together.
== idea
Think of an agreement on two sheets of paper, where each sheet is signed separately. If you have two such agreements, you can take sheet 1 from the first and sheet 2 from the second. Both signatures are genuine, but nobody ever agreed to this combination.

So ask for tags on two messages.

1. "PAY RAVI" + "₹100"
2. "PAY SITA" + "₹900"

Take the first half of tag 1 and the second half of tag 2. Together they are a correct tag for "PAY RAVI" + "₹900". This message was never sent, so it is a forgery.

From the 0 and 1 inside the formula you can see which sheet is the first and which is the second. You cannot see which sheets **belong together**.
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

::: q PS2.23 | Three XOR MACs | attack | medium
$F$ is a PRF and $\langle i\rangle$ is an $n/2$-bit encoding of $i$. Show that each MAC is insecure, even for fixed-length messages. (a) $t=F_k(m_1)\oplus\cdots\oplus F_k(m_\ell)$ with $m_i\in\bits^n$. (b) $t=F_k(\langle 1\rangle\cat m_1)\oplus\cdots\oplus F_k(\langle\ell\rangle\cat m_\ell)$ with $m_i\in\bits^{n/2}$. (c) Choose uniform $r\in\bits^n$, compute $t=F_k(r)\oplus F_k(\langle 1\rangle\cat m_1)\oplus\cdots\oplus F_k(\langle\ell\rangle\cat m_\ell)$, and let the tag be $(r,t)$.
== ask
You are given three MACs, each of which was meant to repair the one before it. All of them compute one value for each block and XOR everything together. Forge a tag for each.
== use
XOR ignores order and lets terms cancel. In (c), nothing stops the *adversary* from choosing $r$ in its forgery.
== idea
XOR has two weaknesses that we can use. The result does not depend on the order, and whatever appears twice cancels out.

In (a) the blocks carry no position number, so the message "A B" has the same tag as "B A". You ask for the tag of one and submit it with the other.

In (b) every block has its position number and swapping no longer works. So we use the second weakness and ask for three tags.

| Message | Tag |
|---|---|
| (a, b) | A ⊕ B |
| (a′, b) | A′ ⊕ B |
| (a, b′) | A ⊕ B′ |

If you XOR all three tags, A and B both appear twice and go away, which leaves A′ ⊕ B′. This is the correct tag for (a′, b′), a message that you never asked about.

In (c) there is a random $r$, and $F_k(r)$ is XORed in as well. The sender picks $r$ at random, but when you are the forger nobody can force you to do the same. Choose $r$ to be the very string that is used for the message block, so that the same value is XORed with itself. The tag is then all zeros, and you know it without having asked for anything.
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

::: q PS2.24 | A tag that leaks the next message | attack | medium
For messages $m_1\cat m_2$ with $|m_1|=|m_2|=n$, the tag is $F_k(m_1)\cat F_k(F_k(m_2))$. Show that this MAC is insecure.
== ask
The tag is in two parts. The first part applies $F_k$ to the first half of the message. The second part applies $F_k$ **twice** to the second half. Find a forgery.
== use
The first half of a tag gives you $F_k$ of anything. Use one of those outputs as a message block.
== idea
The first part of any tag is an ordinary value of $F_k$. So the tagging machine will compute $F_k(x)$ for any $x$ we like and show it to us. That is already a bad sign.

Ask for the tag of the message $x\cat x$. You get two things.

- $u=F_k(x)$
- $v=F_k(F_k(x))$, which is the same as $F_k(u)$

Now we know the value of $F_k$ at two places, at $x$ and at $u$. Build a message whose tag needs only these. Take $u$ as the first half and $x$ as the second half.

- First part of its tag: $F_k(u)=v$.
- Second part of its tag: $F_k(F_k(x))=v$.

So the tag is $v\cat v$, and we have it already. The message $u\cat x$ is new. One question was enough.
== write
- Query $x\cat x$ for any $x\in\bits^n$. The tag is $u\cat v$ with $u=F_k(x)$ and $v=F_k(F_k(x))=F_k(u)$.
- Output the message $u\cat x$ with the tag $v\cat v$.
- **Accepted.** The correct tag of $u\cat x$ is $F_k(u)\cat F_k(F_k(x))=v\cat v$.
- **New.** $u\cat x\ne x\cat x$ unless $F_k(x)=x$, which happens with negligible probability for a PRF. If it does happen, use another $x$.
- One query is enough, and the attack succeeds with probability close to 1.
:::

::: q PS2.25 | A secure MAC that is not a PRF | counter | medium
Any deterministic MAC can be viewed as a keyed function. Give a secure deterministic MAC in which $\Mac$ is **not** a pseudorandom function.
== ask
Every good PRF can be used as a MAC. Is the opposite also true, so that every good MAC looks random? Show that it is not, by giving one good MAC whose tags clearly do not look random.
== use
Pattern 5. Add something to the tag that is harmless for forging but clearly not random.
== idea
A MAC has only one duty. Nobody should be able to **make** a tag without the key. Nobody said that tags must look random.

So take a good MAC and add a 0 at the end of every tag.

- **Can anyone forge now?** No. Everybody already knew that the last bit would be 0, so it gives no help. Remove that 0 from a forged tag and you have a forged tag for the original MAC, which is impossible.
- **Does it look random?** No. The last bit is always 0. With a random function, it would be 1 about half of the time. Look at ten tags. If all ten end in 0, you are almost sure.

The chance that a random function gives 0 at the end $q$ times in a row is $2^{-q}$.
== write
- Let $F$ be a PRF and define $\Mac_k(m)=F_k(m)\cat 0$. $\Vrfy$ recomputes the tag and compares.
- It is deterministic.
- **Secure.** Suppose $\adv$ forges with probability $\varepsilon$. Build a forger for the basic MAC $F_k(m)$. It answers each query by appending 0 to the tag it gets, and at the end deletes the last bit of $\adv$'s forged tag. It succeeds with probability $\varepsilon$, so $\varepsilon$ is negligible.
- **Not a PRF.** The last output bit is always 0. For a random function it is 0 with probability $\frac12$. Asking $q$ different messages and checking that every last bit is 0 has advantage $1-2^{-q}$.
:::

::: q PS2.26 | CBC-MAC with mixed lengths | attack | medium
Basic CBC-MAC is used with messages of different lengths. (a) $\Vrfy$ accepts any length, but the sender only authenticates messages of length $2n$. Show how to forge a tag on a message of length $4n$. (b) The receiver only accepts 3-block messages, but the sender authenticates messages of any length that is a multiple of $n$. Show how to forge a tag on a new message.
== ask
CBC-MAC is safe only when all messages have the same fixed length. (a) The sender sticks to one length, but the receiver accepts any. (b) The receiver sticks to one length, but the sender signs any. Find a forgery in both cases.
== use
After some blocks, the internal state equals a tag you have seen. XOR that tag into your next block to cancel the state, so that the rest behaves like a fresh message.
== idea
Remember the running value. The tag **is** the running value after the last block. So if you know the tag of a message, you know the exact state of the calculation.

**The trick.** Suppose the running value is $t$, and you know $t$. Make the next block "$c\oplus t$". The machine XORs the running value onto it, $c\oplus t\oplus t=c$. The old running value has cancelled, and it is as if a fresh calculation started with the block $c$.

So you can glue two messages together.

**(a)** Ask for the tags of $(a,b)$ and $(c,d)$, which are $t$ and $t'$. Now submit the 4-block message $a,\ b,\ c\oplus t,\ d$. After two blocks the running value is $t$. The third block cancels it, and from there the calculation is exactly that of $(c,d)$. It ends in $t'$, which we know.

**(b)** The same trick, with a 1-block message and a 2-block message glued into 3 blocks. The sender signs the short ones, and the receiver accepts the long one.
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

::: q PS2.11 | CBC-MAC with a random IV | attack | easy
A MAC picks a random $IV\in\mathcal X$ and outputs $(IV,t)$ with $t=F_{\text{CBC}}(x_1\oplus IV,x_2,\dots,x_v)$. Verification recomputes $t$ from the given $IV$. Show that this MAC is completely insecure, and is not even a prefix-free secure PRF.
== ask
In CBC *encryption* the random start value is essential. Somebody adds one to CBC-MAC too, and sends it along with the tag. Show that this makes the MAC useless.
== use
Only $x_1\oplus IV$ matters. The adversary can change both without changing the XOR.
== idea
The first step XORs the first block with the start value. Only the result of this XOR is used afterwards.

So flip the same bit in both, the first block and the start value. The two flips cancel, the result of the XOR is the same as before, and the tag stays correct.

Take small numbers. The block is 0101 and the IV is 0011, so the XOR is 0110. Now flip the first bit in both. The block is 1101 and the IV is 1011. The XOR is again 0110. Bob accepts the tag, but the message has changed.

The attacker can change the first block into anything he wants. If the amount of money is in that block, this is a disaster.

In plain CBC-MAC the start value is fixed at zero, so the attacker cannot adjust it. That is why the fixed value is right for a MAC, while a random one is right for encryption.

The last part about "prefix-free" means that the MAC fails even a weaker requirement. The two messages have the same length and different first blocks, so neither is the beginning of the other. Such a pair is allowed even under the weaker rule.
== write
- Query any message $(x_1,\dots,x_v)$ and get $(IV,t)$.
- Pick any $\Delta\ne 0$. Output the message $(x_1\oplus\Delta,x_2,\dots,x_v)$ with the tag $(IV\oplus\Delta,\ t)$.
- **Accepted.** The verifier computes $(x_1\oplus\Delta)\oplus(IV\oplus\Delta)=x_1\oplus IV$. All the other inputs are the same, so the result is $t$.
- **New.** The first block has changed. One query is enough, it always works, and $\Delta$ lets the adversary set the first block to anything it likes. So it is completely insecure.
- **Not even prefix-free secure.** The two messages have the same length and differ in the first block. So neither is a prefix of the other. The attack is allowed in the prefix-free game as well.
- A secure PRF, even a prefix-free one, would make the value on the second message unpredictable. Here it is known in advance to be $t$.
:::

::: q PS2.27 | Timing the verifier | attack | easy
Tags are $n$ bytes long. $V(k,m,t)$ computes $t'=S(k,m)$ and then compares byte by byte, for $i=0$ to $n-1$. If $t[i]\ne t'[i]$ it rejects and exits at once. (a) Show that an attacker who can measure response times can forge a tag on any message $m$ with at most $256\cdot n$ queries to $V$. (b) How would you implement $V$ to prevent this?
== ask
The server checks a tag byte by byte, and stops at the first wrong byte. So a tag with more correct bytes at the beginning takes slightly longer to reject. Use this to find the whole tag, and then say how to write the check safely.
== use
Find the tag one byte at a time. A byte has only 256 values.
== idea
Think of a number lock that gives a tiny click when the first wheel is right. You turn the first wheel until it clicks, then the second, and so on. A lock with 4 wheels needs at most $10+10+10+10=40$ tries in place of $10^4=10000$.

Here the "click" is time. Send tags that start with 0, 1, 2 and so on up to 255. One of them takes slightly longer, because the server went on to check the second byte. That is the correct first byte. Fix it, and do the same for the second byte.

Each byte needs at most 256 tries. For $n$ bytes that makes $256\cdot n$, in place of $256^n$. For a 16-byte tag it is only 4096 tries.

**The repair.** Always compare all the bytes, even if the first one is already wrong, and say yes or no only at the end. Then every wrong tag takes the same time, and there is no click to listen to.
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

## 2.5 Proving a MAC secure {#mac-proofs 50}

### In simple words

To prove a MAC secure we use the Godrej lock argument from [[B.6]]. Suppose somebody can forge tags for my new MAC. I show how to use him to forge tags for the old MAC, which is known to be good. That is impossible, so the forger does not exist.

When two parts are combined and only one is known to be good, there is a standard trick. **I make the key of the other part myself.** Then I can do all the work for that part on my own. I need outside help only for the good part.

::: q PS2.10 | Combining two MACs | reduce | medium
Build a MAC from $\mathcal I_1=(S_1,V_1)$ and $\mathcal I_2=(S_2,V_2)$ that is secure if **either one** is secure. (a) $S((k_1,k_2),m)=(S_1(k_1,m),S_2(k_2,m))$, accepting if and only if both tags verify. (b) Both are deterministic with tags in $\bits^n$, and $S((k_1,k_2),m)=S_1(k_1,m)\oplus S_2(k_2,m)$. Show both are secure if either $\mathcal I_1$ or $\mathcal I_2$ is.
== ask
You have two MACs, and you fear that one of them may get broken some day. Combine them so that the result stays safe as long as **either one** is safe. In (a) you send both tags, and in (b) you send the XOR of the two.
== use
The reduction attacks the secure MAC. It creates the key of the *other* MAC itself, so it can compute that part.
== idea
**(a)** Two locks on one door. A thief has to open both, so if even one is good he stays outside.

As a proof, say MAC 1 is the good one. Suppose a forger can make both tags for a new message. I pick the key for MAC 2 on my own. Whenever the forger asks for tags on a message, I get tag 1 from the real machine and compute tag 2 myself. In the end he gives me two valid tags for a new message. I throw away the second one. The first is a forgery against MAC 1, which is impossible.

**(b)** Now he gives me the XOR of both tags. But I know the key of MAC 2, so I can compute tag 2 and XOR it off. What remains is tag 1 for a new message, and again this is a forgery against MAC 1.

"Deterministic" means that each message has only one tag. We need this in (b), because then there is only one correct tag 2 to XOR off.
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

::: q PS2.19 | Protecting a whole database | reduce | hard
Records $m_1,\dots,m_n$ are stored with tags $t_i=S(k,m_i)$. An attacker could still remove or duplicate records. So the owner also computes $t=S(k',(t_1,\dots,t_n))$ with a second key and keeps $(k,k',t)$ on their own machine. (a) Show that updating a single record $m_j$ is efficient. (b) Does this ensure integrity of the database? Let the MAC come from a secure PRF $F$ with $|\mathcal T|$ super-polynomial. Show that $F_n((k,k'),(m_1,\dots,m_n))=F(k',(F(k,m_1),\dots,F(k,m_n)))$ is a secure PRF on $\M^n$.
== ask
Records are stored, each one with its own tag. Somebody could still delete a record together with its tag, or copy one. So the owner computes one more tag on the list of all the tags, and keeps it at home. (a) Show that changing one record is quick. (b) Show that the whole thing protects the database, by proving that it behaves like a PRF.
== use
Replace the inner and the outer PRF by random functions. The only danger is two different databases with the same list of inner tags.
== idea
Think of a warden who signs each student's leave form, and then signs one sheet that lists all the forms. If a form goes missing, it no longer matches the sheet.

**(a)** To change record 5, compute a new tag for record 5, replace it in the list and make a fresh tag on the list. The other records need not be opened. With ten lakh records, this is a huge saving.

**(b)** "PRF" means that the final tag looks random for every new database. Go in two steps, and replace each PRF by a truly random book.

1. The outer lookup reads the entry "list of inner tags". If two different databases give two different lists, they read different entries, and all the answers are fresh random values.
2. So trouble comes only when two different databases have the **same list** of inner tags. They differ in some record, and those two different records would need the same random tag. That has a chance of $\frac1{\vert\mathcal T\vert}$, where $\vert\mathcal T\vert$ is the number of possible tags.

With $Q$ questions there are about $\frac{Q^2}2$ pairs, so the total chance is about $\frac{Q^2}{2\vert\mathcal T\vert}$. That is tiny.

A value that looks random cannot be guessed. So nobody can make the right final tag for a changed database.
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

## 2.6 Chosen ciphertexts and authenticated encryption {#cca 130}

### In simple words

Till now Eve could only ask for **encryptions**. But think of a real server. Anyone on the internet can send it ciphertexts, which it decrypts and answers. From the answer, even if it is only an error message, one can learn something about what was inside. So Eve can send ciphertexts that she has made herself and learn from the reactions.

The **CCA game** gives her this power. CCA stands for chosen-ciphertext attack. She gets a challenge ciphertext, and she may ask for the decryption of *anything except that very ciphertext*.

**The standard attack.** She changes the challenge slightly, for example by flipping one bit. Now it is a different ciphertext, so she may ask for its decryption. If the answer is the secret message with a known change, she undoes the change and has won. A scheme where this works is called **malleable**, like soft metal that can be bent.

**The defence** is to put a MAC on the ciphertext. Any changed ciphertext then has a wrong tag, and the server rejects it. So the decryption service becomes useless for Eve. A scheme in which messages are hidden *and* altered ones are rejected is called **authenticated encryption**. The padlock in your browser stands for this.

The order of the two steps is important, and the table below shows the three possible orders. $\bot$ is the sign for "rejected".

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

A scheme is **malleable** if you can change a ciphertext so that the plaintext changes in a known way. Every malleable scheme fails CCA. Change $c^*$ a little and ask for the decryption. Then undo the change.

A scheme is **unforgeable** if no PPT adversary with an encryption oracle can output a ciphertext that decrypts to a valid message it did not ask for. **Authenticated encryption** means CCA-secure and unforgeable.

| Order | What is sent | Verdict |
|---|---|---|
| Encrypt and authenticate | $\Enc_{k_1}(m),\ \Mac_{k_2}(m)$ | Unsafe. The tag may leak $m$. |
| Authenticate then encrypt | $\Enc_{k_1}(m\cat\Mac_{k_2}(m))$ | CPA-secure and unforgeable, but not always CCA-secure |
| Encrypt then authenticate | $c=\Enc_{k_1}(m),\ \Mac_{k_2}(c)$ | Authenticated encryption, given a MAC where not even a new tag on an old message can be found |

::: q PS2.21 | CBC, OFB and CTR fail under CCA | attack | easy
Show that the CBC, OFB and CTR modes of operation do not give CCA-secure encryption schemes.
== ask
Show that all three modes from [[1.8]] fall to one decryption request each in the CCA game.
== use
Flip one bit of the ciphertext. Where does the flip appear in the plaintext? The formulas are in the table in [[1.8]].
== idea
**OFB and CTR** only XOR a pad onto the message. If you flip a bit in the ciphertext, the same bit flips in the message, and nothing else changes.

1. Choose the messages $m_0=000\dots0$ and $m_1=111\dots1$, and get the challenge.
2. Flip its first bit. It is now a different ciphertext.
3. Ask for its decryption. You get 100...0 or 011...1.
4. Flip the first bit back. You see all zeros or all ones, so you know which message it was.

**CBC** does not allow this on the ciphertext block, since decrypting a changed block gives garbage. But remember that decryption ends with an XOR with the IV, and the IV is sent openly. So flip a bit **in the IV**. The first bit of the message flips, and the rest works as before.

All these modes are fine against CPA. They need a MAC on top for CCA.
== write
- Let $\Delta=10^{n-1}$, so XOR with $\Delta$ flips the first bit. Use one-block messages $m_0=0^n$ and $m_1=1^n$. The challenge is $c^*=\langle IV,c\rangle$.
- **OFB and CTR.** Here $c=m_b\oplus z$, where $z$ depends only on $k$ and $IV$.
- Ask for the decryption of $\langle IV,\ c\oplus\Delta\rangle$. It differs from $c^*$, so this is allowed.
- The answer is $c\oplus\Delta\oplus z=m_b\oplus\Delta$. XOR it with $\Delta$ to get $m_b$.
- **CBC.** Here $c=F_k(IV\oplus m_b)$, and decryption computes $F_k^{-1}(c)\oplus IV$.
- Ask for the decryption of $\langle IV\oplus\Delta,\ c\rangle$. The answer is $F_k^{-1}(c)\oplus IV\oplus\Delta=m_b\oplus\Delta$. XOR it with $\Delta$ to get $m_b$.
- In all three cases the adversary learns $m_b$ and wins with probability 1.
:::

::: q PS2.17 | Encrypting a random pad, again | reduce | medium
$(\Gen,\Enc,\Dec)$ is CPA-secure. $\Enc_1(k,m)$ samples a uniform $r\in\bits^n$ and outputs $c_0=\Enc(k,r)$, $c_1=r\oplus m$. (a) Specify $\Dec_1$. (b) Prove that the new scheme is CPA-secure.
== ask
This is the same question as [[PS1.23]]. It was set twice in 2026, so learn it well.
== use
In the challenge, let $c_0$ encrypt either the true pad $r$ or an unrelated $r'$.
== idea
The question is the same as [[PS1.23]], and the full story is there. Here is the short version to remember.

1. The message is hidden by a pad $r$. The pad is sent inside the old encryption.
2. Imagine that the old encryption carried some **other** random string. Then the pad appears nowhere else, so the message is perfectly hidden, and Eve wins with chance $\frac12$.
3. She cannot notice this replacement, because noticing it would mean breaking the old scheme.
4. So in the real case also she wins with a chance of about $\frac12$.
== write
- $\Dec_1(k,(c_0,c_1))=\Dec(k,c_0)\oplus c_1$. Correct, since $r\oplus(r\oplus m)=m$.
- Suppose $\adv$ wins with probability $p$. $\red$ answers a query $m$ by picking $r$, asking its own oracle for $\Enc(k,r)$ and returning it with $r\oplus m$.
- For the challenge $m_0,m_1$, $\red$ picks uniform $r,r'$, sends them as its own challenge and gets $c_0^*$. It flips $b$ and gives $\adv$ the pair $(c_0^*,r\oplus m_b)$. If $\adv$ guesses $b$, $\red$ answers "$r$", otherwise "$r'$".
- If $c_0^*$ encrypts $r$, this is the real game and $\adv$ wins with probability $p$. If it encrypts $r'$, $r\oplus m_b$ is a one-time pad and $\adv$ wins with probability $\frac12$.
- So $\Pr[\red\text{ wins}]=\frac p2+\frac14\le\frac12+\negl(n)$, which gives $p\le\frac12+2\,\negl(n)$.
== note
The full version, with a reason for each line, is at [[PS1.23]].
:::

::: q PS2.18 | Encrypting with a strong permutation | reduce | hard
$F$ is a strong pseudorandom permutation on $n$ bits. For $m\in\bits^{n/2}$, $\Enc$ picks a uniform $r\in\bits^{n/2}$ and outputs $c=F_k(r\cat m)$. Show how to decrypt, and prove that the scheme is CCA-secure for messages of length $n/2$.
== ask
Put a random string $r$ in front of the message. Pass the whole thing once through a block cipher such as AES. Say how to decrypt, and prove that it is secure even in the CCA game.
== use
**Strong** means it still looks like a random permutation when the adversary can also query the inverse. So replace it by a truly random permutation. Then changing any bit of $c$ gives a completely unrelated plaintext.
== idea
To decrypt, run the block cipher backwards, which gives you $r$ followed by the message, and throw $r$ away.

To see why decryption requests do not help Eve, think of a strong block cipher as one gigantic shuffled list that pairs every input with a random output. If she changes even a single bit of the ciphertext, she lands at a completely different place in the list. What she finds there is a random string that has nothing to do with the secret message. In [[PS2.21]] she could bend a ciphertext and see the message bend along with it. Here that is not possible.

She can hope for only one thing, that some other request touches the same entry of the list as the challenge did. For this the same random $r$ would have to come up again. There are $2^{n/2}$ possible values of $r$, so with $q$ requests the chance is at most about $\frac{2q}{2^{n/2}}$. This is tiny.

As long as that does not happen, nobody else has touched the entry of the challenge. Both messages fit it equally well. The "swap" in the proof is a precise way of saying this. For every list that fits $m_0$ there is another one, equally likely, that fits $m_1$ and looks the same to Eve.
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

::: q PS2.20 | Unforgeable but not CCA-secure | counter | medium
Show a CPA-secure private-key encryption scheme that is unforgeable but is not CCA-secure.
== ask
**Unforgeable** means that Eve cannot produce a valid ciphertext of a new message. Show that this alone does not give CCA security. Construct a scheme that is unforgeable and CPA-secure, but loses the CCA game.
== use
Add a useless bit to the ciphertext that decryption ignores.
== idea
Take a good scheme and add a useless bit at the end of every ciphertext. The sender always writes 0 there. The receiver ignores it.

- **Is it still unforgeable?** Yes. The useless bit does not help anybody to make a ciphertext for a new message.
- **Is it still CPA-secure?** Yes. Everyone knows that the bit is 0, so it gives no information.
- **Is it CCA-secure?** No. Eve takes the challenge, changes the last bit from 0 to 1, and asks for the decryption. Officially it is a different ciphertext, so the request is allowed. The receiver ignores the bit and returns the secret message.

So unforgeable says "no new *messages*". CCA security also needs "no second ciphertext for the same message".
== write
- Let $(\Gen,\Enc,\Dec)$ be CPA-secure and unforgeable, for example encrypt-then-authenticate.
- Define $\Enc'_k(m)=\Enc_k(m)\cat 0$. $\Dec'_k(c\cat\beta)=\Dec_k(c)$ for either value of the bit $\beta$.
- **CPA-secure.** Adding a constant 0 gives no information. A reduction appends the 0 itself.
- **Unforgeable.** If $c\cat\beta$ decrypts to a valid message that was never queried, then $c$ is a forgery for the original scheme.
- **Not CCA-secure.** The challenge is $c^*=c\cat 0$. Ask for the decryption of $c\cat 1$.
- This is a different string, so it is allowed. The answer is $m_b$, and the adversary wins with probability 1.
:::

::: q PS2.16 | Authenticate, then encrypt | reduce | hard
Prove that authenticate-then-encrypt, with any CPA-secure encryption scheme and any secure MAC, gives a CPA-secure encryption scheme that is unforgeable.
== ask
First compute the tag on the message. Then encrypt the message and the tag together. Prove two things about this. It hides the message (CPA), and nobody can make a ciphertext that contains a new message (unforgeable).
== use
In each reduction, $\red$ picks the *other* key itself.
== idea
There are two parts inside, an encryption and a MAC, with separate keys. Each claim rests on one of them.

**Hiding.** Everything, tag included, goes through a CPA-secure encryption. So nothing is visible. For the proof, I pick the MAC key myself and add the tags myself. If somebody could see through the combination, he would be seeing through the encryption, which is impossible.

**Unforgeable.** Suppose someone makes a valid ciphertext with a new message inside. Now I pick the encryption key myself, so I can open it. Inside I find a new message along with a correct tag. That is a MAC forgery, which is impossible.

In each half, "I pick the other key myself" is the sentence to remember. With it, both halves are nearly the same proof.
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

::: q PS2.29 | Five ways to combine encryption and a MAC | counter | medium
$(\Enc,\Dec)$ is computationally indistinguishable and $\mathsf{MAC}$ is unforgeable under CMA. Keys $K_1,K_2$ are independent. Decide for each whether it is secure, meaning both indistinguishable and unforgeable. (a) $M,\ \mathsf{MAC}_{K_2}(\Enc_{K_1}(M))$ (b) $\Enc_{K_1}(M,\mathsf{MAC}_{K_2}(M))$ (c) $\Enc_{K_1}(M),\ \mathsf{MAC}_{K_2}(M)$ (d) $\Enc_{K_1}(M),\ \mathsf{MAC}_{K_2}(\Enc_{K_1}(M))$ (e) $\Enc_{K_1}(M,A)$, where $A$ is Alice's identity and Bob checks that the second half of the plaintext is $A$.
== ask
Alice and Bob can combine encryption and a MAC in five ways. For each, ask two things. Can Eve learn something about the message? Can she make Bob accept a message that Alice did not send? It is secure only if both answers are no. "Unforgeable under CMA" means that the MAC is good in the game from [[2.4]].
== use
Write "private?" and "unforgeable?" for each one. Remember that the definition of a MAC has nothing in it about hiding the message.
== idea
Keep one fact in mind. **A MAC need not hide its message.** The definition only requires that nobody can forge a tag.

- **(a)** The message itself is sent openly. Eve simply reads it. Not secure.
- **(b)** The message and the tag are both inside the encryption. Nothing is visible, and a new message would need a new tag. Secure.
- **(c)** The encrypted message, and next to it the tag **of the message**, openly. The tag may reveal the message. At the least, the same message gives the same tag, so Eve sees when a message is repeated. Not secure.
- **(d)** The encrypted message, and the tag **of the ciphertext**. The tag is made from something that Eve can see anyway, so it reveals nothing. Any change to the ciphertext spoils the tag. Secure, and the best choice.
- **(e)** There is no MAC at all, only Alice's name inside the encryption. If the encryption is counter mode, Eve can flip bits of the message and leave the name untouched. Bob sees "Alice" and accepts. Not secure.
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
If "secure" had meant CCA security, (b) would fail for some choices of $\Enc$. Then (d) is the one that works in general.
:::

## 2.7 Send now, open later {#timed 25}

### In simple words

This section has only one question, and you have to design something in it. You will need two kinds of encryption. In **private-key** (symmetric) encryption, both people share the same key and everything is fast. In **public-key** encryption, Bob gives out open padlocks to the whole world. Anybody can lock a message for him, but only he has the key. [[3.1]] explains how such a padlock is made.

::: q PS2.4 | A message that opens at a set time | explain | medium
There is one public channel between Alice and Bob. No active adversary is present, though passive ones may be. Alice wants to send a message at time $t$ so that Bob can read it only after time $t+t_1$, where $t_1$ may be arbitrarily large. The channel has no delay. Design a simple protocol using private-key and public-key cryptography.
== ask
Alice wants to send something now that Bob can open only later, say after a week. Everyone can listen to the channel, but nobody tampers with it. Design the messages that she should send.
== use
Separate the locked box from its key. Send the box now and the key later. The key has to travel safely over the same public channel.
== idea
Think of an exam paper in a sealed box. The box reaches the centre a week early, and the key is sent on the morning of the exam.

1. **Today.** Alice locks the message with a random key and sends the locked message. Bob has it, but he cannot open it.
2. **After a week.** Alice sends the key.

There is one difficulty. If she sends the key openly, every listener can also open the box. So she sends the key inside Bob's public padlock. Only Bob can open that.

Why not use the public padlock for the whole message? It is slow for long messages. So the long message uses the fast kind of encryption, and only the short key uses the slow kind.

Bob cannot open it early, because before the week is over he has received nothing about the key. Eve can never open it, because she cannot open Bob's padlock.
== write
- **Setup.** Bob generates a public-key pair $(pk,sk)$ and sends $pk$ to Alice. There is no active adversary, so $pk$ arrives unchanged and no certificates are needed.
- **At time $t$.** Alice picks a fresh uniform symmetric key $k$ and sends $c_1=\Enc^{\text{sym}}_k(m)$.
- **At time $t+t_1$.** Alice sends $c_2=\Enc^{\text{pub}}_{pk}(k)$. There is no delay, so Bob gets it at once. He computes $k=\Dec_{sk}(c_2)$ and then $m=\Dec_k(c_1)$.
- **Bob cannot read early.** Before $t+t_1$ he has only $c_1$. The key $k$ is uniform and he has received nothing that depends on it otherwise. Reading $m$ would break the CPA security of the symmetric scheme.
- **Eavesdroppers never read it.** They see $pk,c_1,c_2$. By the security of the public-key scheme $c_2$ hides $k$, and then $c_1$ hides $m$.
- **Why use both kinds.** The long message is encrypted once with the fast symmetric scheme. Only the short key needs public-key encryption. The waiting time $t_1$ can be as long as Alice likes, because she simply keeps $k$ until then.
== note
Alice has to be online at time $t+t_1$. If she cannot be, she can give $k$ to a trusted party or use a time-lock puzzle. In such a puzzle, finding $k$ needs a known number of steps that cannot be done in parallel.
:::

::: remember For this page
- Collision proofs walk backwards until the inputs differ.
- In MAC attacks you reorder pieces of old tags or make them cancel.
- For any "either one is secure" claim, the reduction creates the other key itself.
- Malleable means not CCA-secure. Encrypt first, then authenticate the ciphertext.
:::
