import { addDe } from "./i18n.mjs";
// Content shared by several pages, written in European Portuguese first, then English.

export const SERVICES = [
  {
    id: "private-dinners",
    pt: ["Jantares privados", "Um menu escrito para uma mesa, cozinhado e servido na sua casa: alguns pratos elegantes a dois, ou um menu mais longo para uma celebração com amigos ou colegas. Os pratos chegam uns a seguir aos outros, ou para partilhar, numa noite mais descontraída."],
    en: ["Private dinners", "A menu written for one table, cooked and served in your home: a few elegant courses for two, or a longer menu for a celebration with friends or colleagues. Courses arrive one after another, or as sharing plates for a more relaxed evening."],
    img: "gallery-05",
  },
  {
    id: "brunch",
    pt: ["Pequeno-almoço & brunch", "Um pequeno-almoço privado e descontraído na sua casa ou villa, ao seu ritmo, ou um brunch generoso com pratos doces e salgados. Sumo, água, chá e café estão incluídos."],
    en: ["Breakfast & brunch", "A relaxed private breakfast in your home or villa, timed to your morning, or a generous brunch with sweet and savoury dishes. Juice, water, tea and coffee are included."],
    img: "gallery-14",
  },
  {
    id: "sharing",
    pt: ["Partilha ao estilo familiar & buffets", "Travessas generosas postas na mesa para todos partilharem, ou um buffet onde os convidados se servem. Ideal para grupos maiores, com o mesmo cuidado de um jantar privado."],
    en: ["Family-style sharing & buffets", "Generous platters set on the table for everyone to share, or a buffet where guests help themselves. Ideal for larger groups, with the same care as a private dinner."],
    img: "service-band-1",
  },
  {
    id: "finger-food",
    pt: ["Finger food & coffee breaks", "Pequenos pratos variados para partilhar em celebrações. Para reuniões, workshops ou manhãs junto à piscina, um coffee break com pastelaria, salgados, fruta e bebidas quentes."],
    en: ["Finger food & coffee breaks", "Small, varied dishes to share at celebrations. For meetings, workshops or mornings by the pool, a coffee break with pastries, savoury bites, fruit and hot drinks."],
    img: "gallery-16",
  },
  {
    id: "villa-stays",
    pt: ["Estadias de vários dias em villa", "Pequeno-almoço, almoço, brunch e jantar ao longo de vários dias, planeados como uma sequência, com noites temáticas pelo caminho. Também cozinho como chef pessoal para famílias durante períodos mais longos."],
    en: ["Multi-day villa stays", "Breakfast, lunch, brunch and dinner across several days, planned as one sequence, with themed evenings along the way. I also cook as a personal chef for households over a longer period."],
    img: "gallery-29",
  },
];

