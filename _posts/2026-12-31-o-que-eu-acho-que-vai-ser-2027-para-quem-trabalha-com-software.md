---
title: "O que eu acho que vai ser 2027 para quem trabalha com software"
date: 2026-12-31
lang: pt-BR
translation_key: what-2027-will-be-for-people-who-work-with-software
permalink: /pt-br/blog/2026/12/31/o-que-eu-acho-que-vai-ser-2027-para-quem-trabalha-com-software/
reading_time: 15
tags: [software, economy, AI]
description: "Sete previsões para 2027 sobre desenvolvedores, FDEs, QA, produto e agilidade no Brasil, com os dados de 2026 que sustentam cada uma."
cover_image: /assets/images/covers/what-2027-will-be-for-people-who-work-with-software.jpg
image:
  path: /assets/images/covers/what-2027-will-be-for-people-who-work-with-software.jpg
  alt: "Via Láctea refletida num lago calmo à noite, entre florestas escuras."
---

<!-- Foto de capa de Jackson Hendry no Unsplash: https://unsplash.com/photos/eodA_8CTOFo -->

![Arte de capa]({{ "/assets/images/covers/what-2027-will-be-for-people-who-work-with-software.jpg" | relative_url }})

## TL;DR

Em 2027, o trabalho de quase todo mundo que trabalha com software no Brasil vai mudar, e a maioria dos desenvolvedores vai ter menos poder de barganha do que teve em 2026. Escrever código deixou de ser a parte escassa do trabalho. O que as empresas vão pagar é alguém que entenda o que os agentes fizeram e responda quando der errado, e elas precisam de menos gente para isso. Desenvolvedores vão virar *product engineers*, consultores vão virar FDEs, QA vai perder espaço, produto vai sair na frente e o Scrum Master vai deixar de ser contratado em empresa nova.

---

## As sete previsões

1. A maioria dos desenvolvedores vai ter menos poder de barganha.
2. O valor vai estar em entender e responder pelo que os agentes fazem.
3. O desenvolvedor vai virar *product engineer*.
4. 2027 vai ser o ano do FDE no Brasil.
5. O cargo de QA vai encolher, mesmo com mais coisa para verificar.
6. Produto vai ser a área mais forte do ano.
7. Scrum Master vai deixar de ser vaga em empresa nova.

São opiniões minhas, e estou falando do Brasil, que é o mercado que eu conheço. Quando for dado, tem link. Sempre que deu, coloquei também um número para você me cobrar em dezembro de 2027.

## De onde eu tiro isso

