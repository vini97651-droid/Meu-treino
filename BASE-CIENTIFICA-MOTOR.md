# ApexFit — base científica do motor de treino ("mente de treinador")

Documento de referência do motor v14.48. Registra **só fontes realmente
consultadas** na construção (busca em 29/12/2026), o que foi adotado, o
que ficou de fora e onde a regra é referência prática nossa — não
prescrição médica, não substitui profissional de educação física,
médico ou fisioterapeuta.

## Diagnóstico do motor antigo (v14.47 e anteriores)

Não havia "mente": havia catálogo somado.

- `buildBaseModels(level, daysPerWeek)` (index.html): intermediário e
  avançado recebiam a **mesma ficha fixa de 5 dias**; `daysPerWeek` só
  era usado no iniciante. Sem teto de exercícios/séries por sessão
  para intermediário/avançado, sem volume semanal por grupamento.
- `getCheckinTarget()` + `applyCheckinToDay()` + `CHECKIN_EXTRAS`:
  check-in "Forte" = **10 exercícios de musculação**, completando a
  ficha com extras fixos do dia (terça: pulldown corda, face pull,
  rosca concentrada/Scott) sem olhar redundância de padrão.
- `visibleDayItemsFor()`: cortava a musculação no alvo do check-in e
  **somava o bloco TAF por cima** (até 3 itens), sem descontar volume.
- `syncTafBlockIntoWorkouts()`: bloco TAF sempre no fim da lista —
  shuttle run (explosivo) depois de ~31 séries de musculação.
- Técnicas vinham escritas nos modelos e empilhavam: terça TAF tinha
  graviton "4x até a falha" + puxada com drop set + rosca 21 na mesma
  sessão.
- Reprodução executável do perfil do Vinicius (intermediário, TAF,
  terça costas+bíceps, check-in Forte): **12 itens, 38 séries, 3
  puxadas verticais, 3 roscas, 3 técnicas, shuttle na posição 12** —
  exatamente a foto de 29/12 20:06.

O iniciante já tinha proteção real (fatia 2: máx. 5/dia, 2–3 séries,
sem HIIT/drop/falha, TAF reservando vaga dentro do teto) e foi mantido
intacto.

## Fontes consultadas e o que foi adotado

### 1. ACSM Position Stand 2026 — prescrição de treino resistido
Currier BS et al. *American College of Sports Medicine Position Stand.
Resistance Training Prescription for Muscle Function, Hypertrophy, and
Physical Performance in Healthy Adults: An Overview of Reviews.* Med
Sci Sports Exerc. 2026;58(4):851-872. DOI 10.1249/MSS.0000000000003897
(PMID 41843416). Síntese de 137 revisões sistemáticas, >30 mil
participantes; atualiza o position stand de 2009.

Adotado:
- Treino progressivo com esforço alto ≥2x/semana, todos os grandes
  grupamentos — base da frequência e da progressão.
- Força: 2–3 séries por exercício, exercício prioritário no início da
  sessão, amplitude completa.
- Hipertrofia: volume semanal é a alavanca (≥10 séries/semana por
  grupamento com dose-resposta) — teto semanal existe porque retorno
  diminui e fadiga acumula.
- Potência/velocidade: volume baixo-moderado e execução rápida —
  explosivo com perna descansada, no início, poucas séries.
- Treinar até a falha, estrutura de série (drop/bi-set), equipamento
  e periodização **não** mostraram impacto consistente — técnica
  avançada vira tempero limitado (máx. 1/sessão), não base da ficha.

### 2. ACSM Position Stand 2009 — modelos de progressão
*Progression Models in Resistance Training for Healthy Adults.* Med Sci
Sports Exerc. 2009. DOI 10.1249/MSS.0b013e3181915670.

Adotado:
- Sequência: grandes grupamentos e multiarticulares antes de
  uniarticulares; maior intensidade antes de menor.
- Progressão de carga de 2–10% quando a pessoa faz 1–2 reps além do
  alvo (o app já tinha progressão dupla; mantida e ligada ao retorno
  após falta).
- Frequência por experiência como referência (iniciante 2–3x,
  intermediário 3–4x, avançado 4–5x) — a frequência escolhida pela
  pessoa manda; o motor comprime a ficha em vez de apagar grupamento.

### 3. Volume semanal por grupamento
- Baz-Valle E et al. *A Systematic Review of the Effects of Different
  Resistance Training Volumes on Muscle Hypertrophy.* J Hum Kinetics.
  2022;81:199-210. DOI 10.2478/hukin-2022-0017 (PMID 35291645):
  12–20 séries semanais por grupamento como faixa padrão ótima em
  homens jovens treinados; acima de 20 sem vantagem clara para
  quadríceps/bíceps.