export const MENUS = [
  {
    id: "menu-mediterranean",
    word: "SAL",
    img: "menu-octopus",
    pt: {
      name: "Mediterrânico Moderno",
      text: "Pratos frescos, sazonais e vibrantes, inspirados na vida junto ao mar.",
      dishes: ["Polvo grelhado com salada de batata e pico de gallo", "Tagliatelle de cogumelos com trufa", "Salmão grelhado com legumes da época", "Corvina com risotto de lima e coulis de pimento"],
      alt: "Polvo grelhado com batatas, molho de pimento vermelho e malagueta fresca",
    },
    en: {
      name: "Modern Mediterranean",
      text: "Fresh, seasonal and vibrant dishes inspired by coastal living.",
      dishes: ["Grilled octopus with potato salad and pico de gallo", "Truffle mushroom tagliatelle", "Grilled salmon with seasonal vegetables", "Corvina with lime risotto and pepper coulis"],
      alt: "Grilled octopus with potatoes, red pepper sauce and fresh chilli",
    },
  },
  {
    id: "menu-portuguese",
    word: "TERRA",
    img: "menu-black-rice",
    pt: {
      name: "Português Contemporâneo",
      text: "Sabores tradicionais portugueses reinventados com elegância e simplicidade.",
      dishes: ["Camarão ao alho", "Pratos de bacalhau", "Arroz de marisco", "Arroz negro com camarão e robalo", "Frango piri-piri"],
      alt: "Arroz negro com camarão, robalo, malagueta e pontos de aioli",
    },
    en: {
      name: "Contemporary Portuguese",
      text: "Traditional Portuguese flavours reimagined with elegance and simplicity.",
      dishes: ["Garlic prawns", "Bacalhau dishes", "Portuguese seafood rice", "Black rice with prawns and sea bass", "Piri-piri chicken"],
      alt: "Black rice with prawns, sea bass, chilli and dots of aioli",
    },
  },
  {
    id: "menu-grill",
    word: "BRASA",
    img: "dish-grill",
    pt: {
      name: "Grelha Privada",
      text: "Cozinha na brasa para encontros descontraídos e longas noites de verão.",
      dishes: ["T-bone", "Camarão tigre grelhado", "Frango piri-piri", "Robalo grelhado"],
      alt: "Bife fatiado com puré de ervas e um croquete",
    },
    en: {
      name: "Private Grill",
      text: "Live-fire cooking for relaxed gatherings and long summer evenings.",
      dishes: ["T-bone steak", "Grilled tiger prawns", "Piri-piri chicken", "Grilled sea bass"],
      alt: "Sliced steak with herb purée and a croquette",
    },
  },
  {
    id: "menu-afro-fusion",
    word: "RAIZ",
    img: "dish-afrofusion",
    pt: {
      name: "Afro-Fusion",
      text: "Sabores e memórias angolanas, cozinhados com um toque mediterrânico contemporâneo. Moamba, dendém, gindungo, mandioca e banana-pão, combinados com produtos do Algarve. Não uma cópia dos pratos tradicionais, mas os seus sabores e memórias na sua mesa.",
      dishes: ["Vieiras com moamba e dendém", "Croquetes de mandioca", "Arroz jollof", "Pratos de banana-pão", "Peixe com puré de feijão com óleo de palma"],
      alt: "Carne estufada sobre um puré cremoso com um molho escuro",
    },
    en: {
      name: "Afro-Fusion",
      text: "Angolan flavours and memories, cooked with a contemporary Mediterranean hand. Moamba, dendém, gindungo, cassava and plantain, combined with Algarve produce. Not a copy of traditional dishes, but their flavours and memories on your table.",
      dishes: ["Scallops with moamba and dendém", "Cassava croquettes", "Jollof rice", "Plantain dishes", "Fish with a palm-oil bean purée"],
      alt: "Slow-braised meat on a creamy purée with a dark sauce",
    },
  },
  {
    id: "menu-sushi",
    word: "UMAMI",
    img: null,
    pt: {
      name: "Sushi",
      text: "Rolos, nigiri e sashimi, preparados na hora na sua cozinha e servidos para partilhar.",
      dishes: ["Rolos maki e uramaki", "Nigiri", "Sashimi", "Travessas de sushi para partilhar"],
    },
    en: {
      name: "Sushi",
      text: "Rolls, nigiri and sashimi, prepared fresh in your kitchen and served to share.",
      dishes: ["Maki and uramaki rolls", "Nigiri", "Sashimi", "Sushi platters for sharing"],
    },
  },
];

export const SIGNATURES = {
  pt: [
    "Vieiras com moamba de dendém e chips de banana-pão",
    "Moamba de camarão",
    "Filet mignon com puré de mandioca e demi-glace",
    "Risotto de espinafres com molho de pimento assado e bacalhau a baixa temperatura",
    "Robalo com risotto envolto em nori",
  ],
  en: [
    "Scallops with palm-oil moamba and plantain chips",
    "Prawn moamba",
    "Filet mignon with cassava purée and demi-glace",
    "Spinach risotto with roasted pepper sauce and low-temperature cod",
    "Sea bass with risotto wrapped in nori",
  ],
};

export const REVIEWS = [
  {
    quote: "I may have just found the best private chef experience with Jaquelina and her amazing team! From the communication pre-event to the actual brunch day and thereafter, the service was beyond fantastic. The food was also delicious and the personal touches were highly appreciated.",
    name: "Lea B.",
    pt: "Brunch",
    en: "Brunch",
  },
  {
    quote: "The food was delicious, and the entire experience was relaxed, enjoyable, and truly special.",
    name: "Lianne V. D. F.",
    pt: "Jantar privado",
    en: "Private dinner",
  },
  {
    quote: "The food was beautifully prepared, thoughtfully composed and absolutely delicious.",
    name: "Susanne L.",
    pt: "Brunch em família para 12",
    en: "Family brunch for 12",
  },
  {
    quote: "The food was 10/10, every dish was full of flavour.",
    name: "Yasmin B.",
    pt: "Brunch de aniversário",
    en: "Birthday brunch",
  },
];