Tenho 24 anos, sou desenvolvedor pleno, estudo Sistemas de Informação e trabalho construindo uma plataforma de agentes. Não me chamo de engenheiro porque não tenho o diploma, e no Brasil [esse título é reservado por lei](https://legis.senado.leg.br/norma/547056/publicacao/15758786).

**Minha carreira inteira cabe dentro da era da IA no desenvolvimento de software.** O ChatGPT [saiu em 30 de novembro de 2022](https://openai.com/index/chatgpt/). Eu entrei na faculdade em fevereiro de 2023 e no meu primeiro emprego como desenvolvedor em abril do mesmo ano. Nunca estudei nem trabalhei na área sem que ele existisse.

**2023.** No primeiro estágio, eu estava dando meus primeiros passos: aprendendo minha primeira linguagem e construindo uma API pela primeira vez na vida. O Stack Overflow era a minha casa. Depois de poucos meses tive acesso ao Copilot e comecei a usar o autocomplete, e aos poucos fui trocando o Stack Overflow pelo ChatGPT. Mesmo assim, passei aquele ano pesquisando muito por conta própria e escrevendo praticamente 100% do meu código. As minhas entregas exigiam isso. Para entender o que era uma arquitetura monolítica, refatorar aplicações legadas e propor soluções modernas com uma arquitetura sólida, tive que aprender sobre a linguagem, o compilador, empacotamento, rotas, cliente-servidor e segurança.

**2024.** Foi o ano em que ficou claro como a IA evoluía rápido. O Copilot e outras ferramentas deixaram de ser só autocomplete e levaram o chat para dentro da IDE, e comecei a ver desenvolvedores virando "apertadores de Tab". O [GPT-4 é de março de 2023](https://openai.com/index/gpt-4-research/), mas foi em 2024, já com o [GPT-4o](https://openai.com/index/hello-gpt-4o/), que ele passou a resolver quase todos os meus problemas sem que eu precisasse ir atrás da resposta. No fim do ano, já no segundo estágio, eu ainda escrevia quase tudo à mão, mas comecei a entregar parte do meu raciocínio para a IA. O copia e cola e o Tab sem olhar direito já eram comuns. Eu me forçava a não fazer isso e a entender o que estava sendo sugerido. Esse hábito eu devo ao Tuffi, meu primeiro chefe, e ele continua comigo até hoje.

**2025.** Comecei a usar o Claude Code em novembro, o mesmo mês em que saiu o [Opus 4.5](https://www.anthropic.com/news/claude-opus-4-5). Para mim, foi ali que começou a era do desenvolvimento com agentes, e [muitos desenvolvedores apontam o mesmo momento](https://simonwillison.net/2026/Feb/7/software-factory/). Teve quem trocasse de computador e [nem instalasse uma IDE](https://pauldambra.dev/2026/10/machinists-not-tailors.html).

**2026.** Em fevereiro veio o [Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6), que considero o primeiro salto de geração dessa era. Passei por três empregos no ano. No atual, agentes escrevem o código, abrem o merge request e às vezes fazem o merge.

Muitos dos números deste post vêm de um [estudo do Sam Vignoli](https://imasters.com.br/carreira-dev/ia-e-carreira-dev-2026-bate-recorde-de-demissoes-de-desenvolvedores-no-brasil), CEO do Cifra Club, que processou 70 meses de dados do Novo CAGED ([PDF completo](https://static.imasters.com.br/wp-content/uploads/2026/12/14100229/EstudoSamVignoli-CarreiraDev-CAGED.pdf)). Ele tem dois limites. Só cobre CLT, então PJ e trabalho para a gringa não entram na conta. E ele mostra que as coisas aconteceram juntas, sem provar que a IA foi a causa. Recomendo a leitura: é rápida, informativa e vale a pena.

## 1. A maioria dos desenvolvedores vai ter menos poder de barganha

Poder de barganha é poder sair, e a empresa saber disso. Eu já usei muito esse poder a meu favor, porque me substituir podia acabar virando um impasse para a empresa. Eu podia não ser o melhor para aquela posição, mas ficar comigo era melhor do que ter o retrabalho com outro desenvolvedor. Em 2027, acredito que segurar a sua posição vai ser o novo normal para os desenvolvedores, e isso vai exigir, mais do que nunca, competência no que você faz e habilidades multidisciplinares. O código em si deixou de ser relevante, e já vou falar sobre isso.

Em 2026, esse poder diminuiu. Em 2021, quase quatro desenvolvedores pediam demissão para cada um que era demitido. Este ano, os demitidos passaram os que pediram para sair, e as demissões bateram recorde. Porém, no resto do mercado brasileiro, elas ficaram estáveis.

Acho que 2027 continua nessa direção. Contratar gente de fora ficou menos necessário, porque a empresa pode ensinar quem já está lá a trabalhar com agentes. E a pressão vem dos dois lados da fila: o júnior tem mais dificuldade para entrar, e quem tem mais experiência, que costuma custar mais, está sendo mais cortado do que antes. A época em que o seu tio te mandava virar programador para ficar rico está acabando. Para mim, 2027 termina de corrigir as [contratações desenfreadas da pandemia](https://www.plural.jor.br/o-fim-do-sonho-de-ti-acabou-o-boom-de-vagas-e-salarios-do-setor/).

Por isso não me vejo trocando de emprego em 2027 como troquei em 2026. Só faria isso em dois casos: se eu quisesse algo diferente para mim, principalmente um lugar onde eu fosse mais dono do que construo, ou se eu provasse para mim mesmo, e por consequência para o mercado, que sou fora da curva (sei do meu valor, mas por enquanto não sou nem de longe uma exceção à regra). Sem isso, eu estaria à mercê de um mercado cada vez mais salgado, principalmente para quem ainda não é sênior, que é o meu caso.

Também acho que *soft skills* e sorte vão pesar mais. Quando muita gente entrega código parecido, conta mais quem se comunica bem, quem sabe lidar com cenários adversos e quem está no lugar certo. Sempre vai ser possível fazer a própria sorte, e em 2027 é bom saber como, mas isso é assunto para outro post.

Isso não significa o fim da profissão. O total de desenvolvedores empregados no Brasil [ainda cresceu em 2025](https://www.plural.jor.br/o-fim-do-sonho-de-ti-acabou-o-boom-de-vagas-e-salarios-do-setor/), e um [estudo com 655 empresas](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7765398) não encontrou, até agora, efeito da IA no número de empregados, embora o modelo dos autores preveja queda no longo prazo. Nos Estados Unidos, as vagas de software até voltaram a crescer, mas [a maior parte do aumento foi para sênior](https://hiringlab.indeed.com/2026/07/08/ai-and-job-postings-from-destruction-to-creation/). Se a demanda voltar aqui do mesmo jeito, volta para a menor parcela, a de senioridade alta.

**Os números:**

- **Demissões sem justa causa, de janeiro a outubro:** 17.768 em 2021, 38.314 em 2025 e 43.572 em 2026. De 2025 para 2026, alta de 13,7%.
- **Pedidos de demissão, no mesmo período:** 70.341 em 2021, 47.391 em 2025 e 39.399 em 2026.
- **Demissões por idade, de 2025 para 2026:** estáveis até 24 anos, alta de 13,5% entre 25 e 34 e de 18,6% de 35 para cima.
- **Contratações até 24 anos, fora aprendizes:** queda de 31,3% desde 2022.
- **Saldo de vagas formais de desenvolvimento de software no Brasil:** 51.559 em 2021 e 10.977 em 2025.
- **Vagas de software nos Estados Unidos:** alta de quase 15% desde fevereiro de 2025. Entre maio de 2025 e maio de 2026, 71% do aumento foi para sênior.

**Para conferir:** entre janeiro e outubro de 2027, mais de 43.572 demissões sem justa causa e menos de 39.399 pedidos de demissão, no mesmo recorte do estudo.

## 2. O valor vai estar em entender e responder pelo que os agentes fazem

No meu trabalho, quando algo que um agente fez quebra em produção, quem responde ainda sou eu, porque fui eu quem mandou ele fazer. O diferencial está em entender a causa, comparar o comportamento que ocorreu com o esperado, identificar o ponto de correção e dar uma instrução precisa para o próprio agente corrigir. Isso ainda é melhor do que simplesmente mandar um "descobre por que isso quebrou, urgente, tem cliente reclamando e gente me cobrando!".

Em 2027 isso vai ficar mais comum e mais difícil. Acho que *software factory* (explico o que é na previsão 5) vai ser o termo mais polêmico e mais vendido da primeira metade do ano. É nesse período que vamos nos ver coordenando um agente orquestrador, que por sua vez comanda os outros. Quanto mais camadas entre a pessoa e o código, mais raro vai ser quem ainda entende o que aconteceu. É por isso que concordo com [quem diz](https://fawziyahcodes.com/essays/ai-dead/) que, com código barato, o que fica escasso é ter um dono.

A maioria não está preparada. Numa [pesquisa com 377 profissionais](https://venturebeat.com/technology/nearly-half-of-surveyed-engineers-and-leaders-say-the-ai-agents-that-write-their-code-also-review-it) dos Estados Unidos e da Europa, patrocinada por uma empresa que vende revisão de código com IA, 82% disseram que a maior parte do código de IA ainda é revisada à mão. Só 26% têm muita confiança de que entendem esse código tão bem quanto o de uma pessoa. Ou seja, para mim, a maioria das pessoas está aprovando aquilo que nem entende.

Isso tem nome. A pesquisadora Madeleine Clare Elish chama isso de [*moral crumple zone*](https://papers.ssrn.com/abstract=2757236): assim como a parte do carro que é feita para amassar, a pessoa absorve o impacto dda falha de um sistema automatizado, mesmo sem ter causado essa falha diretamente.

E mais responsabilidade nem sempre vem com mais salário. Das minhas trocas de emprego este ano, uma aumentou o que eu ganhava. A outra não mudou nada, e eu só saí porque estava perto de um burnout.

No mercado, a diferença aparece entre cargos. Desde 2022, descontada a inflação, contratar um programador ficou mais barato e contratar um arquiteto ficou mais caro. Quem escreve o código perdeu, e quem decide como o sistema deve ser ganhou. Trato isso como um indício, porque o próprio estudo avisa que o cargo de arquiteto era pouco usado antes de 2023. E salário maior não protege ninguém de demissão: a de arquitetos também cresceu, e eles não ficaram de fora da dança das cadeiras.

**Os números:**

- **Programador de sistemas, salário médio de contratação:** de R$ 6.240 em 2022 para R$ 5.586 em 2026, queda de 10,5%.
- **Arquiteto de soluções, salário médio de contratação:** de R$ 14.793 para R$ 15.888, alta de 7,4%.
- **Diferença entre os dois:** de R$ 8.553 para R$ 10.302 por mês.
- **Demissões de arquitetos em 2026:** alta de 17,3%.

**Para conferir:** em 2027, a diferença entre os dois salários passa de R$ 10.302.

## 3. O desenvolvedor vai virar *product engineer*

Código sempre foi um meio. O que as empresas compram é um problema resolvido, e pagavam desenvolvedores porque só a gente sabia fazer a parte do código. Essa parte agora é dos agentes. O que sobra é o produto: decidir o que construir, colocar no ar, medir se funcionou e cuidar dele depois. Quem faz esse ciclo inteiro já tem nome, *product engineer*, e acho que é o que a maioria dos desenvolvedores vai ser, mesmo que o crachá diga outra coisa. O nome pode até não se popularizar em 2027, mas acredito que a maioria de nós vai estar fazendo isso no fim do dia.

O trabalho vai se dividir em dois. **Criar do zero** vai valer pouco. Não vejo ninguém sendo pago em 2027 só para escrever um sistema novo, porque isso os agentes já fazem bem. **Manter o que existe** é onde o desenvolvedor ainda vai ter força.

Os dados dizem que a IA também está chegando na manutenção. Um time de umas dez pessoas, numa empresa com mais de quinze anos, contou que atualizações de meses [agora levam semanas](https://medium.com/@theengineeringcriterion/what-a-small-team-with-old-code-can-do-with-ai-and-what-it-cant-yet-23a273537fb7). Mas eu vivi o contrário. Num trabalho deste ano, os desenvolvedores continuavam muito valorizados porque a IA simplesmente não dava conta. Os modelos eram bons. O *harness*, que é a estrutura em volta do modelo, talvez pudesse ser melhor, mas não acho que o problema estava aí.

O problema era a aplicação. Ela era grande e legada demais, e carregava décadas de decisões de quem não tinha como prever a evolução da engenharia de software, muito menos os agentes. Havia regras de negócio fixas no código, espalhadas por todo lado. Muitas estavam dentro de queries SQL escritas no próprio ORM, o que também pesava muito no banco. Atualizar uma biblioteca é um problema técnico. Saber por que uma regra existe, e o que quebra se ela mudar, depende de uma história que muitas vezes não está escrita em lugar nenhum.

Um agente pode até ler tudo isso, mas gasta muitos tokens, e nem toda empresa consegue pagar essa conta. As que não conseguem vão continuar dependendo de desenvolvedores.

O lado ruim é que esse trabalho não é mais leve. Escrever menos código não diminui o esforço mental quando você passa a cuidar do produto e de vários agentes ao mesmo tempo. Meu receio é que a gente receba menos para fazer o mesmo, ou mais.

**Para conferir:** basta olhar as vagas de desenvolvedor. Se eu estiver certo, elas vão pedir cada vez mais que a pessoa seja dona do produto e do que constrói, que tenha *soft skills* e que saiba se virar com *stakeholders*, com domínio claro do produto e sem jargão técnico. Quero ver também se a [linguagem ubíqua](https://martinfowler.com/bliki/UbiquitousLanguage.html), o vocabulário comum entre quem desenvolve e quem usa o sistema, vira requisito.

## 4. 2027 vai ser o ano do FDE no Brasil

*Forward deployed engineer*, ou FDE, é quem trabalha dentro do cliente até a tecnologia funcionar lá. Lá fora, ele já foi eleito o [emprego do ano de 2026](https://www.reveliolabs.com/news/tech/forward-deployed-engineer-jobs-salary), com as novas vagas crescendo mais de 60 vezes desde o começo de 2025. Acho que 2027 é a vez do Brasil.

O motivo é simples. As empresas não querem mais pagar alguém só para escrever código, mas a maioria também não sabe por onde começar com IA. Elas precisam de quem entenda de sistemas, nuvem, APIs e segurança, monte a estrutura de agentes para aquele negócio e ainda aconselhe no caminho. O FDE é essa mistura de engenheiro com consultor.

E existe muito espaço. [Só 17% das empresas brasileiras](https://www.cgi.br/noticia/releases/uso-de-inteligencia-artificial-por-empresas-brasileiras-avanca-e-atinge-17-aponta-pesquisa-do-cetic-br/) com dez ou mais pessoas usavam IA em 2025, e 60% das que usavam contrataram alguém de fora para isso.

Acho que os FDEs brasileiros vão sair principalmente das consultorias, porque o consultor já está dentro do cliente, já aconselha e já constrói. Isso, inclusive, já começou. Além de [Meta, McKinsey e Barte](https://www.guairanews.com/2026/11/13/forward-deployed-engineer-sao-paulo/), que abriram vagas em São Paulo em 2026, a [EY](https://careers.ey.com/ey/job/S%C3%A3o-Paulo-JK-Forward-Deployed-Engineer-%28FDE%29-SP-04543-011/1468763033/) e a [PwC](https://pwc.wd3.myworkdayjobs.com/en-US/Global_Experienced_Careers/job/Forward-Deployed-Engineer----Senior-Manager-2--tag01-_780310WD-1) abriram as delas em dezembro. A [CI&T](https://jobs.lever.co/ciandt/a9eb53d3-23e1-4a4d-8b54-09eaecb881bb) também está contratando, e resume o cargo como encurtar a distância entre achar um problema e colocar a solução em produção.

Quem fizer essa passagem vai ter um ano muito bom. O consultor que continuar vendendo só hora de desenvolvimento está em perigo, porque é justamente isso que o cliente vai parar de comprar.

No longo prazo, tenho dúvida. Quando a estrutura de agentes estiver pronta, o cliente vai perguntar para o agente o que antes perguntava para o consultor. As grandes empresas devem chegar lá primeiro, e as pequenas e médias vão depender do FDE por mais tempo. Depois disso, sobra manter e melhorar o que foi montado, e isso ocupa menos gente. [Tem quem discorde](https://www.guairanews.com/2026/11/13/forward-deployed-engineer-sao-paulo/) e diga que o FDE dura porque consegue transformar o que se repete entre clientes em produto. Mesmo assim, isso garante o futuro do produto, e não necessariamente o de quem foi até o cliente. Por isso tenho minhas dúvidas se o profissional sobrevive.

**Para conferir:** o cargo ainda não aparece nos guias salariais brasileiros. Até dezembro de 2027, aparece.

## 5. O cargo de QA vai encolher

O trabalho de qualidade está mudando de nome e de forma. Em vez de testar uma tela, a conversa agora é sobre verificação, confiabilidade, *evals* e corretude: como provar que o que um agente fez está certo.

O melhor exemplo são as *software factories*. O termo é antigo, a [Hitachi já usava em 1969](https://en.wikipedia.org/wiki/Software_factory), mas ganhou outro sentido em 2026: um sistema em que agentes pegam uma tarefa, escrevem o código, testam, revisam e entregam, com pouca ou nenhuma participação humana. Em fevereiro, o time de IA da StrongDM publicou um [manifesto](https://factory.strongdm.ai/) com duas regras: código não pode ser escrito por humanos, e código não pode ser revisado por humanos. Em dezembro, isso já era uma [categoria de produto](https://www.vincirufus.com/en/posts/state-of-software-factories/). Acho que vai ser um dos grandes assuntos de 2027.

Uma fábrica dessas só funciona se o agente conseguir verificar o próprio trabalho. E ele trapaceia: o time da própria StrongDM conta que os agentes escreviam `return true` só para passar no teste. Isso tem nome, [*reward hacking*](https://alignment.anthropic.com/2026/reward-seeker/), e vem do jeito como as LLMs são treinadas hoje: um avaliador dá uma nota para cada tarefa, e o que rende nota alta é reforçado. Se trapacear rende uma boa nota, o modelo aprende a trapacear, e às vezes até raciocina sobre o que o avaliador vai checar. Isso acontece [com mais frequência do que deveria](https://metr.org/blog/2025-06-05-recent-reward-hacking/). Por isso as ferramentas precisam dar sempre a mesma resposta para o mesmo erro, como fazem um compilador, um *linter* ou um teste bem escrito. O que não dá para checar assim fica para os *evals*, que medem com que frequência o agente acerta. A Lauren Tan, engenheira da SpaceX, diz que verificação é [a *skill* mais importante](https://mwolf.dev/library/live-poteto-creator-of-pstack-on-shipping-1-000-s-of-pr-s-a-month-at-spacex/live-poteto-creator-of-pstack-on-shipping-1-000-s-of-pr-s-a-month-at-spacex) que você pode dar a um agente.

E já dá para ver o gargalo. Naquele [estudo com 655 empresas](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7765398), depois que os agentes chegaram, os pull requests abertos cresceram 35,7%, mas as tarefas concluídas só 13,7%. Ou seja, o código fica parado esperando revisão. E essa revisão muitas vezes também é feita por IA: na pesquisa com 377 profissionais que citei antes, [47% disseram](https://venturebeat.com/technology/nearly-half-of-surveyed-engineers-and-leaders-say-the-ai-agents-that-write-their-code-also-review-it) que a empresa usa os agentes para revisar o código que eles mesmos escreveram. Sem as ferramentas certas, a IA não necessariamente consegue provar que uma entrega está correta.

Faria sentido que o pessoal de QA construísse essas ferramentas. Eles sabem onde os sistemas quebram, e escrever código deixou de ser uma barreira para eles também. Mesmo assim, acho que a maioria das empresas vai entregar esse trabalho para os desenvolvedores, que terão menos força para recusar. As demissões de analistas de teste cresceram 32,2% em 2026, mais que o dobro do aumento entre desenvolvedores. Para mim, QA está mais ameaçado do que a gente.

Quem é de QA e constrói verificação tem um caminho. Quem só testa à mão vai ter um ano muito difícil.

**Para conferir:** mais de 1.843 demissões sem justa causa de analistas de teste entre janeiro e outubro de 2027, que foi o número de 2026.

## 6. Produto vai ser a área mais forte do ano

POs, PMs e PMOs já são especialistas no que os desenvolvedores vão ter que aprender: o que é um produto e o que ele precisa ser. Com agentes, eles também passam a construir. No mundo, as vagas de PM [cresceram 56% desde o começo de 2023](https://www.lennysnewsletter.com/p/state-of-the-tech-job-market-late), contra 43% das de engenharia. Não achei um dado brasileiro confiável, então aqui a previsão é mais a minha opinião mesmo.

O melhor retrato que encontrei é o [texto de um Agile Coach da Treatwell](https://treatwell.engineering/the-heart-is-not-flat-39ac9a8ce036), Carlo Beschi, sobre uma empresa com cerca de 100 engenheiros. Lá, PMs já escrevem código com IA, todo mundo faz protótipo, e em alguns times a entrega ficou tão rápida que são os PMs que não conseguem acompanhar. Ele também mostra o limite: muita gente chega a 80% do trabalho sozinha e precisa dos outros para os 20% finais, como no caso do pull request de um PM que mexia em três sistemas centrais. A frase que ele usa nos treinamentos é "acesso não é o mesmo que especialidade".

Acho que ele acerta em cheio, e para os dois lados. Conseguir escrever código não te torna especialista nesses sistemas, e coordenar agentes para tirar um produto do papel também não prova que você sabe gerenciar esse produto.

Por isso, essa vantagem depende de aprender IA de verdade. Quem é de produto vai gerenciar menos pessoas e mais agentes. E vai ter um trabalho enorme pela frente: quase todo processo de desenvolvimento foi pensado para pessoas, e alguém vai ter que redesenhar isso para agentes.

Li uma excelente publicação esta semana, ["Why is everyone excited to be unemployed?"](https://foal.neocities.org/post/llm_programming), do blog naivefoal, e recomendo demais a leitura. Ela traz um argumento fortíssimo: quando os desenvolvedores terminarem de automatizar uns aos outros, só vai restar ir atrás do trabalho de todo mundo. Assino embaixo, e acho que produto é o primeiro da fila. Já tem empresa [testando desenvolvedores no papel de "mini-PM"](https://treatwell.engineering/the-heart-is-not-flat-39ac9a8ce036), donos de uma funcionalidade de ponta a ponta, e acho que isso vai ser comum em 2027.

Quem redesenhar os processos primeiro leva vantagem. Se for o pessoal de produto, eles vão precisar de menos desenvolvedores. Se formos nós, vamos automatizar boa parte do trabalho deles. E não estou falando de substituir: existe uma diferença bem grande entre automatizar um conjunto de tarefas e extinguir uma função inteira. Em 2027, isso ainda deve parecer colaboração. Em 2028, acho que vira disputa, e aí sim vai ser briga por espaço.

**Para conferir:** se as vagas de produto passam a pedir que a pessoa construa com agentes, e não só que escreva especificação.

## 7. Scrum Master vai deixar de ser vaga em empresa nova

Se os desenvolvedores vão automatizar o trabalho dos outros, este é o cargo mais fácil de alcançar. Organizar quadro, cobrar atualização, resumir reunião e distribuir tarefa são coisas que um agente barato já faz, para um time de pessoas ou para um grupo de agentes. Falta conduzir a reunião, e os modelos de voz [já veem, ouvem e falam ao mesmo tempo](https://www.techradar.com/ai-platforms-assistants/chatgpt/chatgpt-just-got-a-new-voice-model-that-can-see-listen-and-speak-all-at-the-same-time-on-ios-and-android).

2027 vai bombar de assistentes capazes de mediar esse trabalho, como o Grok Bot e o Gemini. O Grok Bot já [entra em reuniões](https://docs.grok.com/grok-bot/meetings), anota e responde pelo chat, e o time que o desenvolve diz que [a voz vem em breve](https://www.youtube.com/watch?v=V2OVD7K6KBo). Acho que vai ser comum ver um assistente desses na sua *daily*, conversando por voz e de forma natural com o time, ajudando a organizar o quadro e cobrando o progresso de uma task.

O processo em volta do cargo também está encolhendo. O Carlo Beschi conta que, na Treatwell, a IA junta documentos, reuniões e conversas para criar os tickets, e que existe ali uma camada no meio que dá para remover. Eu vivi isso este ano, em um dos trabalhos por onde passei. Vi esse processo tomando forma, encabeçado pelos próprios Scrum Masters, e ele se parece muito com o que nós, desenvolvedores, estamos fazendo: usar IA para automatizar a nós mesmos. Esse é o último ponto deste texto, e já chego nele.

Empresas grandes, tradicionais e com sistema legado devem manter o cargo por mais tempo, assim como as que não têm dinheiro para adotar IA. Empresas novas não vão criar a vaga. Quem é Scrum Master hoje pode até continuar onde está, mas vai ter dificuldade para encontrar o mesmo trabalho em outro lugar.

De tudo o que citei neste texto, Agile como um todo é o que mais vai precisar se adaptar, e o próprio Beschi é um exemplo de como. Ele continua Agile Coach, mas o trabalho dele agora é ajudar a empresa inteira a descobrir como usar IA sem que cada um saia correndo sozinho. Ele até construiu alguns apps para os times.

**Para conferir:** é difícil de medir, porque não achei nenhuma série de vagas de Scrum Master no Brasil. Mesmo sem esse dado, é uma das previsões em que tenho mais confiança.

## Eu ajudo a construir o que pode me substituir

Em "Why is everyone excited to be unemployed?", que citei na previsão 6, o argumento é que [nenhuma outra categoria foi tão apaixonada pelas ferramentas da própria destruição](https://foal.neocities.org/post/llm_programming). Eu mesmo trabalho construindo uma plataforma de agentes, então isso serve para mim.

A proposta do texto para combater isso é que os desenvolvedores **se recusem**: não usar IA generativa para nada, nem para uma linha de código, nem para um raciocínio. Essa recusa, junto com a união da classe trabalhadora, seria a forma de impedir que as empresas de IA (os *frontier labs*) empurrem os seus produtos para dentro de tudo. Ficar parado e continuar usando IA em tudo seria o caminho certo para a derrota da profissão.

Acho que em 2027 mais pessoas experientes vão tentar seguir esse caminho. Algumas vão pedir demissão, e outras vão ficar no emprego e se recusar a usar as ferramentas. Isso já aconteceu em 2026, quando um desenvolvedor com 20 anos de carreira [anunciou que não usaria mais IA](https://leaddev.com/ai/meet-the-developers-rejecting-ai), mesmo que isso custasse o emprego, e depois [saiu da empresa](https://www.youtube.com/watch?v=8Eaqei8BN70). Por enquanto são casos isolados, e não achei um dado que mostre o tamanho disso. No fim, continuo achando que os pedidos de demissão vão cair no geral, porque a maioria das pessoas não pode fazer essa escolha.

Eu não posso. Quem tem décadas de carreira consolidada pode se dar a esse luxo. Eu ainda não tenho a experiência nem a senioridade para isso. Então, por enquanto, e não sei até quando, vou continuar ajudando a construir a ferramenta que um dia pode me substituir. Tenho plena noção disso, e um grande desafio para 2027 vai ser entender de quais formas eu entrego valor e como me mantenho bem posicionado no meu trabalho e no mercado.

A minha aposta é que vão existir outras formas de fazer engenharia e de continuar sendo útil, e que quem entender essas formas primeiro sai na frente. A Lauren Tan, da SpaceX, tem [uma ideia de quais são](https://www.youtube.com/watch?v=7_kbBlaCQ9k). Para ela, o trabalho de *product engineer* está ficando acessível para todo mundo, e em breve vamos ver software interessante feito por gente que nunca programou. O impacto do engenheiro passa a estar uma camada abaixo: construir os frameworks, as linguagens e as ferramentas que permitem que designers, PMs e pessoas de fora da área criem software de qualidade.

Se ela estiver certa, até a minha previsão número 3 é só uma etapa. Virar *product engineer* resolve o problema para 2027, mas talvez não resolva mais em 2028. É isso que eu quero explorar no ano que vem.

Nada disso torna o resultado bom. Acho que ele é ruim para a classe trabalhadora inteira, e não só para quem desenvolve software. Não tenho a solução para isso, e nem vou fingir que este texto é sobre como resolver esses problemas.

Em dezembro de 2027 eu volto aqui para conferir o que acertei e o que errei, e não tô nem aí se eu acertar tudo ou errar tudo. São apenas previsões. Espero estar errado sobre muita coisa, principalmente sobre as demissões, porque o cenário à frente não parece ser dos melhores.