- Schoenfeld BJ, Ogborn D, Krieger JW. *Dose-response relationship
  between weekly resistance training volume and increases in muscle
  hypertrophy.* J Sports Sci. 2017;35(11):1073-1082: dose-resposta com
  retornos decrescentes.

Adotado: teto semanal **ponderado** (série direta = 1, indireta = 0,5 —
puxar conta meia série de bíceps, empurrar meia de tríceps/ombro):
iniciante 14, intermediário 24, avançado 28. Os números são referência
prática nossa a partir da faixa 12–20 diretas + indiretas contadas pela
metade; não são constante fisiológica.

### 4. Proximidade da falha (RIR)
- Refalo MC et al. *Influence of Resistance Training
  Proximity-to-Failure on Skeletal Muscle Hypertrophy.* Sports Med.
  2023 (PMID 36334240): falha não superior a parar 1–2 reps antes,
  com volume equiparado.
- Robinson ZP et al. *Exploring the Dose-Response Relationship Between
  Estimated Resistance Training Proximity to Failure, Strength Gain,
  and Muscle Hypertrophy.* Sports Med. 2024 (PMID 38970765):
  hipertrofia sobe conforme a série termina mais perto da falha
  (análise exploratória, RIR estimado).

Adotado: séries normais terminam com RIR 1–2 declarado na nota quando
a técnica é removida; "até a falha" conta como técnica avançada
(limitada a 1/sessão, zero no iniciante).

### 5. Ordem dos exercícios
Nunes JP et al. *What influence does resistance exercise order have on
muscular strength gains and muscle hypertrophy?* Eur J Sport Sci.
2021;21(2):149-157. DOI 10.1080/17461391.2020.1733672 (PMID 32077380):
ganho de força é maior no exercício feito no início; hipertrofia sem
efeito claro de ordem.

Adotado: explosivo/velocidade e composto principal primeiro, isolador
depois, core e cardio contínuo por último.

### 6. Descanso entre séries
Singer A et al. *Give it a rest: a systematic review with Bayesian
meta-analysis on the effect of inter-set rest interval duration on
muscle hypertrophy.* Front Sports Act Living. 2024 (PMID 39205815):
pequeno benefício de descansos >60s, sem diferença apreciável acima de
~90s para hipertrofia.

Adotado (referência prática, nota do personal sempre manda):
explosivo 150s, composto 120s, isolador/core 75s, iniciante 75s.

### 7. Treino concorrente (musculação + corrida/TAF)
Wilson JM et al. *Concurrent Training: A Meta-Analysis Examining
Interference of Aerobic and Resistance Exercises.* J Strength Cond
Res. 2012;26(8):2293-2307. DOI 10.1519/JSC.0b013e31823a3e2d
(PMID 22002517): interferência cresce com frequência/duração do
aeróbio; potência é a qualidade mais sensível.

Adotado: TAF **substitui** volume de musculação dentro do mesmo teto
de sessão (nunca soma por cima); no máximo 1 item de corrida contínua
por sessão; explosivo protegido no início; perto da prova o teto cai
(polimento ≤7 dias: −35% de séries; pico 8–28 dias: −10%).

### 8. Triagem de saúde
Riebe D et al. *Updating ACSM's Recommendations for Exercise
Preparticipation Health Screening.* Med Sci Sports Exerc.
2015;47(8):2473-2479. DOI 10.1249/MSS.0000000000000664: triagem por
atividade atual, doença conhecida (cardiovascular/metabólica/renal),
sinais/sintomas e intensidade desejada; sintomas pedem liberação
antes de treinar.

Adotado: texto visível no onboarding (app não substitui profissional,
não diagnostica; dor no peito/falta de ar/tontura = parar e procurar
atendimento; dor articular persistente = profissional), somado à
triagem de condições que já existia e ao feedback de dor que reduz o
volume do dia seguinte (−20% aplicado no teto).

### 9. Deload / semana leve — evidência fraca, declarado
A literatura direta de deload em musculação é escassa (poucos ensaios
pequenos; prática de treinadores e literatura de taper esportivo
sugerem reduzir volume mantendo alguma intensidade). O motor **não**
promete deload como ciência fechada: usa redução de volume por
feedback (dor/treino pesado −20% por até 3 dias), polimento pré-prova
e sugestão de semana leve na estagnação que já existia.

## Regras do motor v14.48 (tabela)