// "Travessia": a three-course dinner with Jaque, photographed in December 2026.
export const TRAVESSIA = {
  pt: {
    name: "Travessia",
    eyebrow: "Um jantar com a Jaque",
    title: "Travessia, <em>um jantar em três tempos</em>",
    lead: "Uma viagem à mesa, do mar do Algarve à mandioca de Angola, com um final doce de frutos vermelhos. Três pratos que contam de onde venho e onde cozinho hoje.",
  },
  en: {
    name: "Travessia (The Crossing)",
    eyebrow: "A dinner with Jaque",
    title: "Travessia, <em>a dinner in three courses</em>",
    lead: "A journey at the table, from the Algarve sea to the cassava of Angola, closing sweetly with red berries. Three plates that tell where I come from and where I cook today.",
  },
  courses: [
    {
      img: "travessia-entrada",
      pt: {
        course: "Entrada",
        name: "Maré",
        sub: "Pão de leite, camarão e bisque",
        text: "Pão de leite acabado de sair do forno, dourado e macio, coroado com camarão envolto num creme delicado, um anel de cebola roxa em pickle e cebolinho. Assenta num bisque de camarão aveludado, para molhar até à última migalha.",
        alt: "Pão de leite dourado com camarão, cebola roxa em pickle e cebolinho, sobre bisque de camarão numa taça branca",
      },
      en: {
        course: "Starter",
        name: "Tide",
        sub: "Milk bread, prawns and bisque",
        text: "Milk bread straight from the oven, golden and soft, crowned with prawns folded into a delicate cream, a ring of pickled red onion and chives. It rests on a velvety prawn bisque, made for dipping down to the last crumb.",
        alt: "Golden milk bread topped with prawns, pickled red onion and chives, on prawn bisque in a white bowl",
      },
    },
    {
      img: "travessia-principal",
      pt: {
        course: "Prato principal",
        name: "Fogo lento",
        sub: "Costela, puré de mandioca e vinagrete",
        text: "Costela cozinhada lentamente até se soltar do osso, lacada no seu próprio molho. Ao lado, um puré de mandioca sedoso e amanteigado, vinagrete fresco de tomate e cebola e uma farofa crocante. Conforto de casa, com rigor de cozinha profissional.",
        alt: "Costela lacada com puré de mandioca, vinagrete de tomate e farofa num prato cinzento",
      },
      en: {
        course: "Main course",
        name: "Slow fire",
        sub: "Short rib, cassava purée and vinaigrette",
        text: "Short rib cooked slowly until it falls from the bone, glazed in its own sauce. Alongside, a silky, buttery cassava purée, a fresh tomato and onion vinaigrette and a crisp farofa. The comfort of home, with the precision of a professional kitchen.",
        alt: "Glazed short rib with cassava purée, tomato vinaigrette and farofa on a grey plate",
      },
    },
    {
      img: "travessia-sobremesa",
      pt: {
        course: "Sobremesa",
        name: "Rubi",
        sub: "Cheesecake de frutos vermelhos",
        text: "Cheesecake cremoso sobre uma base amanteigada, coberto com um coulis brilhante de frutos vermelhos, framboesas e mirtilos frescos e um véu de açúcar em pó. Uma pincelada de frutos vermelhos no prato fecha a noite.",
        alt: "Cheesecake com coulis de frutos vermelhos, framboesas e mirtilos frescos, com uma pincelada vermelha no prato",
      },
      en: {
        course: "Dessert",
        name: "Ruby",
        sub: "Red berry cheesecake",
        text: "Creamy cheesecake on a buttery base, topped with a glossy red berry coulis, fresh raspberries and blueberries and a veil of icing sugar. A brushstroke of red berries across the plate closes the evening.",
        alt: "Cheesecake with red berry coulis, fresh raspberries and blueberries, with a red brushstroke on the plate",
      },
    },
  ],
};

