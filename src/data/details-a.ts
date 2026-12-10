import type { CircuitDetail } from "./types";

// Hand-written editorial content. Facts only; when something is not known it is left out
// so the page can say "não disponível" instead of guessing.
export const detailsA: Record<string, CircuitDetail> = {
  monza: {
    resumo:
      "O Templo da Velocidade: aberto em 1922 dentro do Parque Real de Monza, é o circuito que mais vezes recebeu a Fórmula 1.",
    voltas: 53,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O autódromo foi erguido em 1922 pelo Automóvel Clube de Milão, dentro do Parque Real de Monza, em pouco mais de três meses de obras. A ideia era dar à indústria italiana uma pista permanente para testar e correr em alta velocidade, numa época em que quase todas as provas eram disputadas em estradas públicas.",
      },
      {
        titulo: "O traçado original",
        texto:
          "O projeto combinava um circuito misto de cerca de 5,5 km com um anel de alta velocidade de 4,5 km, formando um percurso total de aproximadamente 10 km. As curvas inclinadas foram reconstruídas em 1955 e o traçado combinado chegou a ser usado pela Fórmula 1 em 1955, 1956, 1960 e 1961.",
      },
      {
        titulo: "Mudanças ao longo dos anos",
        texto:
          "Depois do acidente de 1961 a F1 nunca mais usou o anel inclinado, que ainda existe no parque. Em 1972 surgiram as primeiras chicanes para reduzir a velocidade, mais tarde transformadas na Variante del Rettifilo, na Variante della Roggia e na Variante Ascari. A Parabolica passou a se chamar Curva Alboreto em 2021.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Monza esteve no primeiro campeonato, em 1950, e só ficou fora do calendário em 1980, quando o GP da Itália foi para Imola enquanto o autódromo passava por reformas. Nenhuma outra pista recebeu tantas corridas do Mundial.",
      },
      {
        titulo: "Importância",
        texto:
          "Com longas retas e poucas curvas, é a pista onde os carros rodam com menos asa e atingem as maiores médias do ano. É também a casa da torcida da Ferrari, os tifosi, que invadem a reta principal após a bandeirada.",
      },
    ],
    curvas: [
      "Variante del Rettifilo",
      "Curva Grande",
      "Variante della Roggia",
      "Lesmo 1 e 2",
      "Serraglio",
      "Variante Ascari",
      "Curva Alboreto (Parabolica)",
    ],
    momentos: [
      {
        ano: 1961,
        tipo: "acidente",
        titulo: "A tragédia de von Trips",
        texto:
          "Wolfgang von Trips, que liderava o campeonato, tocou a Lotus de Jim Clark na aproximação da Parabolica. O alemão e vários espectadores morreram. Phil Hill venceu e se tornou o primeiro campeão norte-americano.",
      },
      {
        ano: 1971,
        tipo: "corrida",
        titulo: "Cinco carros em 0,61 s",
        texto:
          "Antes das chicanes, Monza era puro vácuo. Peter Gethin venceu por um centésimo de segundo, com os cinco primeiros separados por 0,61 s, uma das chegadas mais apertadas da história.",
      },
      {
        ano: 1978,
        tipo: "acidente",
        titulo: "A largada que tirou Ronnie Peterson",
        texto:
          "Um acidente múltiplo logo após a largada feriu gravemente Ronnie Peterson, que morreu no dia seguinte em decorrência de complicações. Mario Andretti conquistou o título naquele fim de semana.",
      },
      {
        ano: 1988,
        tipo: "vitoria",
        titulo: "Dobradinha da Ferrari após a morte de Enzo",
        texto:
          "Semanas depois da morte de Enzo Ferrari, Gerhard Berger e Michele Alboreto fizeram 1-2 em casa. Foi a única corrida do ano que a McLaren não venceu.",
      },
      {
        ano: 2020,
        tipo: "vitoria",
        titulo: "A vitória de Pierre Gasly",
        texto:
          "Numa corrida interrompida por bandeira vermelha, Pierre Gasly venceu com a AlphaTauri, equipe sediada na Itália, segurando Carlos Sainz nas voltas finais.",
      },
    ],
  },
  monaco: {
    resumo:
      "As ruas de Monte Carlo recebem corridas desde 1929. É a pista mais lenta, mais estreita e mais famosa do calendário.",
    voltas: 78,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O Grande Prêmio de Mônaco foi criado em 1929 por Antony Noghès, do Automóvel Clube de Mônaco, para dar ao principado uma corrida disputada inteiramente dentro de seu território. A primeira edição foi vencida por William Grover-Williams, de Bugatti.",
      },
      {
        titulo: "O traçado",
        texto:
          "O percurso sobe da Sainte-Dévote ao Cassino, desce até o grampo mais lento da F1, passa pelo túnel e contorna o porto. O desenho básico mudou pouco em quase um século. As alterações mais importantes foram a seção da Piscina e a Rascasse, em 1973, e a Nouvelle Chicane, em 1986.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Mônaco fez parte do primeiro campeonato, em 1950, ficou fora entre 1951 e 1954 e voltou em 1955 para permanecer. A única ausência desde então foi em 2020, quando a prova foi cancelada por causa da pandemia.",
      },
      {
        titulo: "Importância",
        texto:
          "Ultrapassar é quase impossível, e por isso a classificação vale mais aqui do que em qualquer outro lugar. Vencer em Mônaco é um dos feitos mais valorizados do automobilismo, ao lado das 500 Milhas de Indianápolis e das 24 Horas de Le Mans.",
      },
    ],
    curvas: [
      "Sainte-Dévote",
      "Massenet",
      "Casino",
      "Mirabeau",
      "Grampo do Grand Hotel",
      "Portier",
      "Túnel",
      "Nouvelle Chicane",
      "Tabac",
      "Piscine",
      "La Rascasse",
      "Antony Noghès",
    ],
    momentos: [
      {
        ano: 1955,
        tipo: "acidente",
        titulo: "Ascari no porto",
        texto:
          "Alberto Ascari errou a chicane e caiu com sua Lancia nas águas do porto. Foi resgatado quase ileso.",
      },
      {
        ano: 1982,
        tipo: "corrida",
        titulo: "A corrida que ninguém queria vencer",
        texto:
          "Nas últimas voltas, com chuva fina, a liderança mudou de mãos várias vezes por rodadas e panes secas. Riccardo Patrese cruzou a linha em primeiro sem saber que tinha vencido.",
      },
      {
        ano: 1984,
        tipo: "polemica",
        titulo: "Senna, Prost e a bandeira vermelha",
        texto:
          "Debaixo de forte chuva, o estreante Ayrton Senna, de Toleman, se aproximava rapidamente do líder Alain Prost quando a prova foi encerrada antes da metade. Prost venceu e os pontos foram dados pela metade.",
      },
      {
        ano: 1988,
        tipo: "corrida",
        titulo: "O erro de Senna na Portier",
        texto:
          "Com enorme vantagem sobre Prost, Senna bateu sozinho na entrada do túnel. Ele venceria em Mônaco seis vezes, recorde que permanece.",
      },
      {
        ano: 1996,
        tipo: "vitoria",
        titulo: "Panis e os três sobreviventes",
        texto:
          "Em pista molhada, apenas três carros cruzaram a linha de chegada. Olivier Panis, que largou em 14º, conquistou sua única vitória na categoria.",
      },
    ],
  },
  "spa-francorchamps": {
    resumo:
      "Nas Ardenas belgas, Spa nasceu em 1921 como um triângulo de estradas públicas e hoje é o traçado mais longo do calendário.",
    voltas: 44,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O circuito foi traçado em 1921 sobre as estradas que ligavam Francorchamps, Malmedy e Stavelot. O percurso original tinha cerca de 15 km e era pensado para velocidade pura, com longas retas entre os vilarejos.",
      },
      {
        titulo: "O traçado antigo",
        texto:
          "Na versão de pouco mais de 14 km usada pela F1 até 1970, os carros passavam por curvas como Burnenville e o Masta Kink entre casas, postes e valas, com médias altíssimas. O clima imprevisível das Ardenas tornava tudo mais perigoso.",
      },
      {
        titulo: "Saída e retorno",
        texto:
          "Os pilotos se recusaram a correr em 1969 e a edição de 1970 foi a última no traçado antigo. O GP da Bélgica foi para Nivelles e Zolder. Em 1979 ficou pronto o circuito encurtado, de cerca de 7 km, que preservou La Source, Eau Rouge e Blanchimont, e a F1 voltou em 1983.",
      },
      {
        titulo: "Reformas",
        texto:
          "Em 1994 uma chicane provisória foi montada na Eau Rouge. A chicane Bus Stop foi redesenhada em 2007, junto com novos boxes. Spa não recebeu a F1 em 2003 e em 2006.",
      },
      {
        titulo: "Importância",
        texto:
          "É a pista preferida de muitos pilotos. A sequência Eau Rouge e Raidillon, feita em subida e quase de pé embaixo, é uma das imagens mais reconhecíveis do esporte.",
      },
    ],
    curvas: [
      "La Source",
      "Eau Rouge",
      "Raidillon",
      "Reta Kemmel",
      "Les Combes",
      "Pouhon",
      "Stavelot",
      "Blanchimont",
      "Chicane (Bus Stop)",
    ],
    momentos: [
      {
        ano: 1960,
        tipo: "acidente",
        titulo: "O fim de semana mais sombrio",
        texto:
          "Chris Bristow e Alan Stacey morreram em acidentes separados durante a corrida. Nos treinos, Stirling Moss e Mike Taylor já haviam se ferido gravemente.",
      },
      {
        ano: 1966,
        tipo: "acidente",
        titulo: "O acidente que mudou Jackie Stewart",
        texto:
          "Sob um temporal na primeira volta, Stewart saiu da pista e ficou preso no carro, encharcado de combustível. A experiência o transformou no principal defensor da segurança na F1.",
      },
      {
        ano: 1992,
        tipo: "vitoria",
        titulo: "A primeira de Schumacher",
        texto:
          "Um ano depois de estrear ali, Michael Schumacher conquistou em Spa a primeira de suas 91 vitórias.",
      },
      {
        ano: 1998,
        tipo: "corrida",
        titulo: "O engavetamento e a dobradinha da Jordan",
        texto:
          "Um acidente com mais de dez carros na primeira volta interrompeu a prova. Na relargada, sob chuva, Damon Hill deu à Jordan sua primeira vitória.",
      },
      {
        ano: 2000,
        tipo: "corrida",
        titulo: "Häkkinen, Schumacher e Zonta",
        texto:
          "Mika Häkkinen ultrapassou Schumacher na reta Kemmel passando pelo outro lado do retardatário Ricardo Zonta, numa das manobras mais lembradas da categoria.",
      },
      {
        ano: 2021,
        tipo: "polemica",
        titulo: "A corrida mais curta da história",
        texto:
          "A chuva impediu a disputa. Os carros deram poucas voltas atrás do safety car e metade dos pontos foi atribuída, com Max Verstappen declarado vencedor.",
      },
    ],
  },
  silverstone: {
    resumo:
      "Uma base aérea da Segunda Guerra transformada em autódromo. Foi aqui, em 13 de maio de 1950, que o Mundial de Fórmula 1 começou.",
    voltas: 52,
    historia: [
      {
        titulo: "Origem",
        texto:
          "Silverstone era um aeródromo de bombardeiros da Força Aérea Real, aberto em 1943. Depois da guerra, o Royal Automobile Club alugou o local e organizou ali, em 1948, um Grande Prêmio usando as pistas de pouso e a estrada perimetral.",
      },
      {
        titulo: "A primeira corrida do Mundial",
        texto:
          "Em 13 de maio de 1950, o GP da Grã-Bretanha abriu o primeiro Campeonato Mundial de Pilotos. Giuseppe Farina venceu com a Alfa Romeo diante do rei George VI.",
      },
      {
        titulo: "Mudanças ao longo dos anos",
        texto:
          "O traçado perimetral, muito rápido, ganhou uma chicane na Woodcote em 1975. Em 1991 a pista foi profundamente redesenhada, com a criação do complexo Maggotts, Becketts e Chapel. Em 2010 surgiu o trecho Arena e, em 2011, os boxes e a largada mudaram para a reta entre Club e Abbey.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Até 1986 o GP da Grã-Bretanha alternou entre Silverstone, Aintree e Brands Hatch. A partir de 1987 a prova passou a ser disputada apenas em Silverstone. Em 2020 a pista recebeu duas corridas, incluindo o GP do 70º Aniversário.",
      },
    ],
    curvas: [
      "Abbey",
      "Village",
      "The Loop",
      "Brooklands",
      "Luffield",
      "Woodcote",
      "Copse",
      "Maggotts",
      "Becketts",
      "Chapel",
      "Stowe",
      "Vale",
      "Club",
    ],
    momentos: [
      {
        ano: 1951,
        tipo: "vitoria",
        titulo: "A primeira vitória da Ferrari",
        texto:
          "José Froilán González derrotou as Alfa Romeo e deu à Ferrari sua primeira vitória em uma corrida do Mundial.",
      },
      {
        ano: 1987,
        tipo: "corrida",
        titulo: "Mansell engana Piquet na Stowe",
        texto:
          "Depois de uma parada extra, Nigel Mansell descontou quase meio minuto e ultrapassou o companheiro Nelson Piquet a duas voltas do fim.",
      },
      {
        ano: 1999,
        tipo: "acidente",
        titulo: "Schumacher quebra a perna",
        texto:
          "Uma falha de freio levou Michael Schumacher direto à barreira de pneus da Stowe. A fratura o tirou de boa parte da temporada.",
      },
      {
        ano: 2008,
        tipo: "vitoria",
        titulo: "Hamilton na chuva",
        texto:
          "Em pista encharcada, Lewis Hamilton venceu em casa com mais de um minuto de vantagem para o segundo colocado.",
      },
      {
        ano: 2020,
        tipo: "corrida",
        titulo: "Vitória com três rodas",
        texto:
          "O pneu dianteiro esquerdo de Hamilton furou na última volta. Ele se arrastou até a linha e venceu com poucos segundos sobre Max Verstappen.",
      },
    ],
  },
  nurburgring: {
    resumo:
      "Construído nos anos 1920 nas montanhas Eifel, abriga o Nordschleife, o Inferno Verde, e a pista moderna inaugurada em 1984.",
    historia: [
      {
        titulo: "Origem",
        texto:
          "O Nürburgring foi construído entre 1925 e 1927 ao redor do castelo de Nürburg, como obra pública para gerar empregos na região de Eifel e oferecer um campo de testes à indústria alemã.",
      },
      {
        titulo: "O traçado original",
        texto:
          "O complexo tinha dois anéis: o Nordschleife, com cerca de 22,8 km e mais de uma centena de curvas, e o Südschleife, com 7,7 km. A F1 correu no Nordschleife. Jackie Stewart o apelidou de Inferno Verde.",
      },
      {
        titulo: "O fim da era do Nordschleife",
        texto:
          "Em 1970 os pilotos exigiram melhorias e o GP foi para Hockenheim. A pista recebeu guard-rails e voltou em 1971, mas continuou longa demais para ser coberta por fiscais e resgate. A corrida de 1976 foi a última da F1 ali.",
      },
      {
        titulo: "A pista moderna",
        texto:
          "Em 1984 foi inaugurado o GP-Strecke, um circuito de cerca de 4,5 km ao lado do antigo anel. Ele recebeu os GPs da Europa, de Luxemburgo e da Alemanha em diferentes períodos e voltou em 2020 como GP de Eifel.",
      },
    ],
    curvas: [
      "Yokohama-S",
      "Mercedes-Arena",
      "Dunlop-Kehre",
      "Schumacher-S",
      "NGK-Schikane",
      "Coca-Cola-Kurve",
    ],
    momentos: [
      {
        ano: 1957,
        tipo: "vitoria",
        titulo: "A obra-prima de Fangio",
        texto:
          "Depois de uma parada demorada, Juan Manuel Fangio quebrou o recorde da pista volta após volta, alcançou as Ferrari de Hawthorn e Collins e venceu. Foi sua última vitória e garantiu o quinto título.",
      },
      {
        ano: 1968,
        tipo: "vitoria",
        titulo: "Stewart na neblina",
        texto:
          "Com chuva e neblina fechada, Jackie Stewart venceu com cerca de quatro minutos de vantagem sobre o segundo colocado.",
      },
      {
        ano: 1976,
        tipo: "acidente",
        titulo: "O acidente de Niki Lauda",
        texto:
          "Na segunda volta, a Ferrari de Lauda bateu e pegou fogo antes da curva Bergwerk. Ele foi retirado do carro por outros pilotos e voltou a correr semanas depois. A F1 nunca mais disputou um GP no Nordschleife.",
      },
      {
        ano: 1999,
        tipo: "corrida",
        titulo: "A vitória da Stewart",
        texto:
          "Num GP da Europa de clima instável e muitos abandonos, Johnny Herbert deu à equipe Stewart sua única vitória.",
      },
      {
        ano: 2020,
        tipo: "vitoria",
        titulo: "Hamilton iguala Schumacher",
        texto:
          "No GP de Eifel, Lewis Hamilton chegou a 91 vitórias e igualou o recorde de Michael Schumacher.",
      },
    ],
  },
  interlagos: {
    resumo:
      "Entre as represas de São Paulo, Interlagos é a casa do GP do Brasil e palco de algumas das decisões de título mais dramáticas da categoria.",
    voltas: 71,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O autódromo foi inaugurado em 12 de maio de 1940, em um terreno entre as represas de Guarapiranga e Billings, o que explica o nome Interlagos. O projeto aproveitava o relevo natural em um traçado de quase 8 km.",
      },
      {
        titulo: "Entrada na Fórmula 1",
        texto:
          "Após uma prova extracampeonato em 1972, Interlagos recebeu seu primeiro GP válido pelo Mundial em 1973, vencido por Emerson Fittipaldi. Em 1985 passou a se chamar Autódromo José Carlos Pace, em homenagem ao piloto que venceu ali em 1975 e morreu em 1977.",
      },
      {
        titulo: "Saída e retorno",
        texto:
          "O GP do Brasil foi para Jacarepaguá em 1978 e de 1981 a 1989. Interlagos voltou em 1990 com um traçado encurtado para cerca de 4,3 km, que incluiu o S do Senna logo após a largada.",
      },
      {
        titulo: "Importância",
        texto:
          "Corre-se no sentido anti-horário, com subidas e descidas e clima instável. A pista decidiu vários campeonatos nos anos 2000 e 2010.",
      },
    ],
    curvas: [
      "S do Senna",
      "Curva do Sol",
      "Reta Oposta",
      "Descida do Lago",
      "Ferradura",
      "Laranjinha",
      "Pinheirinho",
      "Bico de Pato",
      "Mergulho",
      "Junção",
      "Subida dos Boxes",
    ],
    momentos: [
      {
        ano: 1991,
        tipo: "vitoria",
        titulo: "Senna vence em casa pela primeira vez",
        texto:
          "Com o câmbio travado na sexta marcha nas voltas finais e chuva começando a cair, Ayrton Senna segurou Riccardo Patrese e venceu pela primeira vez no Brasil.",
      },
      {
        ano: 2003,
        tipo: "polemica",
        titulo: "O vencedor decidido dias depois",
        texto:
          "A prova, debaixo de chuva, terminou com bandeira vermelha após acidentes de Mark Webber e Fernando Alonso. Kimi Räikkönen foi ao pódio como vencedor, mas a revisão da cronometragem deu a vitória a Giancarlo Fisichella, da Jordan.",
      },
      {
        ano: 2008,
        tipo: "corrida",
        titulo: "O título na última curva",
        texto:
          "Felipe Massa venceu e foi campeão por alguns segundos. Na última curva da última volta, Lewis Hamilton passou Timo Glock, ficou em quinto e levou o título por um ponto.",
      },
      {
        ano: 2012,
        tipo: "corrida",
        titulo: "Vettel roda e é tricampeão",
        texto:
          "Sebastian Vettel rodou na primeira volta, caiu para o fim do pelotão com o carro danificado e se recuperou na chuva para garantir o terceiro título.",
      },
      {
        ano: 2021,
        tipo: "vitoria",
        titulo: "A recuperação de Hamilton",
        texto:
          "Desclassificado do treino, Hamilton largou em último na corrida sprint, cumpriu punição no grid no domingo e ainda assim venceu, ultrapassando Max Verstappen.",
      },
    ],
  },
  suzuka: {
    resumo:
      "Pista de testes da Honda aberta em 1962, com o único traçado em forma de oito do calendário e um histórico de decisões de campeonato.",
    voltas: 53,
    historia: [
      {
        titulo: "Origem",
        texto:
          "Suzuka foi construída pela Honda em 1962 como pista de testes, com projeto do holandês John Hugenholtz. É um dos raros circuitos em forma de oito, com a pista cruzando sobre si mesma por um viaduto.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "O GP do Japão chegou a Suzuka em 1987. A prova foi disputada em Fuji em 2007 e 2008 e não ocorreu em 2020 e 2021 por causa da pandemia.",
      },
      {
        titulo: "Mudanças",
        texto:
          "A chicane final foi alterada mais de uma vez e a curva 130R foi reperfilada em 2003, depois de um forte acidente de Allan McNish no ano anterior.",
      },
      {
        titulo: "Importância",
        texto:
          "Durante anos Suzuka foi uma das últimas etapas do campeonato e viu muitos títulos serem decididos. A sequência de esses do primeiro setor é considerada um dos trechos mais técnicos do mundo.",
      },
    ],
    curvas: ["Esses", "Dunlop", "Degner", "Hairpin", "Spoon", "130R", "Chicane Casio Triangle"],
    momentos: [
      {
        ano: 1989,
        tipo: "polemica",
        titulo: "Senna e Prost na chicane",
        texto:
          "Os companheiros de McLaren colidiram na chicane. Prost abandonou. Senna voltou, venceu na pista e foi desclassificado, o que deu o título ao francês.",
      },
      {
        ano: 1990,
        tipo: "polemica",
        titulo: "A primeira curva",
        texto:
          "Um ano depois, Senna e Prost, agora na Ferrari, bateram na primeira curva. Com os dois fora, Senna foi campeão.",
      },
      {
        ano: 2000,
        tipo: "vitoria",
        titulo: "O primeiro título de Schumacher na Ferrari",
        texto:
          "Michael Schumacher venceu o duelo com Mika Häkkinen e encerrou um jejum de títulos de pilotos da Ferrari que vinha desde 1979.",
      },
      {
        ano: 2005,
        tipo: "corrida",
        titulo: "Räikkönen na última volta",
        texto:
          "Largando em 17º, Kimi Räikkönen ultrapassou Giancarlo Fisichella por fora na primeira curva da última volta para vencer.",
      },
      {
        ano: 2014,
        tipo: "acidente",
        titulo: "O acidente de Jules Bianchi",
        texto:
          "Sob chuva, Jules Bianchi saiu da pista e atingiu um veículo de resgate. Ele morreu em julho de 2015. O acidente levou à criação do safety car virtual e acelerou a adoção de proteção para a cabeça dos pilotos.",
      },
    ],
  },
  imola: {
    resumo:
      "Às margens do rio Santerno, Imola recebeu o GP de San Marino por 26 anos e ficou marcada pelo fim de semana de 1994.",
    voltas: 63,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O autódromo foi inaugurado em 1953, ligando estradas já existentes nas colinas ao lado da cidade. Recebeu uma prova de F1 extracampeonato em 1963, vencida por Jim Clark.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Em 1980 Imola sediou o GP da Itália no lugar de Monza. De 1981 a 2006 recebeu o GP de San Marino. Voltou ao calendário em 2020 como GP da Emília-Romanha. A edição de 2023 foi cancelada por causa de enchentes na região.",
      },
      {
        titulo: "O nome",
        texto:
          "A pista homenageia Dino Ferrari, filho de Enzo. O nome do fundador foi acrescentado após sua morte, em 1988.",
      },
      {
        titulo: "Mudanças",
        texto:
          "Depois de 1994, as curvas Tamburello e Villeneuve foram transformadas em chicanes e várias áreas de escape foram ampliadas. Mais tarde, com os novos boxes, a Variante Bassa foi eliminada.",
      },
    ],
    curvas: [
      "Tamburello",
      "Villeneuve",
      "Tosa",
      "Piratella",
      "Acque Minerali",
      "Variante Alta",
      "Rivazza",
    ],
    momentos: [
      {
        ano: 1982,
        tipo: "polemica",
        titulo: "Villeneuve e Pironi",
        texto:
          "Com poucos carros na pista por causa de um boicote de equipes, Didier Pironi ultrapassou o companheiro Gilles Villeneuve na última volta. Villeneuve se sentiu traído e nunca mais falou com ele.",
      },
      {
        ano: 1989,
        tipo: "acidente",
        titulo: "O incêndio de Berger",
        texto:
          "A Ferrari de Gerhard Berger bateu na Tamburello e pegou fogo. Os fiscais chegaram em segundos e o austríaco sofreu apenas queimaduras leves.",
      },
      {
        ano: 1994,
        tipo: "acidente",
        titulo: "O fim de semana mais triste",
        texto:
          "Rubens Barrichello sofreu um forte acidente na sexta-feira. No sábado, Roland Ratzenberger morreu na classificação. No domingo, Ayrton Senna morreu após bater na Tamburello. As mortes provocaram a maior revisão de segurança da história da categoria.",
      },
      {
        ano: 2005,
        tipo: "corrida",
        titulo: "Alonso contra Schumacher",
        texto:
          "Fernando Alonso segurou Michael Schumacher por mais de dez voltas, com um carro mais lento, e venceu por dois décimos. Em 2006 os papéis se inverteram.",
      },
    ],
  },
  indianapolis: {
    resumo:
      "O oval mais famoso do mundo contou pontos para o Mundial de 1950 a 1960 e voltou em 2000 com um circuito misto no miolo.",
    nota:
      "As 500 Milhas de Indianápolis fizeram parte do Mundial entre 1950 e 1960, mas eram disputadas com regulamento próprio, diferente do da Fórmula 1, e quase nenhum piloto regular do campeonato participava.",
    historia: [
      {
        titulo: "Origem",
        texto:
          "O Indianapolis Motor Speedway foi construído em 1909 como um oval de 2,5 milhas para testes e corridas. A superfície original foi coberta com milhões de tijolos, origem do apelido Brickyard. As 500 Milhas são disputadas desde 1911.",
      },
      {
        titulo: "As 500 Milhas no Mundial",
        texto:
          "De 1950 a 1960 a prova contou pontos para o Campeonato Mundial de Pilotos. A exceção mais conhecida entre os europeus foi Alberto Ascari, que correu com a Ferrari em 1952.",
      },
      {
        titulo: "O circuito misto",
        texto:
          "Para receber o GP dos Estados Unidos em 2000, foi construído um traçado misto que usava parte do oval, incluindo uma curva inclinada, no sentido contrário ao das 500 Milhas. A F1 correu ali até 2007.",
      },
    ],
    momentos: [
      {
        ano: 2002,
        tipo: "polemica",
        titulo: "A chegada combinada",
        texto:
          "Michael Schumacher reduziu a velocidade para cruzar a linha ao lado de Rubens Barrichello, que acabou vencendo por 0,011 s.",
      },
      {
        ano: 2005,
        tipo: "polemica",
        titulo: "A corrida de seis carros",
        texto:
          "Depois de falhas nos pneus Michelin na curva inclinada, as equipes que usavam a marca recolheram seus carros ao fim da volta de apresentação. Apenas os seis carros com pneus Bridgestone largaram.",
      },
      {
        ano: 2007,
        tipo: "vitoria",
        titulo: "A despedida",
        texto: "Lewis Hamilton, em seu ano de estreia, venceu o último GP disputado em Indianápolis.",
      },
    ],
  },
  hockenheim: {
    resumo:
      "As longas retas pela floresta e o estádio Motodrom definiram Hockenheim até 2002, quando a pista foi encurtada pela metade.",
    historia: [
      {
        titulo: "Origem",
        texto:
          "A pista foi aberta em 1932 e serviu de campo de testes para a Mercedes no fim daquela década. Em 1965, por causa da construção de uma autoestrada, o traçado foi redesenhado e ganhou o Motodrom, o trecho sinuoso cercado de arquibancadas.",
      },
      {
        titulo: "Chegada da Fórmula 1",
        texto:
          "A morte de Jim Clark em uma prova de Fórmula 2, em 1968, levou à instalação de guard-rails e chicanes nas retas. O primeiro GP do Mundial ocorreu em 1970, quando os pilotos recusaram o Nürburgring. Hockenheim virou sede fixa do GP da Alemanha a partir de 1977.",
      },
      {
        titulo: "A grande reforma",
        texto:
          "Em 2002 o traçado caiu de quase 7 km para 4,574 km. As retas pela floresta foram eliminadas e a área foi reflorestada. A nova pista ganhou um grampo e mais arquibancadas.",
      },
      {
        titulo: "Os últimos anos",
        texto:
          "Entre 2008 e 2014 o GP da Alemanha alternou entre Hockenheim e Nürburgring. A última corrida do Mundial ali foi em 2019.",
      },
    ],
    curvas: ["Nordkurve", "Parabolika", "Spitzkehre", "Mobil 1 Kurve", "Sachskurve", "Südkurve"],
    momentos: [
      {
        ano: 1982,
        tipo: "acidente",
        titulo: "O acidente de Pironi",
        texto:
          "Nos treinos sob chuva, Didier Pironi atingiu a traseira de outro carro e sofreu fraturas graves nas pernas. Ele liderava o campeonato e nunca mais correu na F1.",
      },
      {
        ano: 2000,
        tipo: "vitoria",
        titulo: "A primeira de Barrichello",
        texto:
          "Largando em 18º, Rubens Barrichello ficou com pneus de pista seca quando a chuva caiu em parte do circuito e conquistou sua primeira vitória. A prova teve ainda um invasor caminhando ao lado da pista.",
      },
      {
        ano: 2018,
        tipo: "corrida",
        titulo: "Vettel escorrega na liderança",
        texto:
          "Liderando em casa, Sebastian Vettel saiu da pista na Sachskurve quando a chuva chegou. Hamilton, que largou em 14º, venceu.",
      },
      {
        ano: 2019,
        tipo: "corrida",
        titulo: "Caos na chuva",
        texto:
          "Numa prova com várias batidas na última curva, Max Verstappen venceu e Vettel foi de último a segundo.",
      },
    ],
  },
  zandvoort: {
    resumo:
      "Entre as dunas do Mar do Norte, Zandvoort recebeu a F1 por décadas, saiu em 1985 e voltou em 2021 com curvas inclinadas.",
    voltas: 72,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O circuito foi inaugurado em 1948, aproveitando estradas abertas nas dunas durante a Segunda Guerra. O nome de John Hugenholtz, que dirigiu a pista por muitos anos, ficou ligado ao traçado.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "O primeiro GP da Holanda válido pelo Mundial foi em 1952. A prova seguiu, com poucas interrupções, até 1985, quando problemas financeiros tiraram a pista do calendário.",
      },
      {
        titulo: "A volta",
        texto:
          "Parte do terreno foi vendida e o traçado foi encurtado e refeito no fim dos anos 1980. Para o retorno, em 2021, duas curvas ganharam forte inclinação: a Hugenholtzbocht e a última curva, Arie Luyendykbocht.",
      },
    ],
    curvas: ["Tarzanbocht", "Hugenholtzbocht", "Scheivlak", "Hans Ernst Bocht", "Arie Luyendykbocht"],
    momentos: [
      {
        ano: 1967,
        tipo: "vitoria",
        titulo: "A estreia do Cosworth DFV",
        texto:
          "Jim Clark venceu com o Lotus 49 na primeira corrida do motor Ford Cosworth DFV, que dominaria a categoria por mais de uma década.",
      },
      {
        ano: 1973,
        tipo: "acidente",
        titulo: "Roger Williamson",
        texto:
          "O carro de Roger Williamson capotou e pegou fogo. David Purley parou e tentou sozinho salvar o colega, sem sucesso. O episódio expôs falhas graves no atendimento de pista.",
      },
      {
        ano: 1975,
        tipo: "vitoria",
        titulo: "A primeira de James Hunt",
        texto: "Com a pequena equipe Hesketh, James Hunt segurou Niki Lauda e venceu pela primeira vez.",
      },
      {
        ano: 1985,
        tipo: "vitoria",
        titulo: "A última de Lauda",
        texto: "Niki Lauda superou o companheiro Alain Prost e conquistou sua 25ª e última vitória.",
      },
      {
        ano: 2021,
        tipo: "vitoria",
        titulo: "Verstappen em casa",
        texto: "No retorno da prova, Max Verstappen venceu diante de arquibancadas tomadas pela cor laranja.",
      },
    ],
  },
  "red-bull-ring": {
    resumo:
      "Österreichring, A1-Ring e Red Bull Ring: três nomes e dois traçados para a pista das montanhas da Estíria.",
    voltas: 71,
    nomesAnteriores: ["Österreichring (1969–1995)", "A1-Ring (1996–2003)"],
    historia: [
      {
        titulo: "Origem",
        texto:
          "O Österreichring foi inaugurado em 1969 para substituir a pista improvisada no aeródromo de Zeltweg. Tinha quase 6 km de curvas longas e muito rápidas em subidas e descidas.",
      },
      {
        titulo: "Primeira fase",
        texto:
          "O GP da Áustria foi disputado ali de 1970 a 1987. A reta dos boxes estreita e as áreas de escape curtas acabaram tirando a pista do calendário depois de uma largada com vários acidentes em 1987.",
      },
      {
        titulo: "A1-Ring",
        texto:
          "Nos anos 1990 o traçado foi refeito por Hermann Tilke, encurtado para cerca de 4,3 km. A F1 voltou de 1997 a 2003.",
      },
      {
        titulo: "Red Bull Ring",
        texto:
          "A Red Bull comprou o circuito, que ficou anos fechado, e o reabriu em 2011. A F1 retornou em 2014. Em 2020 a pista abriu a temporada adiada pela pandemia e recebeu duas corridas seguidas.",
      },
    ],
    curvas: ["Niki Lauda Kurve", "Remus", "Schlossgold", "Rauch", "Würth", "Rindt", "Red Bull Mobile"],
    momentos: [
      {
        ano: 1975,
        tipo: "vitoria",
        titulo: "Brambilla vence e bate",
        texto:
          "Sob chuva forte, a prova foi encerrada antes da metade. Vittorio Brambilla conquistou sua única vitória e bateu o carro logo depois de cruzar a linha, comemorando.",
      },
      {
        ano: 1982,
        tipo: "corrida",
        titulo: "De Angelis por 0,05 s",
        texto: "Elio de Angelis segurou Keke Rosberg na última curva e venceu por cinco centésimos.",
      },
      {
        ano: 2002,
        tipo: "polemica",
        titulo: "A ordem da Ferrari",
        texto:
          "Rubens Barrichello liderou quase toda a prova e cedeu a vitória a Michael Schumacher a metros da linha, por ordem da equipe. O público vaiou e Schumacher colocou o brasileiro no degrau mais alto do pódio.",
      },
    ],
  },
  "gilles-villeneuve": {
    resumo:
      "Em uma ilha artificial no rio São Lourenço, a pista de Montreal mistura retas, chicanes e o Muro dos Campeões.",
    voltas: 70,
    nomesAnteriores: ["Circuit Île Notre-Dame (1978–1982)"],
    historia: [
      {
        titulo: "Origem",
        texto:
          "O circuito foi montado em 1978 sobre as vias da Île Notre-Dame, ilha artificial criada para a exposição mundial de 1967. Substituiu Mosport como sede do GP do Canadá.",
      },
      {
        titulo: "O nome",
        texto:
          "Gilles Villeneuve venceu a primeira corrida, em 1978, sua primeira vitória na F1. Depois de sua morte, em 1982, a pista recebeu seu nome.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "A prova não foi realizada em 1987 e em 2009, e ficou fora em 2020 e 2021 por causa da pandemia. Os boxes foram transferidos para a posição atual no fim dos anos 1980.",
      },
    ],
    curvas: ["Virage Senna", "Grampo (L'Épingle)", "Reta do Cassino", "Chicane final e Muro dos Campeões"],
    momentos: [
      {
        ano: 1978,
        tipo: "vitoria",
        titulo: "Villeneuve vence em casa",
        texto: "Na estreia do circuito, Gilles Villeneuve conquistou sua primeira vitória com a Ferrari.",
      },
      {
        ano: 1982,
        tipo: "acidente",
        titulo: "Riccardo Paletti",
        texto:
          "Na largada, o estreante Riccardo Paletti atingiu a Ferrari parada de Didier Pironi e morreu em decorrência dos ferimentos.",
      },
      {
        ano: 1999,
        tipo: "corrida",
        titulo: "O Muro dos Campeões",
        texto:
          "Damon Hill, Michael Schumacher e Jacques Villeneuve, três campeões mundiais, bateram no mesmo muro na saída da última chicane. O apelido ficou.",
      },
      {
        ano: 2007,
        tipo: "vitoria",
        titulo: "A primeira de Hamilton",
        texto:
          "Lewis Hamilton conquistou sua primeira vitória numa corrida marcada pelo violento acidente de Robert Kubica, que saiu praticamente ileso.",
      },
      {
        ano: 2011,
        tipo: "corrida",
        titulo: "A corrida mais longa",
        texto:
          "Com chuva e uma longa bandeira vermelha, a prova durou mais de quatro horas. Jenson Button chegou a ser o último e venceu ao passar Sebastian Vettel na última volta.",
      },
    ],
  },
  "albert-park": {
    resumo:
      "As vias de um parque em torno de um lago em Melbourne, sede do GP da Austrália desde 1996 e tradicional abertura de temporada.",
    voltas: 58,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O parque já havia recebido o GP da Austrália, fora do Mundial, nos anos 1950. Em 1996 Melbourne tirou a prova de Adelaide e montou um circuito temporário nas vias ao redor do lago.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "A pista abriu a temporada na maior parte dos anos desde 1996. Em 2020 o evento foi cancelado horas antes do primeiro treino, no início da pandemia, e só voltou em 2022.",
      },
      {
        titulo: "Reforma",
        texto:
          "Para o retorno, várias curvas foram alargadas e uma chicane foi eliminada, criando um longo trecho de aceleração na parte de trás do lago.",
      },
    ],
    momentos: [
      {
        ano: 1996,
        tipo: "corrida",
        titulo: "A estreia de Jacques Villeneuve",
        texto:
          "Em sua primeira corrida, Villeneuve fez a pole e liderou até um vazamento de óleo obrigá-lo a ceder a vitória a Damon Hill. Martin Brundle saiu ileso de uma capotagem na primeira volta.",
      },
      {
        ano: 2001,
        tipo: "acidente",
        titulo: "A morte de um fiscal",
        texto:
          "Uma roda solta após a colisão entre Jacques Villeneuve e Ralf Schumacher atingiu o fiscal Graham Beveridge, que morreu.",
      },
      {
        ano: 2009,
        tipo: "vitoria",
        titulo: "O conto de fadas da Brawn",
        texto:
          "A Brawn GP, formada semanas antes a partir da antiga Honda, fez dobradinha em sua primeira corrida, com Jenson Button e Rubens Barrichello.",
      },
    ],
  },
  "hermanos-rodriguez": {
    resumo:
      "A mais de 2.200 metros de altitude, na Cidade do México, a pista homenageia os irmãos Ricardo e Pedro Rodríguez.",
    voltas: 71,
    nomesAnteriores: ["Autódromo Magdalena Mixhuca"],
    historia: [
      {
        titulo: "Origem",
        texto:
          "O autódromo foi construído em 1959 no parque Magdalena Mixhuca. Em 1962 recebeu uma prova extracampeonato na qual Ricardo Rodríguez morreu durante os treinos.",
      },
      {
        titulo: "Três passagens",
        texto:
          "O GP do México fez parte do Mundial de 1963 a 1970, quando a multidão à beira da pista tornou a prova insegura. Voltou de 1986 a 1992 e retornou em 2015, com traçado reformado por Hermann Tilke.",
      },
      {
        titulo: "O traçado",
        texto:
          "A antiga Peraltada, uma curva inclinada longa e veloz, era a marca da pista. Na versão atual, os carros cortam por dentro do estádio Foro Sol antes de entrar na reta. O ar rarefeito reduz a pressão aerodinâmica e exige muito do resfriamento.",
      },
    ],
    curvas: ["Esses", "Estádio (Foro Sol)", "Peraltada (trecho final)"],
    momentos: [
      {
        ano: 1964,
        tipo: "corrida",
        titulo: "Título decidido na última volta",
        texto:
          "Três pilotos chegaram com chances. John Surtees foi campeão depois que Jim Clark teve problema no motor e Lorenzo Bandini cedeu a segunda posição ao companheiro.",
      },
      {
        ano: 1965,
        tipo: "vitoria",
        titulo: "A primeira vitória da Honda",
        texto: "Richie Ginther deu à Honda sua primeira vitória como construtora.",
      },
      {
        ano: 1990,
        tipo: "corrida",
        titulo: "Mansell por fora na Peraltada",
        texto: "Nigel Mansell ultrapassou Gerhard Berger pelo lado de fora da curva mais rápida da pista.",
      },
    ],
  },
  jacarepagua: {
    resumo:
      "O autódromo do Rio de Janeiro recebeu dez GPs do Brasil e foi demolido em 2012 para dar lugar ao Parque Olímpico.",
    destino: "Demolido em 2012",
    nomesAnteriores: ["Autódromo de Jacarepaguá"],
    historia: [
      {
        titulo: "Origem",
        texto:
          "O autódromo foi construído nos anos 1970 em um terreno plano na região de Jacarepaguá, na zona oeste do Rio. O traçado tinha duas retas longas e curvas de raio constante, sob forte calor.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Recebeu o GP do Brasil em 1978 e de 1981 a 1989, quase sempre abrindo a temporada. Em 1988 foi rebatizado em homenagem a Nelson Piquet. Em 1990 a prova voltou para Interlagos.",
      },
      {
        titulo: "O fim",
        texto:
          "Depois de receber outras categorias, a pista foi sendo reduzida e acabou demolida em 2012 para a construção do Parque Olímpico dos Jogos de 2016.",
      },
    ],
    momentos: [
      {
        ano: 1982,
        tipo: "polemica",
        titulo: "Piquet desmaia no pódio",
        texto:
          "Nelson Piquet venceu na pista e passou mal de exaustão no pódio. Semanas depois, ele e Keke Rosberg foram desclassificados por irregularidade no peso dos carros, e a vitória ficou com Alain Prost.",
      },
      {
        ano: 1989,
        tipo: "vitoria",
        titulo: "Mansell e o câmbio no volante",
        texto:
          "Em sua estreia pela Ferrari, Nigel Mansell venceu com o primeiro carro de câmbio semiautomático da F1, que mal havia completado distâncias de corrida nos testes.",
      },
    ],
  },
  "brands-hatch": {
    resumo:
      "Em um vale natural de Kent, Brands Hatch dividiu o GP da Grã-Bretanha com Silverstone entre 1964 e 1986.",
    historia: [
      {
        titulo: "Origem",
        texto:
          "O local começou como pista de terra para motos nos anos 1920. Foi asfaltado em 1950 e ganhou, em 1960, a extensão pela floresta que formou o circuito de Grande Prêmio.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Recebeu o GP da Grã-Bretanha nos anos pares de 1964 a 1986 e o GP da Europa em 1983 e 1985. Depois disso, a prova britânica ficou só em Silverstone.",
      },
      {
        titulo: "O traçado",
        texto:
          "A Paddock Hill Bend, uma curva cega em descida logo após a largada, é uma das mais respeitadas da Inglaterra. O anel curto, o Indy, funciona como um anfiteatro natural.",
      },
    ],
    curvas: ["Paddock Hill Bend", "Druids", "Graham Hill Bend", "Surtees", "Hawthorn", "Westfield", "Stirlings", "Clearways"],
    momentos: [
      {
        ano: 1968,
        tipo: "vitoria",
        titulo: "Jo Siffert e a equipe particular",
        texto:
          "Jo Siffert venceu com um Lotus inscrito pela equipe particular de Rob Walker, a última vitória de um time independente com carro comprado.",
      },
      {
        ano: 1976,
        tipo: "polemica",
        titulo: "Hunt vence e perde",
        texto:
          "James Hunt se envolveu em um acidente na largada, voltou para a relargada sob pressão do público e venceu. Meses depois foi desclassificado.",
      },
      {
        ano: 1985,
        tipo: "vitoria",
        titulo: "Mansell vence, Prost é campeão",
        texto:
          "No GP da Europa, Nigel Mansell conquistou sua primeira vitória e Alain Prost garantiu seu primeiro título.",
      },
      {
        ano: 1986,
        tipo: "acidente",
        titulo: "O fim da carreira de Laffite",
        texto:
          "Um acidente múltiplo na largada causou fraturas nas pernas de Jacques Laffite e encerrou sua carreira na F1. Foi a última corrida do Mundial em Brands Hatch.",
      },
    ],
  },
  "watkins-glen": {
    resumo:
      "No interior do estado de Nova York, Watkins Glen foi a casa do GP dos Estados Unidos por vinte temporadas seguidas.",
    historia: [
      {
        titulo: "Origem",
        texto:
          "As corridas começaram em 1948 pelas ruas e estradas do vilarejo. Depois de acidentes com o público, a prova mudou de lugar e, em 1956, ganhou um circuito permanente.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Recebeu o GP dos Estados Unidos de 1961 a 1980, quase sempre no outono, encerrando a temporada. Em 1971 a pista foi alongada com um trecho novo conhecido como The Boot.",
      },
      {
        titulo: "A saída",
        texto:
          "Dificuldades financeiras e exigências de segurança não atendidas tiraram a prova do calendário após 1980. A pista continua ativa em outras categorias.",
      },
    ],
    curvas: ["The Esses", "The Boot", "The Loop"],
    momentos: [
      {
        ano: 1961,
        tipo: "vitoria",
        titulo: "A primeira da Team Lotus",
        texto: "Innes Ireland venceu a primeira prova do Mundial em Watkins Glen e deu à equipe de fábrica da Lotus sua primeira vitória.",
      },
      {
        ano: 1973,
        tipo: "acidente",
        titulo: "François Cevert",
        texto:
          "François Cevert morreu em um acidente nos Esses durante a classificação. Jackie Stewart, seu companheiro e já campeão, desistiu de disputar aquela que seria sua última corrida.",
      },
      {
        ano: 1974,
        tipo: "corrida",
        titulo: "Fittipaldi bicampeão",
        texto:
          "Emerson Fittipaldi garantiu seu segundo título com um quarto lugar. A corrida foi marcada pela morte de Helmuth Koinigg.",
      },
    ],
  },
  kyalami: {
    resumo:
      "No planalto próximo a Joanesburgo, Kyalami recebeu vinte GPs da África do Sul em dois traçados diferentes.",
    historia: [
      {
        titulo: "Origem",
        texto:
          "A pista foi aberta em 1961. A altitude elevada reduzia a potência dos motores aspirados e favorecia os turbos nos anos 1980. A reta principal em descida era uma das mais rápidas do campeonato.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Recebeu o GP da África do Sul de 1967 a 1985, com exceção de 1981, quando a corrida não valeu para o campeonato. A pressão internacional contra o apartheid afastou a categoria depois de 1985.",
      },
      {
        titulo: "O retorno",
        texto:
          "A F1 voltou em 1992 e 1993 a um traçado quase totalmente novo, construído ao lado do original. Desde então a pista foi reformada outra vez, mas não voltou ao Mundial.",
      },
    ],
    curvas: ["Crowthorne", "Barbeque", "Jukskei Sweep", "Sunset", "Clubhouse", "Leeukop"],
    momentos: [
      {
        ano: 1968,
        tipo: "vitoria",
        titulo: "A última de Jim Clark",
        texto: "Jim Clark venceu pela 25ª vez, superando o recorde de Fangio. Foi sua última vitória: ele morreu três meses depois.",
      },
      {
        ano: 1977,
        tipo: "acidente",
        titulo: "Tom Pryce e o fiscal",
        texto:
          "Um fiscal atravessava a pista para apagar um princípio de incêndio quando foi atingido pelo carro de Tom Pryce. O fiscal, Frederik Jansen van Vuuren, e o piloto morreram.",
      },
      {
        ano: 1982,
        tipo: "polemica",
        titulo: "A greve dos pilotos",
        texto:
          "Contrários a cláusulas da nova superlicença, os pilotos se trancaram em um hotel antes dos treinos. A corrida aconteceu depois de um acordo provisório.",
      },
      {
        ano: 1983,
        tipo: "corrida",
        titulo: "Piquet campeão",
        texto: "Na última etapa do ano, Nelson Piquet garantiu o bicampeonato, o primeiro título de um carro com motor turbo.",
      },
    ],
  },
  "paul-ricard": {
    resumo:
      "Construído por um magnata das bebidas no sul da França, Paul Ricard foi referência de segurança em 1970 e virou pista de testes de alta tecnologia.",
    historia: [
      {
        titulo: "Origem",
        texto:
          "O empresário Paul Ricard financiou a construção do circuito em Le Castellet, inaugurado em 1970. Com instalações modernas, áreas de escape amplas e clima seco, logo se tornou o local preferido para testes.",
      },
      {
        titulo: "Primeira fase",
        texto:
          "Recebeu o GP da França pela primeira vez em 1971. Depois da morte de Elio de Angelis em um teste, em 1986, a F1 passou a usar uma versão curta, que cortava a pista antes da longa reta Mistral, até 1990.",
      },
      {
        titulo: "Pista de testes e retorno",
        texto:
          "Vendido em 1999, o circuito foi transformado em um centro de testes, com as faixas abrasivas azuis e vermelhas no lugar de caixas de brita. O GP da França voltou a ser disputado ali de 2018 a 2022.",
      },
    ],
    curvas: ["Reta Mistral", "Signes", "Beausset"],
    momentos: [
      {
        ano: 1990,
        tipo: "corrida",
        titulo: "A Leyton House quase vence",
        texto:
          "Ivan Capelli liderou a maior parte da prova com um carro que nem havia se classificado na etapa anterior. Alain Prost o ultrapassou a três voltas do fim.",
      },
    ],
  },
  reims: {
    resumo:
      "Um triângulo de estradas entre plantações de Champagne, famoso pelas disputas no vácuo e pelas tribunas que ainda estão de pé.",
    destino: "Fechado em 1972. As tribunas e os boxes foram preservados à beira da estrada.",
    historia: [
      {
        titulo: "Origem",
        texto:
          "As corridas em Reims-Gueux começaram em 1926, em estradas públicas a oeste de Reims. Eram três trechos longos ligados por curvas fechadas, o que produzia pelotões compactos e médias muito altas.",
      },
      {
        titulo: "Na Fórmula 1",
        texto:
          "Recebeu o GP da França onze vezes entre 1950 e 1966. No início dos anos 1950 o traçado foi alterado para deixar de passar por dentro do vilarejo de Gueux.",
      },
      {
        titulo: "O fim",
        texto:
          "Sem recursos para se manter, o circuito encerrou as atividades em 1972. As estradas voltaram ao tráfego normal.",
      },
    ],
    curvas: ["Gueux", "Muizon", "Thillois"],
    momentos: [
      {
        ano: 1953,
        tipo: "corrida",
        titulo: "Hawthorn contra Fangio",
        texto:
          "Mike Hawthorn e Juan Manuel Fangio trocaram de posição durante dezenas de voltas. O inglês venceu por um segundo, sua primeira vitória.",
      },
      {
        ano: 1954,
        tipo: "vitoria",
        titulo: "A volta da Mercedes",
        texto: "A Mercedes estreou o W196 com dobradinha de Fangio e Karl Kling.",
      },
      {
        ano: 1958,
        tipo: "acidente",
        titulo: "Luigi Musso",
        texto:
          "Luigi Musso morreu após sair da pista perseguindo Hawthorn. A corrida foi também a última de Fangio na F1.",
      },
      {
        ano: 1961,
        tipo: "vitoria",
        titulo: "Baghetti vence na estreia",
        texto: "Giancarlo Baghetti venceu em sua primeira corrida válida pelo Mundial, por um décimo de segundo.",
      },
    ],
  },
  "barcelona-catalunya": {
    resumo:
      "Inaugurado em 1991 em Montmeló, é a pista que as equipes melhor conhecem, por anos de testes de pré-temporada.",
    voltas: 66,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O circuito foi construído como parte dos investimentos da Catalunha na época dos Jogos Olímpicos de 1992 e recebeu a F1 já em 1991, no ano da inauguração.",
      },
      {
        titulo: "Mudanças",
        texto:
          "Uma chicane foi incluída antes da última curva em 2007 e retirada em 2023, quando a F1 voltou a usar as duas curvas rápidas finais.",
      },
      {
        titulo: "Importância",
        texto:
          "Por combinar curvas de alta, média e baixa velocidade, virou o padrão para avaliar carros. Durante anos concentrou os testes de inverno.",
      },
    ],
    curvas: ["Elf", "Renault", "Repsol", "Seat", "Campsa", "La Caixa", "Banc Sabadell", "New Holland"],
    momentos: [
      {
        ano: 1991,
        tipo: "corrida",
        titulo: "Mansell e Senna lado a lado",
        texto: "Nigel Mansell e Ayrton Senna desceram a reta roda a roda, soltando faíscas, na primeira corrida da pista.",
      },
      {
        ano: 1996,
        tipo: "vitoria",
        titulo: "Schumacher sob o dilúvio",
        texto: "Michael Schumacher conquistou sua primeira vitória pela Ferrari sob chuva torrencial.",
      },
      {
        ano: 2012,
        tipo: "vitoria",
        titulo: "A vitória de Maldonado",
        texto: "Pastor Maldonado segurou Fernando Alonso e venceu pela Williams, sua única vitória na categoria.",
      },
      {
        ano: 2016,
        tipo: "vitoria",
        titulo: "Verstappen aos 18 anos",
        texto:
          "Em sua primeira corrida pela Red Bull, Max Verstappen venceu depois que as duas Mercedes se tocaram na primeira volta. Tornou-se o mais jovem vencedor da história.",
      },
    ],
  },
  hungaroring: {
    resumo:
      "A primeira pista da F1 atrás da Cortina de Ferro, construída em oito meses perto de Budapeste.",
    voltas: 70,
    historia: [
      {
        titulo: "Origem",
        texto:
          "O circuito foi construído em cerca de oito meses em um vale próximo a Budapeste e recebeu, em 1986, o primeiro GP do Mundial disputado em um país do bloco socialista.",
      },
      {
        titulo: "O traçado",
        texto:
          "Estreito e sinuoso, é comparado a um kartódromo ampliado. Uma chicane foi eliminada em 1989 e a reta principal foi alongada em 2003 para facilitar ultrapassagens.",
      },
      {
        titulo: "Na Fórmula 1",
        texto: "É uma das poucas pistas que nunca saíram do calendário desde a estreia.",
      },
    ],
    momentos: [
      {
        ano: 1986,
        tipo: "corrida",
        titulo: "Piquet por fora de Senna",
        texto: "Nelson Piquet ultrapassou Ayrton Senna por fora na primeira curva, com o carro atravessado.",
      },
      {
        ano: 1989,
        tipo: "vitoria",
        titulo: "Mansell do 12º lugar",
        texto: "Nigel Mansell largou em 12º em uma pista onde quase não se ultrapassa e venceu.",
      },
      {
        ano: 2003,
        tipo: "vitoria",
        titulo: "A primeira de Alonso",
        texto: "Fernando Alonso venceu pela primeira vez e se tornou, na época, o mais jovem vencedor da história.",
      },
      {
        ano: 2006,
        tipo: "vitoria",
        titulo: "Button do 14º lugar",
        texto: "No primeiro GP da Hungria com chuva, Jenson Button conquistou sua primeira vitória.",
      },
    ],
  },
};