| Regra | Iniciante | Intermediário | Avançado |
|---|---|---|---|
| Exercícios/sessão (total, TAF incluso) | 5 | 7 | 8 |
| Séries efetivas/sessão | 14 | 22 | 26 |
| Check-in Leve/Normal/Forte (total) | 4/5/5 | 5/6/7 | 6/7/8 |
| Máx. por padrão de movimento/sessão | 2 | 2 | 2 |
| Corrida contínua/sessão | 1 | 1 | 1 |
| Técnica avançada/sessão | 0 | 1 | 1 |
| Volume semanal ponderado/grupamento | 14 | 24 | 28 |
| Descanso explosivo/composto/isolador | 75s | 150/120/75s | 150/120/75s |

- Série efetiva: conjugado/bi-set conta as séries de cada movimento
  (3x de bi-set = 6 séries efetivas).
- Padrões: puxada vertical, remada, rosca, tríceps, empurrar
  horizontal/vertical, ombro lateral/posterior, trapézio,
  agachamento, hinge, panturrilha, quadril, antebraço, core, cardio,
  explosivo. Bi-set do mesmo padrão consome 2 vagas do padrão.
- Ordem de execução: explosivo → TAF de força → composto → isolador →
  core → cardio contínuo.
- Frequência: 4–5x usa a divisão com dias de descanso reais; 2–3x
  comprime em sessões de corpo todo dentro dos tetos (não apaga
  grupamento). Prova TAF de dia de descanso muda para dia de treino.
- Progressão: dupla já existente (teto da faixa em todas as séries →
  sobe carga; abaixo do piso 2x → desce ~10%; estagnação → semana
  leve/troca) + retorno após falta (10–20 dias: 90% da carga; ≥21
  dias: 80%).
- Ficha do personal (prescrito) e exercício já feito nunca são
  cortados nem reescritos; contam no teto dos exercícios comuns.
- Seleção da sessão é não-destrutiva: excesso sai da sessão de hoje,
  não é apagado da ficha nem perde carga/histórico. Excesso de técnica
  em ficha já salva vira série normal com RIR, original guardado em
  `_motorOriginal`.

## O que ficou de fora (declarado)

- Prescrição por %1RM: o app não mede 1RM; usa faixa de reps + RPE/RIR.
- Periodização ondulatória/blocos longos: ACSM 2026 não achou impacto
  consistente; o motor usa fases só em relação à data da prova TAF.
- Nutrição, sono e suplementação: fora do motor de treino.
- Diagnóstico, reabilitação e liberação médica: fora do app; triagem
  só orienta procurar profissional.
- Vídeos dos exercícios: frente paralela, intocada por esta entrega.

## Correções da reauditoria do Fiscal (v14.48, antes de publicar)

- Técnica removida: a nota real "Drop set na última série" (com acento)
  agora sai de verdade; strip idempotente (render repetido não empilha
  RIR e repara nota já empilhada).
- Cobertura TAF: nenhuma prova do edital some em 2–4x. Cada prova entra
  1x/semana na frequência escolhida (2ª sessão da mesma prova só em 5x),
  declarado na ficha ("nenhuma prova some"); com >2 provas no dia a dose
  de cada prova é aparada para no máximo 3 séries, com nota na tela.
  Quem limita a sessão é a seleção do motor, com prioridade do TAF.
- Iniciante: teto semanal de 14 séries ponderadas/grupamento aplicado
  na geração de todos os modelos e, no TAF, contando a prova no volume
  (barra = costas, flexão = peito/ombros), sem quebrar a fatia 2
  (≤5/dia, 2–3 séries, zero técnica/HIIT/bi-set).
- Orçamento de técnica conta também prescrito do personal e exercício
  já feito: prescrito com drop + comum com rosca 21 seriam 2 técnicas,
  então o comum não entra. O prescrito nunca é reescrito.
- Definição declarada: bi-set/conjugado não conta no orçamento de
  técnica avançada (drop/rest-pause/rosca 21/até a falha); conta as
  séries e os padrões dos dois movimentos. No iniciante, bi-set e HIIT
  não entram na sessão.
- Check-in Leve reduz exercícios e também o teto de séries (×0,8),
  declarado no rótulo.
- Descanso da ficha alinhado ao timer real (explosivo 150s, composto
  120s, isolador/core 75s, cardio 60s; iniciante 75s), sem prometer
  30–60s no texto.
- Dor recente registrada: explosivo/tiro não fica em intensidade cheia
  sem aviso — séries aparadas (máx. 3), teto do dia reduzido e alerta
  na nota do exercício.