export const GALLERY = [
  ["travessia-entrada-2", "Pão de leite com camarão e bisque, visto de perto", "Milk bread with prawns and bisque, seen up close"],
  ["travessia-principal-2", "Costela lacada com puré de mandioca, vinagrete e farofa", "Glazed short rib with cassava purée, vinaigrette and farofa"],
  ["travessia-sobremesa-2", "Cheesecake de frutos vermelhos com framboesas e mirtilos", "Red berry cheesecake with raspberries and blueberries"],
  ["menu-octopus", "Polvo grelhado com batatas, molho de pimento vermelho e malagueta fresca", "Grilled octopus with potatoes, red pepper sauce and fresh chilli"],
  ["gallery-22", "Burrata com tomate e focaccia em taças brancas", "Burrata with tomato and focaccia in white bowls"],
  ["gallery-30", "Arroz negro com camarão e robalo, servido à mesa", "Black rice with prawns and sea bass, served at the table"],
  ["gallery-05", "Um lugar posto ao fim da tarde, com um menu impresso", "A place setting in the late afternoon, with a printed menu"],
  ["gallery-07", "Ostras com malagueta e flores comestíveis", "Oysters with chilli and edible flowers"],
  ["gallery-13", "Bife fatiado, caudas de lagosta e espargos com gratinados", "Sliced steak, lobster tails and asparagus with gratins"],
  ["gallery-31", "Rigatoni com ragù, burrata e agrião fresco", "Rigatoni with ragù, burrata and fresh watercress"],
  ["dish-portuguese", "Peixe marinado com malagueta, abacate e um molho dourado de azeite", "Marinated fish with chilli, avocado and a golden olive-oil sauce"],
  ["gallery-15", "Uma travessa redonda de legumes frescos à volta de húmus e grão-de-bico assado", "A round platter of fresh vegetables around hummus and roasted chickpeas"],
  ["gallery-03", "A Chefe Jaquelina a empratar numa bancada de cozinha", "Chef Jaquelina plating at a kitchen counter"],
  ["gallery-11", "Bolo de morango com natas sobre coulis vermelho", "Strawberry cake with cream on a red coulis"],
  ["gallery-02", "Uma tábua para partilhar com salmão fumado, ovos, feta e pepino", "A sharing board with smoked salmon, eggs, feta and cucumber"],
  ["gallery-16", "Croquetes dourados sobre pedras pretas", "Golden croquettes on black stones"],
  ["gallery-24", "Taças de massa fresca com ervas", "Bowls of fresh pasta with herbs"],
  ["gallery-29", "Uma mesa posta para o jantar com vista sobre o Algarve", "A table set for dinner overlooking the Algarve"],
  ["gallery-08", "Bolo com frutos vermelhos e natas numa taça branca", "Cake with red berries and cream in a white bowl"],
  ["gallery-09", "Ovos Benedict com molho holandês e ervas", "Eggs Benedict with hollandaise and herbs"],
  ["gallery-12", "Uma tábua de enchidos e queijos", "A board of cured meats and cheeses"],
  ["gallery-19", "Sobremesas empratadas em pratos recortados", "Plated desserts on scalloped plates"],
  ["gallery-23", "Um prato de peixe com um molho leve e ervas frescas", "A fish dish with a light sauce and fresh herbs"],
  ["gallery-06", "A Chefe Jaquelina a preparar uma mesa numa villa", "Chef Jaquelina setting up a table in a villa"],
  ["gallery-14", "Uma mesa de brunch com pastelaria, fruta e sumo de laranja natural", "A brunch table with pastries, fruit and fresh orange juice"],
  ["gallery-21", "Travessas de fruta e taças de iogurte numa mesa de brunch", "Fruit platters and yoghurt bowls on a brunch table"],
  ["gallery-04", "Tostas com tártaro de salmão e abacate", "Toasts with salmon tartare and avocado"],
  ["gallery-10", "Taças de massa prontas a servir", "Bowls of pasta ready to serve"],
  ["gallery-17", "Croquetes numa tábua de madeira num terraço", "Croquettes on a wooden board on a terrace"],
  ["gallery-20", "Um pão recheado com um molho e limão", "A filled bread roll with a sauce and lemon"],
  ["gallery-25", "Um buffet com caprese, fruta e pastelaria", "A buffet with caprese, fruit and pastries"],
  ["gallery-26", "Uma mesa de buffet comprida com muitos pratos pequenos", "A long buffet table with many small dishes"],
  ["gallery-18", "A Chefe Jaquelina a trabalhar na cozinha de uma villa", "Chef Jaquelina working in a villa kitchen"],
  ["gallery-27", "Um buffet com saladas, molhos e legumes frescos", "A buffet with salads, dips and fresh vegetables"],
  ["gallery-01", "Um pequeno-almoço com muffins, granola e fruta", "A breakfast with muffins, granola and fruit"],
  ["gallery-28", "Um buffet montado numa villa com réchauds", "A buffet set up in a villa with chafing dishes"],
  ["travessia-entrada-3", "Pão de leite com camarão, visto de cima", "Milk bread with prawns, seen from above"],
  ["travessia-principal-3", "Costela com puré de mandioca e vinagrete, a sair para a mesa", "Short rib with cassava purée and vinaigrette, on its way to the table"],
  ["travessia-sobremesa-3", "Cheesecake de frutos vermelhos, vista de lado", "Red berry cheesecake, side view"],
];

