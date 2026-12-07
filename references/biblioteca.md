# Biblioteca de referências (121 marcas)

Índice do DNA visual de 121 sites de marcas de ponta, extraído das fichas DESIGN.md do projeto [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (VoltAgent, licença MIT; versão de 2026-12-06). Cada linha traz o essencial: luz do fundo base, cor de destaque, fonte do título com peso, tamanho e espaçamento, raio do botão e um resumo da ficha.

## Para que serve

1. **Calibrar o olhar.** Antes do teste do estúdio (`acabamento.md`), abra 2 ou 3 marcas do mesmo setor ou do mesmo tom e compare: o meu título, o meu ritmo e a minha paleta estão nesse nível de cuidado?
2. **Sem referências do cliente:** escolha 2 ou 3 marcas de setores **diferentes** do cliente que tenham o tom desejado (ex.: uma clínica com a calma editorial de uma marca de IA e a precisão de uma fintech). Referência do mesmo setor puxa para a cópia.
3. **Com referências do cliente:** use a ficha para ler o DNA com precisão (cores por papel, escala tipográfica, raios), em vez de adivinhar por print.
4. **Regra de sempre:** no máximo **2 traços de cada referência**, ditos por escrito (ex.: "a escala tipográfica fina da `stripe` e a pausa em creme da `anthropic`"). Nunca a fonte proprietária, o logo, o texto, a ilustração ou o layout inteiro de uma marca. O site é do cliente.

Para ler a ficha completa de uma marca:

```bash
python3 scripts/referencia.py stripe            # baixa para referencias/stripe.md
python3 scripts/referencia.py --listar          # lista os nomes disponíveis
```

## O que as 121 marcas ensinam (medido nas fichas)

| Medida | Resultado | O que fazer |
|---|---|---|
| Fonte do título | Quase todas usam fonte **própria ou pouco comum**; só 9 usam Inter | Escolha um título com personalidade (`arquetipos.md`). Deixe Inter, Roboto e Open Sans para o texto corrido. |
| Tamanho do título (computador) | Mediana de 64px; metade entre 52 e 80px | 52 a 80px é o padrão das marcas. Acima de 96px só quando o título for o desenho da página (cartaz, tipografia pura). |
| Espaçamento entre letras do título | 58% usam negativo; mediana −0,011em; um quarto chega a −0,025em | Títulos grandes de −0,01 a −0,025em. Nunca positivo em título grande, exceto em caixa alta pequena. |
| Peso do título | 500 e 700 empatam (28 cada), depois 400 e 600; finos (200 a 300) são raros | Peso médio (400 a 600) passa sofisticação. Negrito pesado só com propósito (esporte, cartaz). Peso fino é assinatura forte: use só se for a ideia. |
| Luz | 105 de 121 têm fundo base **claro** | O escuro chama atenção por ser raro: escolha-o pela ideia (noite, palco, luxo), não por "parecer premium". |
| Raio do botão | Pílula 31%, 7 a 12px 23%, até 6px 19%, acima de 12px 17%, reto 9% | O raio é parte da personalidade: pílula = leve e moderno; reto = editorial, firme; 4 a 8px = técnico, confiável. Use o mesmo raio na página toda. |
| Cor | Quase sempre **uma** cor de ação, usada com parcimônia ("um botão cheio por faixa") | Uma cor de ação; as outras cores têm papel fixo e nunca viram botão. |

## Marcas por setor

### Finanças e pagamentos

| Site | Luz | Destaque | Título (fonte · peso · tamanho · tracking) | Botão | DNA (resumo da ficha, em inglês) |
|---|---|---|---|---|---|
| `1win` | escuro | `#00b24b` | Inter · 800 · 33px · 0 | 10px | a near-black crypto casino and sportsbook built on Inter at heavy weights, where a vivid green action color and an electric blue secondary carry every CTA across dense,… |
| `binance` | claro | `#fcd535` | BinanceNova · 700 · 64px · -1px | 6px | A confident financial-platform interface anchored on a deep near-black canvas, where Binance's iconic yellow (#FCD535) carries every primary CTA, brand accent, and… |
| `chase` | claro | `#0060f0` | Open Sans · 200 · 42px · 0 | 5px | a high-trust consumer-banking system built on a single saturated Chase Blue, a deliberately separate "open an account" green, and Open Sans handling everything from 9 px… |
| `coinbase` | claro | `#0052ff` | Coinbase Display · 400 · 80px · -2px | pílula | An institutional-grade crypto exchange whose marketing surfaces read like a quietly-confident financial-services brand. The base canvas is pure white; Coinbase Blue… |
| `mercury` | claro | `#5266eb` | arcadiaDisplay · 480 · 52px · 0 | 32px | a fintech system that moves between a deep ink-violet night world on the homepage and a pale, near-white light world on its product and pricing pages, held together by… |
| `nerdwallet` | claro | `#008254` | Gotham · 700 · 52px · 0 | 2px | a personal-finance comparison platform built almost entirely from one deep green and a ladder of mints beneath it. Editorial pages open on a green gradient band, then… |
| `paypal` | claro | `#000000` | PayPal Pro · 900 · 149px · 0 | 25px | a monochrome-first marketing system where black ink and white canvas carry colossal PayPal Pro headlines at weight 900, and color arrives as full-bleed surface moments.… |
| `ramp` | claro | `#e4f222` | Lausanne · 400 · 64px · 0 | 6px | a quiet, near-monochrome finance system on white and warm stone surfaces, set entirely in one regular-weight grotesque, where a single acid-lime fill marks every primary… |
| `revolut` | claro | `#494fdf` | Aeonik Pro · 500 · 136px · -2.72px | pílula | Revolut's marketing surfaces pair a stark black canvas with the brand's cobalt-violet (`#494fdf`) and a wide accent palette of deep, fully-saturated product colours —… |
| `squareup` | claro | `#006aff` | Exact Block · 400 · 81px · -2.916px | 50px | a humanistic commerce platform that pairs a custom high-contrast display serif with confident geometric sans typography, anchored by Square Blue (#006aff) pill CTAs over… |
| `stripe` | claro | `#533afd` | sohne-var · 300 · 56px · -1.4px | pílula | a financial-infrastructure brand built on a deep navy ink, an electric indigo primary, and a recurring atmospheric gradient mesh that occupies the upper third of nearly… |
| `wise` | claro | `#9fe870` | Wise Sans · 900 · 126px · 0 | 24px | a global money-transfer brand whose surface combines an unusually heavy near-black display sans (weight 900 at 64–126 px) with a vivid lime-green brand accent,… |

### IA e modelos

| Site | Luz | Destaque | Título (fonte · peso · tamanho · tracking) | Botão | DNA (resumo da ficha, em inglês) |
|---|---|---|---|---|---|
| `anthropic` | claro | `#141413` | Anthropic Serif · 500 · 80px · 0 | 10px | a quiet, editorial research-lab site on warm ivory paper, where a sans-bold lead phrase runs straight into a serif sentence, every control is a small oat-toned pill or… |
| `character` | claro | `#202024` | atHauss · 600 · 36px · -0.72px | 30px | a quiet zinc-grey product shell where a single near-black pill carries every call to action, a rounded white sign-up card floats over a faded character video, and the… |
| `claude` | claro | `#cc785c` | Copernicus · 400 · 64px · -1.5px | 8px | A warm-canvas editorial interface for Anthropic's Claude product. The system anchors on a tinted cream canvas with serif display headlines, warm coral CTAs, and dark… |
| `cohere` | claro | `#17171c` | CohereText · 400 · 96px · -1.92px | 32px | Cohere's 2026 web system is a controlled enterprise AI interface built from stark white editorial space, deep green-black product bands, soft mineral surfaces, rounded… |
| `cursor` | claro | `#f54e00` | CursorGothic · 400 · 72px · -2.16px | 8px | An AI-first code editor whose marketing site reads like a quietly-confident developer-tools brand with a warm-cream editorial canvas (`#f7f7f4`) instead of the typical… |
| `deepseek` | claro | `#4176e6` | Montserrat · 400 · 50px · 0 | pílula | a quiet research-lab front door built around one glass prompt box floating in a pale blue sky, thin geometric Montserrat headlines over DM Sans interface text, a single… |
| `gemini` | claro | `#9dd2ff` | Google Sans Flex · 320 · 36px · 0 | pílula | a signed-out AI chat shell on warm off-white, where a white left rail, one floating white prompt pill and a soft sky-blue glow carry the whole page, every control is a… |
| `huggingface` | claro | `#000000` | Source Sans Pro · 700 · 48px · 0 | pílula | a white, developer-dense hub built from Tailwind grays, where black pill and rounded-rectangle buttons carry every action, repository names are set in IBM Plex Mono, one… |
| `jobright` | claro | `#00f0a0` | Titillium Web · 700 · 80px · -1px | 28px | an AI job-hunting platform built on an energetic spring-mint green against black and white, with pale-mint section bands carrying the page rhythm. Bold condensed… |
| `midjourney` | escuro | `#f2330d` | JetBrains Mono · 400 · 30px · 0 | pílula | a two-faced system: a midnight-indigo landing page set in JetBrains Mono under a warped ASCII-art wordmark, with color-coded glass pill buttons, and a near-white app… |
| `minimax` | claro | `#0a0a0a` | DM Sans · 600 · 80px · -2px | pílula | MiniMax presents itself as a premium AI infrastructure brand through a striking duality — bold black-pill CTAs and stark white canvas for marketing, paired with vibrant… |
| `mistral.ai` | claro | `#fa520f` | PP Editorial Old · 400 · 84px · -1.5px | 8px | Mistral AI brands itself with a singular signature — atmospheric sunset gradients (mustard, orange, deep red) layered over photography of mountains, plus a horizontal… |
| `ollama` | claro | `#000000` | SF Pro Rounded · 500 · 36px · 0 | pílula | An almost defiantly minimal documentation-first system that treats the home page like a Markdown README — paper-white canvas, 36px center-aligned heading, a single black… |
| `openai` | claro | `#000000` | OpenAI Sans · 500 · 48px · -1.44px | pílula | An editorial, library-like marketing system anchored on a near-monochrome stage — black ink, paper white, and a single soft-gray utility surface — that lets full-bleed… |
| `opencode.ai` | claro | `#201d1d` | Berkeley Mono · 700 · 38px · 0 | 4px | A terminal-native marketing system rendered entirely in Berkeley Mono — every word on the page, from the hero headline down to the footer fine print, is monospaced. The… |
| `perplexity` | claro | `#252525` | pplxSerif · 400 · 48px · 0 | 12px | a near-white answer engine run from a quiet left rail, where a deep teal-navy ink replaces black, translucent ink tints draw every hairline and tonal fill, a single… |
| `replicate` | claro | `#ea2804` | rb-freigeist-neue · 700 · 128px · -3px | pílula | Replicate's marketing surfaces pair the warm-cream developer-tools aesthetic of an indie ML playground with a confident hot-orange brand accent and a signature display… |
| `suno` | escuro | `#f7f4ef` | Neue Montreal · 500 · 140px · -3.68px | pílula | a dark, listening-room interface where ivory pill buttons and a light Editorial New serif sit on near-black, cover art supplies the color, and grainy gold, red and… |
| `together.ai` | claro | `#000000` | The Future · 500 · 64px · -1.92px | 4px | an AI infrastructure platform whose surface alternates between near-black hero bands (with a three-color orange-magenta-periwinkle gradient as the single piece of brand… |
| `v0` | claro | `#171717` | Geist · 600 · 72px · -4.32px | 6px | a near-monochrome product site on an off-white canvas, where a single prompt box carries the home page, Geist headlines run with tight negative tracking, every surface… |
| `voltagent` | escuro | `#00d992` | Inter · 400 · 60px · -0.65px | 6px | a developer-focused AI agent engineering platform whose surface is an unrelenting near-black canvas broken only by a single electric-green brand accent, code-editor… |
| `x.ai` | escuro | `#ffffff` | universalSans · 400 · 96px · -2.4px | pílula | Elon Musk's frontier-AI company whose web surface is a strict near-black canvas broken only by white pill outlines, occasional warm sunset / dusk gradient accents, a… |

### Ferramentas de desenvolvimento

| Site | Luz | Destaque | Título (fonte · peso · tamanho · tracking) | Botão | DNA (resumo da ficha, em inglês) |
|---|---|---|---|---|---|
| `algolia` | claro | `#1e59ff` | Sora · 700 · 77px · -4px | 8px | a midnight-navy enterprise SaaS system that alternates deep #000033 bands with pale grey content sections, sets every headline in tightly tracked Sora, and spends its… |
| `bitbucket` | claro | `#1868db` | Charlie Display · 500 · 64px · -1.28px | pílula | Atlassian's code-hosting product told on a bright white canvas in one saturated blue, with soft-geometric Charlie Display headlines, pill-shaped CTAs, angled color bands… |
| `circleci` | claro | `#00db75` | Inter · 500 · 71px · 0 | pílula | a cool-grey developer-platform system that alternates pale #f4f6f9 bands with deep navy panels, sets light-weight Inter headlines against oversized Space Grotesk… |
| `clickhouse` | escuro | `#faff69` | Inter · 700 · 72px · -2.5px | 8px | A high-performance database interface anchored on near-pure black canvas with electric yellow as the brand voltage. White typography in confident sans, yellow CTAs, and… |
| `composio` | escuro | `#0007cd` | abcDiatype · 500 · 72px · -2.16px | 8px | A developer-tools brand for AI-agent tool integration whose marketing surfaces lean into a dark, technical aesthetic with a single deep-electric-blue voltage… |
| `databricks` | claro | `#eb1600` | DM Sans · 500 · 80px · 0 | 0px | an enterprise data platform site that alternates white and warm-stone bands with deep navy-teal sections, sets everything in DM Sans with DM Mono eyebrows and figures,… |
| `docker` | claro | `#475bff` | GT Planar · 400 · 72px · -2.16px | 3px | a warm off-white developer site that alternates near-black and electric-blue bands with rounded 48px tops, sets everything in GT Planar and GT Standard with GT Mono for… |
| `expo` | claro | `#000000` | Inter · 600 · 64px · -1.92px | 8px | A React Native developer-platform whose marketing site reads like a quietly-confident infrastructure brand. The base canvas is pure white with a soft sky-blue gradient… |
| `gitbook` | claro | `#1c1917` | General Sans · 500 · 45px · -0.9px | 99px | a bright, paper-white documentation brand where warm near-black pill buttons do the work, a single hot orange marks the key phrase of each headline, every badge and… |
| `github` | claro | `#08872b` | Mona Sans · 440 · 56px · 0 | 6px | a graph-paper marketing site that frames every page in hairline grid columns, switches between a white light theme (home, pricing) and a pure-black dark theme (product… |
| `gitlab` | claro | `#18171d` | GitLab Sans · 660 · 96px · -2.88px | 4px | a square-cornered, near-black and off-white enterprise system that alternates graphite bands with paper-white pricing grids, sets everything in GitLab Sans with a… |
| `hashicorp` | escuro | `#000000` | hashicorpSans · 700 · 80px · -2.5px | 8px | An enterprise-infrastructure marketing canvas built around a near-black ground (#000000) and a system of per-product accent colors — Terraform purple, Vault yellow,… |
| `jenkins` | claro | `#006cf6` | Georgia · 700 · 64px · 0 | 10.56px | a plain, document-first open-source site on white, framed by a charcoal top bar and a saturated cerulean footer, where a Georgia serif wordmark and the butler mascot… |
| `langchain` | escuro | `#e5f4ff` | TWK Lausanne · 200 · 81px · -2.43px | 6.75px | a near-black engineering site lit in pale ice blue, where ultra-light TWK Lausanne headlines meet a monospaced Aeonik Mono voice for every button, link and label, dark… |
| `mintlify` | claro | `#0a0a0a` | Inter · 600 · 72px · -2px | pílula | Mintlify presents documentation infrastructure with a dual-mode aesthetic — atmospheric sky-gradient marketing heroes (cloud illustration backdrops, soft cream-to-blue… |
| `mixpanel` | claro | `#1f2023` | Garnett · 500 · 48px · -0.96px | pílula | a pale, hairline-ruled analytics brand set in Garnett, with graphite and soft-grey pill buttons, prismatic violet-to-coral light behind the product, and deep wine, pine… |
| `mongodb` | claro | `#00ed64` | Euclid Circular A · 500 · 72px · -1.5px | pílula | MongoDB carries a strong dual-mode visual identity — dark deep-teal hero bands with bright MongoDB green ({colors.brand-green}) CTAs paired with stark white… |
| `netlify` | claro | `#01d4e5` | Systemia · 600 · 80px · -3.2px | pílula | a warm off-white canvas of large rounded white stages, near-black Systemia headlines set tight, one electric-cyan pill for every primary action, IBM Plex Mono for small… |
| `nuxt` | escuro | `#00dc82` | Outfit · 500 · 72px · -1.8px | 6px | a dark-native developer site on near-black neutrals, where Outfit display headlines, a single mint-green accent and hairline-ringed panels frame code windows, module and… |
| `planetscale` | claro | `#f35815` | ui-monospace · 700 · 16px · 0 | 0px | a database site typeset like a plain-text manual, with one 16px monospace size on off-white, one-pixel boxes, ASCII diagrams and dotted rules, orange for actions, blue… |
| `posthog` | claro | `#f7a501` | IBM Plex Sans Variable · 700 · 36px · 0 | 6px | A playful developer-tools system rendered on a warm cream canvas with hand-drawn hedgehog mascots dotted across every page like marginalia in a sketchbook. The chrome… |
| `prisma` | claro | `#000000` | Sora · 500 · 62px · 0 | pílula | a bright white developer-platform site built from soft-cornered white cards on a paper-grain canvas, near-black pill CTAs, Sora display type over Inter body copy, and a… |
| `replit` | claro | `#ff3c00` | Replit Diatype · 400 · 68.92px · -4.13px | 8px | a warm creation-tool brand set in tightly tracked Replit Diatype on cream, with a glowing prompt box, orange 8px actions, peach and coral bento tiles, huge-radius… |
| `resend` | escuro | `#fcfdff` | Domaine Display · 400 · 96px · -0.96px | 8px | Resend's marketing surfaces sit on a near-pure black canvas with off-white text and a single signature color — the deep editorial-serif Domaine Display headline mark —… |
| `retool` | escuro | `#e9ebdf` | Saans · 300 · 68.92px · -1.52px | pílula | a warm charcoal-and-bone site with light Saans headlines, Px Grotesk labels, bone pill buttons, hairline grids, a bone prompt box in the hero, and iridescent glass… |
| `sentry` | escuro | `#150f23` | Sentri Display · 700 · 88px · 0 | 8px | a developer-tools brand built on a deep purple-violet midnight canvas, electric lime accents, and a slightly subversive illustrated personality. The system pairs a… |
| `snowflake` | claro | `#249edc` | Texta · 900 · 80px · -0.887px | 45px | a bright enterprise site on white and cool-grey bands, where one sky blue carries every primary action, highlighted headline line and link, heavy Texta display type… |
| `storybook` | claro | `#029cfd` | Nunito Sans · 700 · 56px · 0 | pílula | a developer-tool site that opens on a midnight-navy home page lit by pink, orange and blue glows, then switches to bright white catalog and documentation pages built… |
| `svelte` | claro | `#d43008` | DM Serif Display · 500 · 54px · 0 | 0px | a quiet, editorial framework site on near-white paper, where DM Serif Display headlines and Georgia prose read like a printed manual, Fira Sans runs the interface, a… |
| `tailwindcss` | claro | `#000000` | Inter · 400 · 96px · -4.8px | 32px | a white drafting sheet ruled with almost invisible lines, huge tightly tracked Inter headlines, ghosted utility classes in Plex Mono between the lines, small black… |
| `vercel` | claro | `#171717` | Geist · 600 · 48px · -2.4px | pílula | a developer-platform brand whose surface is a stark black-and-ink duet on near-white canvas, broken at hero scale by a multi-color mesh gradient (cyan / blue / magenta /… |
| `vite` | escuro | `#6b1eb9` | APK Protocol · 500 · 60px · -3px | 8px | a dark, ruled marketing page where a near-black canvas is sliced into hairline-framed cells, a grainy electric-violet texture carries every moment of color, and APK… |
| `warp` | escuro | `#f7f5f0` | Inter · 400 · 64px · -1.6px | 3px | an agentic terminal-and-development-environment brand whose surface is a warm near-charcoal canvas (a tint warmer than pure black), broken only by clean Inter… |
| `zapier` | claro | `#ff4f00` | Degular Display · 500 · 56px · 0 | 12px | a workflow-automation platform whose surface combines warm-cream neutrals (`#fffefb` canvas, `#f8f4f0` soft cream) with deep coffee ink (`#201515`) and a single… |

### Produtividade e colaboração

| Site | Luz | Destaque | Título (fonte · peso · tamanho · tracking) | Botão | DNA (resumo da ficha, em inglês) |
|---|---|---|---|---|---|
| `airtable` | claro | `#181d26` | Haas Groot Disp · 500 · 48px · 0 | 12px | A sober, editorial workflow-software interface anchored on white canvas and dark-ink type, where brand voltage comes from full-bleed signature cards in coral, dark… |
| `arc` | claro | `#0b0b0b` | Exposure VAR · 600 · 76px · -4.33px | 60px | a single-page farewell letter that opens on a near-black band of handwritten signatures, tears along a scalloped edge into a white page, and sets soft Exposure serif… |
| `basecamp` | claro | `#2377d2` | Graphik · 600 · 41.9054px · -0.942872px | 5.71428px | a plain-spoken, document-like marketing system built on a rotating pastel canvas, a single blue action colour, and a yellow marker-pen highlight that does the work most… |
| `cal` | claro | `#111111` | Cal Sans · 600 · 64px · -2px | 8px | A clean, calendar-software-first interface anchored on white canvas with black primary CTAs and custom Cal Sans display typography. The system reads as friendly modern… |
| `clay` | claro | `#0a0a0a` | Plain Black · 500 · 72px · -2.5px | 12px | A vibrant claymation-meets-data interface for Clay.com (GTM data-orchestration platform). Anchors on white canvas with dark-navy primary CTAs, custom rounded display… |
| `dribbble` | claro | `#0d0c22` | Mona Sans · 600 · 52px · 0 | pílula | a white, gallery-first marketplace set in Mona Sans, where near-black ink pills carry every action, a single pink marks search and highlighted words, lilac-tinted greys… |
| `figma` | claro | `#000000` | figmaSans · 340 · 86px · -1.72px | 50px | A confident black-and-white editorial frame interrupted by oversized, hand-cut pastel color blocks. The marketing canvas is rigorously monochrome — figmaSans variable… |
| `framer` | escuro | `#ffffff` | GT Walsheim Framer Medium · 500 · 110px · -5.5px | pílula | A confident dark-canvas builder marketing site that treats the page like a working artboard — pure black surfaces, white display type set in GT Walsheim Medium with… |
| `gamma` | claro | `#0540ad` | ES Build · 600 · 72px · -1.8px | 24px | a dreamlike presentation-tool brand that travels from a starry navy night through bright sky gradients to a dusk footer, set in rounded ES Build display type over PP… |
| `ghost` | claro | `#15171a` | Inter · 700 · 96px · -2.4px | 6px | a confident open-source publishing brand set in bold Inter, moving through white, slate, navy and near-black bands, with small black 6px buttons, a per-page accent… |
| `intercom` | claro | `#111111` | Saans · 500 · 72px · -2.0px | 8px | An editorial customer-service marketing canvas built around a soft cream-white ground, charcoal type set in Saans (Intercom's proprietary geometric sans), and a single… |
| `linear.app` | escuro | `#5e6ad2` | Linear Display · 600 · 80px · -3.0px | 8px | A near-black product-focused marketing canvas built around #010102 (the deepest dark surface of any tool in this collection), light gray text (#f7f8f8), and the… |
| `loom` | claro | `#1868db` | Charlie Display · 700 · 90px · 0 | pílula | a friendly, video-first SaaS system built on crisp white paper, a single confident cobalt blue, and oversized pillowy rounded surfaces. Charlie Display sets warm… |
| `miro` | claro | `#1c1c1e` | Roobert PRO · 500 · 80px · -2px | pílula | Miro presents itself as the AI-powered visual workspace through a confident, almost playful brand voice — anchored by its signature canary yellow ({colors.brand-yellow})… |
| `monday` | claro | `#6161ff` | Poppins · 600 · 64px · -1.28px | 40px | a bright, status-driven Work OS aesthetic that pairs heavy Poppins display type and tight negative tracking with an electric-indigo primary CTA, a multi-status accent… |
| `notion` | claro | `#5645d4` | Notion Sans · 600 · 80px · -2px | 8px | Notion presents itself as the all-in-one workspace through a confident, illustration-rich brand voice — anchored by a deep navy hero band ({colors.brand-navy}) decorated… |
| `sketch` | claro | `#151515` | Reckless · 500 · 136px · -2.72px | 24px | a calm, designer-first Mac brand that sets Reckless serif headlines over Inter on soft grey canvases, uses glossy black pills with pastel gradient halos for its key… |
| `slack` | claro | `#4a154b` | Salesforce-Avant-Garde · 700 · 64px · -0.768px | 90px | a workplace messaging brand built on a deep aubergine primary, with cream-lavender hero gradients, blue inline links, and pill CTAs. The system pairs a proprietary… |
| `superhuman` | claro | `#1b1938` | Super Sans VF · 540 · 64px · 0 | 8px | a fast-email productivity brand split between an editorial dark hero (deep indigo navy with violet-sky atmospheric backdrop and a portrait subject) and a quiet white… |
| `todoist` | claro | `#e34432` | Graphik · 600 · 55px · -0.55px | 15px | a calm, warm productivity brand on an off-white page, with Graphik semibold headlines, Inter copy, a single tactile red action with a peach lip, pastel tinted tiles and… |
| `webflow` | claro | `#080808` | WF Visual Sans Variable · 600 · 80px · -0.8px | 4px | a visual web development platform whose surface contrasts a deep near-black `#080808` primary against a generous white canvas, broken by a five-stop chromatic accent… |

### Automotivo e luxo

| Site | Luz | Destaque | Título (fonte · peso · tamanho · tracking) | Botão | DNA (resumo da ficha, em inglês) |
|---|---|---|---|---|---|
| `bmw` | claro | `#1c69d4` | BMW Type Next Latin · 700 · 64px · 0 | 0px | BMW's corporate site — distinct from BMW M's motorsport-bombastic variant, this is a measured and settled corporate-automotive interface. On a light (cream-tinted white)… |
| `bmw-m` | escuro | `#ffffff` | BMWTypeNextLatin · 700 · 80px · 0 | 0px | A motorsport-engineering interface anchored on a near-black canvas with white BMW Type Next Latin display headlines in confident UPPERCASE. The brand carries no… |
| `bugatti` | escuro | `#ffffff` | Bugatti Display · 400 · 64px · 4px | pílula | An austere luxury-automotive interface that uses near-pure black canvas, white uppercase letterspaced display, and full-bleed automotive photography as the only voltage.… |
| `ferrari` | escuro | `#da291c` | FerrariSans · 500 · 80px · -1.6px | 0px | A luxury-automotive brand whose marketing surfaces read as cinematic editorial. The base canvas is **near-black** (`#181818`) holding pure white display type;… |
| `renault` | claro | `#ffed00` | NouvelR · 700 · 56px · 0 | 2px | Renault's web presence pairs the freshly-modernised Renault diamond (the 2021 flat-line rhombus mark) with a stark black-and-white canvas, a signature Sunlight Yellow… |
| `ysl` | claro | `#000000` | Helvetica_Reg · 400 · 12px · 0 | 0px | a severe black-on-white luxury storefront where the interface all but disappears behind photography, set entirely in small uppercase Helvetica, with square-cornered… |

### Consumo, varejo e lifestyle

| Site | Luz | Destaque | Título (fonte · peso · tamanho · tracking) | Botão | DNA (resumo da ficha, em inglês) |
|---|---|---|---|---|---|
| `airbnb` | claro | `#ff385c` | Airbnb Cereal VF · 700 · 28px · 0 | 8px | A warm, generous consumer marketplace anchored on a clean white canvas and Airbnb Rausch (#ff385c), the single brand voltage that carries every primary CTA,… |
| `dji` | claro | `#0070d5` | Open Sans · 600 · 48px · -1.44px | pílula | a product-photography showroom for drones and cameras, where full-bleed studio renders sit in square, gutter-separated tiles on a white canvas, every action is a rounded… |
| `meta` | claro | `#0064e0` | Optimistic VF · 500 · 64px · 0 | pílula | Meta's design system spans hardware commerce (Quest VR, Ray-Ban Meta AI glasses) and brand surfaces with a confident product-merchandising voice. The system pairs a… |
| `mydealz` | claro | `#30a83c` | Averta CY · 700 · 48px · 0 | pílula | a high-density German deals-community system built on a confident brand green, where a stacked white-card feed carries thousands of deals and every card wears the… |
| `nike` | claro | `#111111` | Nike Futura ND · 500 · 96px · 0 | pílula | A photography-first commerce system built on extreme typographic contrast — towering uppercase Futura display lockups burned into editorial campaign imagery, sitting… |
| `nintendo-2001` | claro | `#e60012` | Arial Black · 900 · 44px · 0 | 2px | a brushed-periwinkle "console chrome" interface where every panel is a beveled metal plate, navigation glows amber over a halftone-dotted carbon bar, and bold outlined… |
| `oura` | claro | `#2a72de` | Editorial New · 300 · 110px · 0 | pílula | a warm-paper wellness system that pairs a high-contrast Editorial serif with a quiet grotesque sans, wraps every surface in a cream-and-earth palette drawn from mustard,… |
| `pinterest` | claro | `#e60023` | Pin Sans · 600 · 70px · -1.2px | 16px | A photography-first discovery system organized around the Pinterest Red CTA, the masonry pin grid, and a soft warm-cream chrome that gets out of the imagery's way. The… |
| `playstation` | claro | `#0070d1` | PlayStation SST · 300 · 54px · -0.1px | pílula | A three-surface marketing system organized around alternating black, white, and PlayStation Blue chapters that scroll past the viewer like a console launch trailer. Each… |
| `shopify` | escuro | `#000000` | NeueHaasGrotesk Display · 330 · 96px · 2.4px | pílula | a cinematic commerce platform that runs two parallel design tracks. The marketing-hero and product-narrative pages live on near-black canvases with full-bleed… |
| `threads` | claro | `#000000` | system-ui · 800 · 32px · 0 | 10px | a monochrome, content-first social shell set in the platform system face on white, where a black pill-cornered Log in button, hairline-divided post rows inside one… |
| `uber` | claro | `#000000` | UberMove · 700 · 52px · 0 | pílula | a transportation-and-delivery super-app brand whose web surface is a black-and-white duet, framed by a custom geometric display sans, accented by a single signature pill… |

### Mídia e editorial

| Site | Luz | Destaque | Título (fonte · peso · tamanho · tracking) | Botão | DNA (resumo da ficha, em inglês) |
|---|---|---|---|---|---|
| `aljazeera` | claro | `#fa9000` | Roboto · 700 · 40px · 0 | 18px | a hard-news editorial system built on flat white paper and dense Roboto headline stacks, signed by one saturated orange used as logo block and section-eyebrow bar,… |
| `wired` | claro | `#000000` | WiredDisplay · 400 · 64px · -0.5px | 0px | a flagship technology-magazine brand whose surface is a strict editorial duet of stark black wordmark on white canvas, anchored by a tall narrow custom display serif for… |

### Corporativo, consultoria e tecnologia clássica

| Site | Luz | Destaque | Título (fonte · peso · tamanho · tracking) | Botão | DNA (resumo da ficha, em inglês) |
|---|---|---|---|---|---|
| `apple` | claro | `#0066cc` | SF Pro Display · 600 · 56px · -0.28px | pílula | A photography-first interface that turns marketing into a museum gallery. Edge-to-edge product tiles alternate light and dark canvases, framed by SF Pro Display… |
| `dell-1996` | claro | `#e91d2a` | Arial Black · 900 · 36px · 0 | 0px | a catalog-era enterprise web design built around a literal black page frame, vivid flat color-block "ribbon cards" tinted in sage, salmon, periwinkle, sky, peach and… |
| `deloitte` | claro | `#007cb0` | Open Sans · 700 · 40px · 0 | pílula | a conservative global-consultancy system built on charcoal navigation, photographic hero scrims, an Open Sans single-family typographic ladder, and a single decisive… |
| `hp` | claro | `#024ad8` | Forma DJR Micro · 500 · 72px · 0 | 4px | a white-paper enterprise-consumer system anchored by HP Electric Blue (`#024ad8`) as the lone signal CTA, near-black ink (`#1a1a1a`) for headlines, geometric Forma-DJR… |
| `ibm` | claro | `#0f62fe` | IBM Plex Sans · 300 · 76px · -0.5px | 0px | An enterprise-marketing canvas faithful to Carbon Design System: white surfaces, charcoal type, IBM Blue (#0f62fe) as the single confident accent, and a deliberately… |
| `mckinsey` | claro | `#2251ff` | McKinsey Sans · 300 · 92px · 0 | 0px | a flagship consulting brand built on a stark editorial foundation of light-weight oversized McKinsey Sans headlines, full-bleed photography, and razor-sharp zero-radius… |
| `nvidia` | claro | `#76b900` | NVIDIA-EMEA · 700 · 48px · 0 | 2px | An engineering-grade marketing system organized around two surface modes — a deep black canvas for hero and footer chapters and a flat paper-white canvas for body… |
| `oracle` | claro | `#312d2a` | Georgia · 400 · 56px · 0 | 4px | an enterprise system built on a warm neutral ladder rather than a colour palette. Six numbered greys carry almost every surface, a single dark charcoal carries every… |
| `palantir` | claro | `#1e2124` | Alliance No.2 · 400 · 180px · -10px | 4px | Palantir is enterprise software for governments, defense organizations, and industrial operators that ship software with consequence. The visual system is… |
| `sap` | claro | `#0057d2` | 72 Brand Variable · 700 · 57px · 0 | 8px | an enterprise system that keeps almost everything on white and spends its structure on two greys and one blue. The chrome is deliberately quiet, a 60px light-grey bar… |
| `spacex` | escuro | `#000000` | D-DIN-Bold · 700 · 80px · 1.6px | 32px | a mission-oriented aerospace brand built on pure black canvas, full-bleed photographic and video heroes of rockets and Mars landscapes, and uppercase D-DIN display type… |
| `vodafone` | claro | `#e60000` | Vodafone · 800 · 144px · -1px | 60px | a telecom super-brand whose web surface alternates between editorial photography hero bands with massive uppercase display headlines and clean white content bands,… |

> As fichas são interpretações da VoltAgent sobre cada site, feitas em uma data. Os sites mudam: confira no site real antes de citar um detalhe como fato. Marcas, nomes e fontes pertencem aos seus donos.