export const FAQ = [
  {
    pt: ["Quanto custa um chef privado no Algarve?", "Cada experiência é orçamentada individualmente. O preço depende do número de convidados, do local, do menu e do estilo de serviço. Envie-me a data e alguns detalhes e eu envio-lhe uma proposta de menu com um orçamento claro."],
    en: ["How much does a private chef cost in the Algarve?", "Every experience is quoted individually. The price depends on the number of guests, the location, the menu and the style of service. Send me your date and a few details, and I will send you a menu proposal with a clear quote."],
  },
  {
    pt: ["Para quantos convidados pode cozinhar?", "De dois até vinte convidados. Para grupos maiores, fale comigo: trabalho com assistentes quando a dimensão da reserva o exige."],
    en: ["How many guests can you cook for?", "From two guests up to twenty. For larger groups, ask me: I work with assistants when the size of the booking needs them."],
  },
  {
    pt: ["O que está incluído?", "Um menu escrito para a sua ocasião, planeamento do menu, compras e seleção de produtos, ingredientes salvo acordo em contrário, preparação, confeção e finalização no local, restrições alimentares tidas em conta, serviço empratado, de partilha ou buffet conforme combinado, a minha própria loiça quando adequado, assistentes quando a reserva o exige e a sua cozinha deixada limpa e arrumada."],
    en: ["What is included?", "A menu written for your occasion, menu planning, shopping and sourcing, ingredients unless we agree otherwise, preparation, cooking and finishing on site, dietary requirements taken into account, plated, sharing or buffet service as agreed, my own tableware where suitable, assistants when the booking needs them, and your kitchen left clean and organised."],
  },
  {
    pt: ["Cobra deslocação?", "Sim. A deslocação é calculada para cada reserva, consoante a distância até à sua casa ou villa."],
    en: ["Do you charge for travel?", "Yes. Travel is calculated for each booking, depending on the distance to your home or villa."],
  },
  {
    pt: ["As bebidas estão incluídas?", "Sumo, água, chá e café estão incluídos no brunch. Nos outros serviços, as bebidas ficam normalmente a seu cargo. Se preferir que seja eu a tratar delas, posso incluí-las na proposta."],
    en: ["Are drinks included?", "Juice, water, tea and coffee are included with brunch. For other services, drinks are normally arranged by you. If you would like me to organise them, I can add them to the proposal."],
  },
  {
    pt: ["Leva pratos, copos e peças de serviço?", "Normalmente levo e trabalho com a minha própria loiça e peças de serviço, porque as conheço bem e me ajudam a manter a apresentação do meu trabalho. A sua loiça pode ser usada quando se adequar ao menu. Qualquer aluguer é combinado com antecedência."],
    en: ["Do you bring plates, glasses and serving pieces?", "I normally bring and work with my own tableware and service pieces, because I know them well and they help me keep the presentation of my work. Your own tableware can be used when it suits the menu. Any rentals are agreed in advance."],
  },
  {
    pt: ["De que precisa na minha cozinha?", "Uma cozinha limpa e a funcionar, com eletricidade, água, frigorífico e o equipamento principal para o menu combinado. Numa casa que ainda não conheço, posso pedir algumas fotografias da cozinha ou uma breve visita prévia. Limitações importantes devem ser conhecidas antes de a reserva ser confirmada."],
    en: ["What do you need from my kitchen?", "A clean, working kitchen with electricity, water, a fridge and the main cooking equipment for the agreed menu. For a home I do not know yet, I may ask for a few photos of the kitchen or a short visit in advance. Important limitations should be known before the booking is confirmed."],
  },
  {
    pt: ["Pode cozinhar para alergias e dietas especiais?", "Sim. Pergunto sempre por restrições alimentares, intolerâncias e alergias; por favor, indique-as claramente com antecedência. Os menus podem ser adaptados a dietas vegetarianas, veganas, sem glúten, sem lactose, halal e menus infantis. Quando está em causa uma alergia grave, analiso consigo as condições da cozinha e o risco de contaminação cruzada antes de confirmar o que pode ser servido com segurança."],
    en: ["Can you cook for allergies and special diets?", "Yes. I always ask about dietary restrictions, intolerances and allergies, and please tell me clearly in advance. Menus can be adapted for vegetarian, vegan, gluten-free, lactose-free and halal diets, and for children. Where a serious allergy is involved, I discuss the kitchen conditions and the risk of cross-contact with you before confirming what can safely be served."],
  },
  {
    pt: ["Com quanta antecedência devo reservar?", "O mais cedo possível, sobretudo na época alta e para grupos maiores. Pedidos de última hora podem por vezes ser aceites, consoante a disponibilidade."],
    en: ["How far in advance should I book?", "As early as possible, especially in high season and for larger groups. Last-minute requests can sometimes be accepted, depending on availability."],
  },
  {
    pt: ["Como garanto a data?", "Quando estiver satisfeito com o menu e o orçamento, um sinal de 50% garante a reserva. O restante é pago antes do serviço."],
    en: ["How do I secure the date?", "Once you are happy with the menu and the quote, a 50% deposit secures the booking. The balance is paid before the service."],
  },
  {
    pt: ["E se precisar de cancelar ou o número de convidados mudar?", "Se os seus planos mudarem, avise-me o mais cedo possível. A devolução do sinal de 50% depende do momento do cancelamento, podendo ser retida uma taxa de cancelamento. As condições exatas constam do seu orçamento. Alterações de data dependem da disponibilidade. O número final de convidados é confirmado 7 dias antes do serviço. Aumentos posteriores dependem da disponibilidade e podem ter custo adicional. Se o número diminuir depois da confirmação final, o preço acordado mantém-se."],
    en: ["What if I need to cancel, or the number of guests changes?", "If your plans change, please let me know as early as possible. Whether the 50% deposit is refunded depends on when you cancel, and a cancellation fee may be retained. The exact terms are set out in your quote. Date changes depend on availability. The final number of guests is confirmed 7 days before the service. Later increases depend on availability and may cost extra. If the number goes down after the final confirmation, the agreed price stays the same."],
  },
  {
    pt: ["Cozinha durante vários dias nas férias?", "Sim. As estadias de vários dias são planeadas como um pacote à medida e podem incluir pequeno-almoço, almoço, brunch e jantar, também almoço e jantar no mesmo dia. O orçamento depende do número de dias, refeições e convidados."],
    en: ["Do you cook over several days during a holiday?", "Yes. Multi-day stays are planned as a tailored package and can include breakfast, lunch, brunch and dinner, also lunch and dinner on the same day. The quote depends on the number of days, meals and guests."],
  },
  {
    pt: ["Onde cozinha?", "Em todo o Algarve, incluindo Lagos, Portimão, Ferragudo, Carvoeiro, Lagoa, Albufeira, Vilamoura, Quarteira, Almancil, Vale do Lobo, Quinta do Lago, Loulé, Faro e Tavira. A pedido, cozinho também em qualquer outro ponto de Portugal, incluindo Lisboa."],
    en: ["Where do you cook?", "Across the Algarve, including Lagos, Portimão, Ferragudo, Carvoeiro, Lagoa, Albufeira, Vilamoura, Quarteira, Almancil, Vale do Lobo, Quinta do Lago, Loulé, Faro and Tavira. On request I also cook anywhere else in Portugal, including Lisbon."],
  },
  {
    pt: ["Pode cozinhar num iate ou na praia?", "Sim, em reservas selecionadas. Cozinhar a bordo é planeado com cuidado, tendo em conta a cozinha mais pequena, o armazenamento e as condições de serviço. Um jantar na praia ao pôr do sol é feito num local verificado com antecedência."],
    en: ["Can you cook on a yacht or on the beach?", "Yes, for selected bookings. Cooking on board is planned carefully around the smaller kitchen, the storage and the service conditions. A sunset dinner on the beach takes place at a location checked in advance."],
  },
  {
    pt: ["Cozinha para retiros e empresas?", "Sim. Preparo menus leves e equilibrados para retiros de yoga e bem-estar, e jantares, finger food e coffee breaks para empresas."],
    en: ["Do you cook for retreats and companies?", "Yes. I prepare light, balanced menus for yoga and wellness retreats, and dinners, finger food and coffee breaks for companies."],
  },
];

// German versions come from the English text (see i18n.mjs).
[SERVICES, MENUS, SIGNATURES, REVIEWS, TRAVESSIA, FAQ].forEach(addDe);
