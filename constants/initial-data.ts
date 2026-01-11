import { Exercise, WorkoutSession } from "@/types";

export const EXERCISE_DATABASE: Record<string, Exercise> = {
    // --- UPPER A START ---
    "incline_db_press": {
        id: "incline_db_press",
        name: "Incline Dumbbell Press (Supino Inclinado com Halteres - 30º)",
        justification: "O uso de halteres é obrigatório para sua escoliose. A barra fixa o movimento e força o lado torto a compensar. Os halteres permitem liberdade articular. A inclinação de 30º foca no peitoral superior sem esmagar o ombro.",
        instructions: "Deite no banco. Retraia as escápulas. Desça os pesos com os cotovelos apontando levemente para dentro (ângulo de 45º, não 90º). Empurre até o topo.",
        safety_notes: "Abrir os cotovelos em cruz (forma de T) — isso mata o ombro. Projetar a cabeça para frente ao fazer força (irrita o pescoço).",
        options: [],
        video_url: ""
    },
    "machine_chest_press": {
        id: "machine_chest_press",
        name: "Machine Chest Press",
        instructions: "Ajuste o banco na altura do peito médio.",
        safety_notes: "Não tire as costas do banco.",
        options: [],
        video_url: ""
    },
    "smith_incline_press": {
        id: "smith_incline_press",
        name: "Smith Machine Incline Press",
        instructions: "Banco a 30-45 graus. Barra na linha do queixo/clavícula.",
        safety_notes: "Cuidado ao travar os cotovelos.",
        options: [],
        video_url: ""
    },

    "chest_supported_row": {
        id: "chest_supported_row",
        name: "Chest Supported Row (Remada Apoiada no Peito)",
        justification: "A \"Remada Rei\" para quem tem dor nas costas. O apoio no peito elimina a carga na lombar, permitindo focar 100% nos Romboides (músculos da postura) sem risco de cisalhamento da coluna.",
        instructions: "Apoie o peito no banco. Puxe a carga pensando em levar os cotovelos para o bolso de trás da calça. Esmague as costas no final.",
        safety_notes: "Usar impulso da lombar para puxar (gangorra). Encolher os ombros para as orelhas (tensão no trapézio superior).",
        options: [],
        video_url: ""
    },
    "one_arm_db_row": {
        id: "one_arm_db_row",
        name: "One Arm Dumbbell Row (Serrote)",
        instructions: "Apoie mão e joelho no banco.",
        safety_notes: "Não gire o tronco.",
        options: [],
        video_url: ""
    },
    "machine_high_row": {
        id: "machine_high_row",
        name: "Machine High Row",
        instructions: "Puxada alta na máquina.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "cable_lateral_raise": {
        id: "cable_lateral_raise",
        name: "Cable Lateral Raise (Elevação Lateral na Polia)",
        justification: "A polia mantém tensão constante (diferente do halter). Fortalecer o deltoide lateral ajuda a alargar a silhueta, disfarçando visualmente o desnível dos ombros causado pela escoliose.",
        instructions: "Cabo na altura do joelho. Puxe para o lado pensando em levantar o cotovelo, não a mão. Pare na altura do ombro.",
        safety_notes: "Subir a mão acima da linha do ombro (pinçamento). Balançar o corpo para roubar.",
        options: [],
        video_url: ""
    },
    "db_lateral_raise_seated": {
        id: "db_lateral_raise_seated",
        name: "Dumbbell Lateral Raise (Sentado)",
        instructions: "Sentado para evitar roubo com o tronco.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    "machine_lateral_raise": {
        id: "machine_lateral_raise",
        name: "Machine Lateral Raise",
        instructions: "Elevação lateral na máquina.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "lying_db_triceps": {
        id: "lying_db_triceps",
        name: "Lying Dumbbell Triceps Extension (Tríceps Testa com Halteres)",
        justification: "Substituímos o cabo acima da cabeça (Overhead) porque ele força o pescoço. Deitado, sua cervical fica neutra e protegida, e o halter permite ajustar a pegada para não doer o cotovelo.",
        instructions: "Deitado, braços para o teto, palmas viradas uma para a outra. Dobre o cotovelo descendo o peso ao lado da orelha. Estenda de volta.",
        safety_notes: "Abrir os cotovelos para fora. Mover o ombro junto com o braço.",
        options: [],
        video_url: ""
    },
    "triceps_rope": {
        id: "triceps_rope",
        name: "Triceps Corda (Pushdown)",
        instructions: "Corda na polia alta.",
        safety_notes: "Ombros fixos.",
        options: [],
        video_url: ""
    },
    "w_bar_skullcrusher": {
        id: "w_bar_skullcrusher",
        name: "Barra W Testa",
        instructions: "Barra W na testa.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "hammer_curl": {
        id: "hammer_curl",
        name: "Hammer Curl (Rosca Martelo)",
        justification: "O \"Bayesian Curl\" estica o nervo do braço. A pegada martelo é neutra e segura para o nervo, além de focar no músculo braquial, que empurra o bíceps para cima.",
        instructions: "Segure os halteres como martelos (polegar para cima). Suba até o ombro.",
        safety_notes: "Balançar o tronco. Girar o punho no meio do caminho.",
        options: [],
        video_url: ""
    },
    "rope_curl": {
        id: "rope_curl",
        name: "Rosca Corda (Polia baixa)",
        instructions: "Polia baixa, pegada neutra na corda.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    "scott_curl": {
        id: "scott_curl",
        name: "Rosca Scott",
        instructions: "Apoiado no banco Scott.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    // --- UPPER A END ---

    // --- LOWER A START ---
    "leg_press_unilateral": {
        id: "leg_press_unilateral",
        name: "Leg Press 45º Unilateral",
        justification: "Substitui o Búlgaro (instável) e o Hack (compressivo). Por ser unilateral, o quadril tem espaço para acomodar a assimetria da escoliose sem torcer a coluna. O banco suporta as costas, eliminando a carga axial vertical que irritou seu nervo ontem.",
        instructions: "Coloque apenas um pé na plataforma, alinhado com o quadril. Posicione o pé mais alto na chapa. Descanso no chão para a outra perna. Desça sem tirar o bumbum do banco.",
        safety_notes: "Deixar o calcanhar levantar. Deixar o joelho cair para dentro (valgo). Tirar a lombar do encosto.",
        options: [],
        video_url: ""
    },
    "split_squat": {
        id: "split_squat",
        name: "Split Squat (Afundo parado)",
        instructions: "Pés estáticos no chão.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "single_leg_rdl": {
        id: "single_leg_rdl",
        name: "Single Leg RDL (RDL Unilateral c/ Halter)",
        justification: "Corrige o desequilíbrio de força entre os lados da escoliose. Diferente do Terra convencional, não coloca carga compressiva na coluna.",
        instructions: "Segure o halter na mão OPOSTA à perna base. Mão livre na parede. DICA DE OURO: Mantenha o joelho da perna de base semiflexionado (dobradinho) o tempo todo.",
        safety_notes: "Manter a perna de base totalmente esticada/travada (estica o nervo). Girar o quadril para o teto (umbigo para o chão).",
        options: [],
        video_url: ""
    },
    "stiff_unilateral": {
        id: "stiff_unilateral",
        name: "Stiff Unilateral",
        instructions: "Pernas mais retas que o RDL.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    "glute_extension_machine": {
        id: "glute_extension_machine",
        name: "Glute Extension Machine",
        instructions: "Extensão de glúteo na máquina.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "lying_leg_curl": {
        id: "lying_leg_curl",
        name: "Lying Leg Curl (Mesa Flexora - Deitado)",
        justification: "Substituição obrigatória da Cadeira Flexora. Deitado de bruços, o quadril está estendido, o que tira a tensão do nervo ciático.",
        instructions: "Deite de bruços. Mantenha o osso do quadril pressionado contra o banco. Suba o rolo até encostar no glúteo.",
        safety_notes: "Levantar a bunda do banco ao subir (roubo). Dar trancos.",
        options: [],
        video_url: ""
    },
    "standing_leg_curl": {
        id: "standing_leg_curl",
        name: "Standing Leg Curl (Flexora em Pé Unilateral)",
        instructions: "Flexão de joelho unilateral em pé.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "adductor_machine": {
        id: "adductor_machine",
        name: "Adductor Machine (Cadeira Adutora)",
        justification: "Fortalece a parte interna da coxa, essencial para estabilizar a pélvis.",
        instructions: "Amplitude máxima. Abra bem e feche bem.",
        safety_notes: "Movimentos curtos e rápidos ('bombeando').",
        options: [],
        video_url: ""
    },
    "copenhagen_plank": {
        id: "copenhagen_plank",
        name: "Copenhagen Plank",
        instructions: "Prancha lateral com apoio no banco.",
        safety_notes: "Avançado.",
        options: [],
        video_url: ""
    },

    "standing_calf_raise": {
        id: "standing_calf_raise",
        name: "Standing Calf Raise (Panturrilha em Pé)",
        justification: "Exercício básico para volume.",
        instructions: "Fique na ponta dos pés, desça até alongar bem. Pausa de 2 segundos embaixo.",
        safety_notes: "Usar impulso. Dobrar os joelhos.",
        options: [],
        video_url: ""
    },
    "leg_press_calf_raise": {
        id: "leg_press_calf_raise",
        name: "Leg Press Calf Raise",
        instructions: "Empurrar a plataforma com a ponta dos pés.",
        safety_notes: "Cuidado com a hiperextensão do joelho.",
        options: [],
        video_url: ""
    },
    // --- LOWER A END ---

    // --- UPPER B START ---
    "high_incline_db_press": {
        id: "high_incline_db_press",
        name: "High Incline Dumbbell Press (75º)",
        justification: "Como sua academia não tem Landmine, usamos o banco a 75º. Isso obriga você a empurrar o peso levemente na diagonal, evitando que a gravidade comprima sua cervical verticalmente.",
        instructions: "Ajuste o banco para ~75 graus. Apoie a cabeça no banco (OBRIGATÓRIO). Cotovelos levemente para frente (em 'V').",
        safety_notes: "Olhar para cima desencostando a cabeça. Abrir os braços em 'T' (90º) — esmaga o ombro.",
        options: [],
        video_url: ""
    },
    "landmine_press": {
        id: "landmine_press",
        name: "Landmine Press (De joelhos)",
        instructions: "Barra encaixada no chão. Empurre diagonalmente.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "neutral_grip_lat_pulldown": {
        id: "neutral_grip_lat_pulldown",
        name: "Neutral Grip Lat Pulldown (Puxada Alta Pegada Neutra)",
        justification: "A pegada neutra coloca o ombro em rotação externa (posição segura), abrindo espaço para os nervos.",
        instructions: "Puxe o triângulo/barra ao topo do peito. Imagine enfiar os cotovelos nos bolsos da frente.",
        safety_notes: "Jogar o corpo para trás (virar remada). Encolher os ombros.",
        options: [],
        video_url: ""
    },
    "single_arm_pulldown": {
        id: "single_arm_pulldown",
        name: "Single Arm Pulldown (Unilateral)",
        instructions: "Puxada unilateral.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    "assisted_pull_up": {
        id: "assisted_pull_up",
        name: "Assisted Pull-up",
        instructions: "Barra fixa com assistência.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "decline_db_press": {
        id: "decline_db_press",
        name: "Decline Dumbbell Press (Supino Declinado)",
        justification: "Declinar tira a ação do deltoide anterior e trapézio. Foca no peitoral inferior e esterno.",
        instructions: "Prenda as pernas. Empurre em linha reta para o teto (linha do mamilo).",
        safety_notes: "Descer os halteres muito abertos na linha do pescoço (perigoso).",
        options: [],
        video_url: ""
    },
    "push_ups": {
        id: "push_ups",
        name: "Push-ups (Flexão)",
        instructions: "Flexão de braço no chão.",
        safety_notes: "Não deixe a lombar cair.",
        options: [],
        video_url: ""
    },

    "spider_curl": {
        id: "spider_curl",
        name: "Spider Curl (Rosca Aranha)",
        justification: "Com o braço pendurado à frente, o nervo fica frouxo. O apoio do peito impede roubo.",
        instructions: "Deite de bruços em banco 45º. Braços mortos para baixo. Rosca sem mover cotovelo para trás.",
        safety_notes: "Usar impulso. Levantar o ombro junto com o peso.",
        options: [],
        video_url: ""
    },
    "preacher_curl": {
        id: "preacher_curl",
        name: "Preacher Curl (Scott)",
        instructions: "Banco Scott.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    "concentration_curl": {
        id: "concentration_curl",
        name: "Rosca Concentrada",
        instructions: "Cotovelo na coxa.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "face_pulls": {
        id: "face_pulls",
        name: "Face Pulls (Polia Alta)",
        justification: "O antídoto para sua postura.",
        instructions: "Puxe a corda para a testa, abrindo os cotovelos.",
        safety_notes: "Se sentir choque, reduza a rotação. Foque em juntar as escápulas.",
        options: [],
        video_url: ""
    },
    "band_pull_aparts": {
        id: "band_pull_aparts",
        name: "Band Pull-Aparts",
        instructions: "Elástico à frente do corpo.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    // --- UPPER B END ---

    // --- LOWER B START ---
    "barbell_hip_thrust": {
        id: "barbell_hip_thrust",
        name: "Barbell Hip Thrust (Elevação Pélvica)",
        justification: "Substitui o Terra. SOTA para glúteos. Constrói força de quadril sem carga vertical na coluna.",
        instructions: "Costas no banco. Barra no quadril. Suba apertando o glúteo.",
        safety_notes: "OLHAR PARA O TETO (Mantenha queixo no peito!). Arquear as costas (costelas baixas).",
        options: [],
        video_url: ""
    },
    "machine_glute_drive": {
        id: "machine_glute_drive",
        name: "Machine Glute Drive",
        instructions: "Máquina de elevação pélvica.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    "smith_hip_thrust": {
        id: "smith_hip_thrust",
        name: "Smith Machine Hip Thrust",
        instructions: "No Smith.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "single_leg_press_b": {
        id: "single_leg_press_b",
        name: "Single Leg Press (Leg Press Unilateral)",
        justification: "O retorno do Leg Unilateral. Foco em volume e fadiga metabólica com segurança total.",
        instructions: "Igual ao treino A. Pés altos, foco no calcanhar.",
        safety_notes: "Tirar o glúteo do banco.",
        options: [],
        video_url: ""
    },
    "step_ups": {
        id: "step_ups",
        name: "Step-ups",
        instructions: "Subida no banco.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    "reverse_lunge": {
        id: "reverse_lunge",
        name: "Reverse Lunge",
        instructions: "Passada para trás.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "leg_extension": {
        id: "leg_extension",
        name: "Leg Extension (Cadeira Extensora)",
        justification: "Isolamento seguro de quadríceps. Sem riscos neurais aqui.",
        instructions: "Ajuste o eixo. Suba completo, segure 1s.",
        safety_notes: "Chutar a máquina. Levantar a bunda do banco.",
        options: [],
        video_url: ""
    },
    "sissy_squat": {
        id: "sissy_squat",
        name: "Sissy Squat",
        instructions: "Agachamento Sissy.",
        safety_notes: "Apenas se tiver joelhos bons.",
        options: [],
        video_url: ""
    },

    "seated_calf_raise": {
        id: "seated_calf_raise",
        name: "Seated Calf Raise (Panturrilha Sentada)",
        justification: "Foca no músculo Sóleo, que dá a largura da panturrilha.",
        instructions: "Amplitude total.",
        safety_notes: "Balançar.",
        options: [],
        video_url: ""
    },
    "smith_calf_raise": {
        id: "smith_calf_raise",
        name: "Smith Machine Calf Raise",
        instructions: "Panturrilha no Smith.",
        safety_notes: "",
        options: [],
        video_url: ""
    },

    "dead_bug": {
        id: "dead_bug",
        name: "Dead Bug (Inseto Morto) ou McGill Curl-up",
        justification: "Estabilidade pura. Cria o 'cinturão' que segura sua escoliose.",
        instructions: "Deitado, estique braço e perna opostos sem deixar a lombar sair do chão.",
        safety_notes: "Deixar a lombar arquear. Prender a respiração.",
        options: [],
        video_url: ""
    },
    "plank": {
        id: "plank",
        name: "Plank (Prancha)",
        instructions: "Isometria.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    "pallof_press": {
        id: "pallof_press",
        name: "Pallof Press",
        instructions: "Anti-rotação.",
        safety_notes: "",
        options: [],
        video_url: ""
    },
    // --- LOWER B END ---

    // --- STANDARD HYPERTROPHY EXERCISES (No Scoliosis) ---
    "std_incline_db_press": {
        id: "std_incline_db_press",
        name: "Incline Dumbbell Press (30º)",
        instructions: "Deite no banco inclinado a 30 graus. Retraia as escápulas. Desça os pesos controladamente e empurre até o topo.",
        safety_notes: "Não abra os cotovelos em T. Não deixe a cabeça sair do banco.",
        options: [],
        video_url: ""
    },
    "std_machine_chest_press": {
        id: "std_machine_chest_press",
        name: "Machine Chest Press",
        instructions: "Ajuste o banco na altura do peito médio. Empurre controladamente.",
        safety_notes: "Não tire as costas do banco.",
        options: [],
        video_url: ""
    },
    "std_smith_incline_press": {
        id: "std_smith_incline_press",
        name: "Smith Machine Incline Press",
        instructions: "Banco a 30-45 graus. Barra na linha do queixo/clavícula.",
        safety_notes: "Cuidado ao travar os cotovelos.",
        options: [],
        video_url: ""
    },
    "std_chest_supported_row": {
        id: "std_chest_supported_row",
        name: "Chest Supported Row (Remada Apoiada)",
        instructions: "Apoie o peito no banco. Puxe a carga pensando em levar os cotovelos para o bolso de trás da calça. Esmague as escápulas no final.",
        safety_notes: "Não use impulso da lombar para puxar. Não encolha os ombros.",
        options: [],
        video_url: ""
    },
    "std_one_arm_db_row": {
        id: "std_one_arm_db_row",
        name: "One Arm Dumbbell Row (Serrote)",
        instructions: "Apoie mão e joelho no banco. Puxe o halter para a cintura.",
        safety_notes: "Não gire o tronco.",
        options: [],
        video_url: ""
    },
    "std_cable_seated_row": {
        id: "std_cable_seated_row",
        name: "Cable Seated Row (Remada Sentada)",
        instructions: "Sente com torso ereto, puxe a barra/pega até o abdômen.",
        safety_notes: "Não balance o tronco.",
        options: [],
        video_url: ""
    },
    "std_cable_lateral_raise": {
        id: "std_cable_lateral_raise",
        name: "Cable Lateral Raise (Elevação Lateral Cabo)",
        instructions: "Cabo na altura do joelho. Puxe para o lado pensando em levantar o cotovelo. Pare na altura do ombro.",
        safety_notes: "Não suba a mão acima do ombro. Não balance.",
        options: [],
        video_url: ""
    },
    "std_db_lateral_raise": {
        id: "std_db_lateral_raise",
        name: "Dumbbell Lateral Raise",
        instructions: "Segure os halteres ao lado do corpo. Eleve lateralmente até a altura do ombro.",
        safety_notes: "Só use se não tiver cabo.",
        options: [],
        video_url: ""
    },
    "std_overhead_cable_triceps": {
        id: "std_overhead_cable_triceps",
        name: "Overhead Cable Triceps Extension",
        instructions: "De costas para a polia alta, estenda os braços acima da cabeça.",
        safety_notes: "Mantenha os cotovelos próximos da cabeça.",
        options: [],
        video_url: ""
    },
    "std_triceps_pushdown": {
        id: "std_triceps_pushdown",
        name: "Triceps Pushdown",
        instructions: "Corda ou barra na polia alta. Estenda os braços para baixo.",
        safety_notes: "Ombros fixos, cotovelos junto ao corpo.",
        options: [],
        video_url: ""
    },
    "std_skullcrushers": {
        id: "std_skullcrushers",
        name: "Skullcrushers",
        instructions: "Barra ou halteres. Deitado, desça o peso até a testa.",
        safety_notes: "Não movimente os ombros.",
        options: [],
        video_url: ""
    },
    "std_hammer_curl": {
        id: "std_hammer_curl",
        name: "Hammer Curl (Rosca Martelo)",
        instructions: "Segure os halteres como martelos (polegar para cima). Rosca até o ombro.",
        safety_notes: "Não balance o tronco.",
        options: [],
        video_url: ""
    },
    "std_bayesian_curl": {
        id: "std_bayesian_curl",
        name: "Bayesian Curl (Rosca Polia Atrás do Tronco)",
        instructions: "Polia baixa atrás de você, execute a rosca mantendo o braço estendido para trás.",
        safety_notes: "Foco na contração do bíceps.",
        options: [],
        video_url: ""
    },
    // Lower A Standard
    "std_hack_squat": {
        id: "std_hack_squat",
        name: "Hack Squat (Deep Range)",
        instructions: "Desça até a máxima amplitude com controle. Empurre através dos calcanhares.",
        safety_notes: "Não deixe os joelhos passarem muito da ponta dos pés.",
        options: [],
        video_url: ""
    },
    "std_leg_press_45": {
        id: "std_leg_press_45",
        name: "Leg Press 45º",
        instructions: "Pés na plataforma, desça controladamente.",
        safety_notes: "Não tire a lombar do encosto.",
        options: [],
        video_url: ""
    },
    "std_smith_squat": {
        id: "std_smith_squat",
        name: "Smith Machine Squat",
        instructions: "Agachamento no Smith Machine.",
        safety_notes: "Ajuste a posição dos pés.",
        options: [],
        video_url: ""
    },
    "std_rdl": {
        id: "std_rdl",
        name: "RDL (Romanian Deadlift)",
        instructions: "Segure a barra/halteres. Desça com as costas retas, quadril para trás. Sinta o alongamento dos posteriores.",
        safety_notes: "Não arredonde a lombar. Use straps se necessário. Controle a descida.",
        options: [],
        video_url: ""
    },
    "std_stiff": {
        id: "std_stiff",
        name: "Stiff Leg Deadlift",
        instructions: "Similar ao RDL, pernas mais retas.",
        safety_notes: "Não arredonde a lombar.",
        options: [],
        video_url: ""
    },
    "std_seated_leg_curl": {
        id: "std_seated_leg_curl",
        name: "Seated Leg Curl (Cadeira Flexora)",
        instructions: "Tronco levemente à frente. Flexione até a contração total. + 5 parciais na última série.",
        safety_notes: "Não balance.",
        options: [],
        video_url: ""
    },
    "std_lying_leg_curl": {
        id: "std_lying_leg_curl",
        name: "Lying Leg Curl (Mesa Flexora)",
        instructions: "Deite de bruços. Flexione até tocar o glúteo.",
        safety_notes: "Não levante a bunda do banco.",
        options: [],
        video_url: ""
    },
    "std_adductor": {
        id: "std_adductor",
        name: "Adductor Machine (Cadeira Adutora)",
        instructions: "Amplitude máxima. Abra bem e feche bem.",
        safety_notes: "Movimentos controlados.",
        options: [],
        video_url: ""
    },
    "std_standing_calf": {
        id: "std_standing_calf",
        name: "Standing Calf Raise (Panturrilha em Pé)",
        instructions: "Pausa de 2s embaixo (alongamento). Suba até a contração total.",
        safety_notes: "Não use impulso. Não dobre os joelhos.",
        options: [],
        video_url: ""
    },
    // Upper B Standard
    "std_db_ohp": {
        id: "std_db_ohp",
        name: "Dumbbell Overhead Press (Sentado)",
        instructions: "Sentado, empurre os halteres acima da cabeça.",
        safety_notes: "Não arqueie a lombar excessivamente.",
        options: [],
        video_url: ""
    },
    "std_machine_shoulder_press": {
        id: "std_machine_shoulder_press",
        name: "Machine Shoulder Press",
        instructions: "Desenvolvimento na máquina.",
        safety_notes: "Ajuste o banco.",
        options: [],
        video_url: ""
    },
    "std_neutral_pulldown": {
        id: "std_neutral_pulldown",
        name: "Neutral Grip Lat Pulldown",
        instructions: "Foco no cotovelo descendo para os bolsos. + 4 parciais embaixo na última.",
        safety_notes: "Não jogue o corpo para trás.",
        options: [],
        video_url: ""
    },
    "std_pull_ups": {
        id: "std_pull_ups",
        name: "Pull-Ups (Barra Fixa)",
        instructions: "Se conseguir fazer 10+ reps, use esta opção.",
        safety_notes: "Movimento completo.",
        options: [],
        video_url: ""
    },
    "std_dip": {
        id: "std_dip",
        name: "Dip (Paralelas)",
        instructions: "Desça controladamente, suba até extensão completa.",
        safety_notes: "Não desça demais se tiver dor no ombro.",
        options: [],
        video_url: ""
    },
    "std_decline_press": {
        id: "std_decline_press",
        name: "Supino Declinado",
        instructions: "Banco declinado, empurre a barra/halteres.",
        safety_notes: "Desça controladamente.",
        options: [],
        video_url: ""
    },
    "std_incline_db_curl": {
        id: "std_incline_db_curl",
        name: "Incline Dumbbell Curl (Banco 45º)",
        instructions: "Banco inclinado, braços pendurados. Rosca.",
        safety_notes: "Não mova o ombro.",
        options: [],
        video_url: ""
    },
    "std_face_pulls": {
        id: "std_face_pulls",
        name: "Face Pulls (Polia Alta)",
        instructions: "Puxe para o rosto, separando as mãos no final. Cotovelos altos.",
        safety_notes: "Foco na retração escapular.",
        options: [],
        video_url: ""
    },
    // Lower B Standard
    "std_deadlift": {
        id: "std_deadlift",
        name: "Deadlift (Terra Convencional/Sumo)",
        instructions: "Apenas 2 séries pesadas. Descanse 3-5 minutos entre elas.",
        safety_notes: "Lombar neutra. Empurre o chão.",
        options: [],
        video_url: ""
    },
    "std_single_leg_press": {
        id: "std_single_leg_press",
        name: "Single Leg Press (Leg Press Unilateral)",
        instructions: "Pés no alto da plataforma (foco glúteo). O Terra já fritou a lombar, este é mais seguro.",
        safety_notes: "Não tire o glúteo do banco.",
        options: [],
        video_url: ""
    },
    "std_leg_extension": {
        id: "std_leg_extension",
        name: "Leg Extension (Cadeira Extensora)",
        instructions: "Controlado. + Dropset na última série.",
        safety_notes: "Não chute.",
        options: [],
        video_url: ""
    },
    "std_seated_calf": {
        id: "std_seated_calf",
        name: "Seated Calf Raise (Panturrilha Sentada)",
        instructions: "Foco no sóleo. Amplitude total.",
        safety_notes: "Controle o movimento.",
        options: [],
        video_url: ""
    },
    "std_cable_crunch": {
        id: "std_cable_crunch",
        name: "Cable Crunch (Abdominal Polia)",
        instructions: "Ajoelhado, puxe a corda para baixo contraindo o abdômen.",
        safety_notes: "Foco no core, não nos braços.",
        options: [],
        video_url: ""
    },

    // --- STRETCHING ---
    "stretch_chin_tucks": {
        id: "stretch_chin_tucks",
        name: "Chin Tucks (Reset Cervical)",
        justification: "Reset Cervical.",
        instructions: "Olhe fixo p/ horizonte. Recue o queixo horizontalmente (gaveta fechando). Crie uma 'papada' forçada. O topo da cabeça cresce p/ teto.",
        safety_notes: "Olhar para baixo (queixo no peito) ou inclinar a cabeça para trás.",
        options: [],
        video_url: ""
    },
    "stretch_chin_tucks_lying": { id: "stretch_chin_tucks_lying", name: "Chin Tucks (Deitado/Supino)", instructions: "Faça deitado no chão.", safety_notes: "", options: [], video_url: "", justification: "" },
    "stretch_chin_tucks_wall": { id: "stretch_chin_tucks_wall", name: "Chin Tucks (Contra a Parede)", instructions: "Encoste a cabeça na parede.", safety_notes: "", options: [], video_url: "", justification: "" },
    "stretch_chin_tucks_car": { id: "stretch_chin_tucks_car", name: "Chin Tucks (No Carro)", instructions: "Use o encosto do banco.", safety_notes: "", options: [], video_url: "", justification: "" },

    "stretch_sciatic": {
        id: "stretch_sciatic",
        name: "Sciatic Sliders (Fio Dental Neural)",
        justification: "Fio Dental Neural.",
        instructions: "Gangorra Sincronizada: Chute o pé p/ frente ENQUANTO olha p/ teto. Dobre o joelho ENQUANTO olha p/ chão. Fluido, sem trancos.",
        safety_notes: "Tensioner: Esticar perna e baixar cabeça ao mesmo tempo (Irrita a escoliose!).",
        options: [],
        video_url: ""
    },
    "stretch_sciatic_supine": { id: "stretch_sciatic_supine", name: "Sciatic Sliders (Deitado)", instructions: "Perna para cima, movimento de tornozelo/pescoço.", safety_notes: "", options: [], video_url: "", justification: "" },
    "stretch_sciatic_slump": { id: "stretch_sciatic_slump", name: "Slump Slider (Na beirada da cama)", instructions: "Sentado na beira da cama.", safety_notes: "", options: [], video_url: "", justification: "" },

    "stretch_ywt": {
        id: "stretch_ywt",
        name: "Y-W-T Raises",
        justification: "Foco no 'W': Esmague uma noz no meio das costas.",
        instructions: "Deitado de bruços. Puxe cotovelos p/ costelas ('W'). Empurre os ombros p/ longe das orelhas (p/ baixo).",
        safety_notes: "Encolher os ombros p/ as orelhas (tenciona trapézio superior).",
        options: [],
        video_url: ""
    },
    "stretch_blackburns": { id: "stretch_blackburns", name: "Blackburns", instructions: "Rotação de ombros deitado.", safety_notes: "", options: [], video_url: "", justification: "" },

    "stretch_glute_bridge": {
        id: "stretch_glute_bridge",
        name: "Glute Bridge (Ponte)",
        justification: "Acordar Glúteo.",
        instructions: "Suba até alinhar quadril/joelho. Cutuque a bunda (tem que estar dura). Empurre o chão com calcanhares e force levemente os joelhos p/ fora.",
        safety_notes: "Arquear a lombar (barriga p/ cima) ou deixar os joelhos caírem p/ dentro.",
        options: [],
        video_url: ""
    },
    "stretch_cook_hip_lift": { id: "stretch_cook_hip_lift", name: "Cook Hip Lift (Abraçando joelho)", instructions: "Abraçe um joelho e suba com a outra perna.", safety_notes: "", options: [], video_url: "", justification: "" },
    "stretch_single_bridge": { id: "stretch_single_bridge", name: "Ponte Unilateral", instructions: "Apenas uma perna no chão.", safety_notes: "", options: [], video_url: "", justification: "" },
    "stretch_frog_pump": { id: "stretch_frog_pump", name: "Frog Pump", instructions: "Pés juntos (sola com sola), joelhos abertos.", safety_notes: "", options: [], video_url: "", justification: "" },

    "stretch_bird_dog": {
        id: "stretch_bird_dog",
        name: "Bird-Dog (Perdigueiro)",
        justification: "Estabilidade.",
        instructions: "Mão em punho, chute o calcanhar p/ longe. Respiração: Enquanto segura, solte o ar c/ força pelos dentes ('Tss Tss') p/ travar o abdômen.",
        safety_notes: "Girar o quadril (derrubar a taça imaginária) ou prender a respiração.",
        options: [],
        video_url: ""
    },
    "stretch_plank_tap": { id: "stretch_plank_tap", name: "Prancha c/ Toque no Ombro", instructions: "Prancha alta, toque a mão no ombro oposto sem girar.", safety_notes: "", options: [], video_url: "", justification: "" },

    // --- FACIAL EXERCISES ---
    "facial_cheek_lift": {
        id: "facial_cheek_lift",
        name: "High-Resistance Cheek Lift (Volume do Terço Médio)",
        justification: "Exercício para volume do terço médio facial.",
        instructions: "Faça um 'O' longo com a boca, cobrindo os dentes com os lábios. Ancore os dedos indicadores nos cantos externos dos olhos (para impedir pés de galinha). Sorria com as bochechas levantando os cantos da boca para cima (vertical), não para os lados. Carga: Use a base da palma da mão ou os polegares para empurrar as bochechas para baixo enquanto você tenta levantá-las. É uma batalha de força. Segure a contração máxima por 5 segundos.",
        safety_notes: "Não faça rápido. Sem o tempo sob tensão (5s), é apenas aeróbico facial (queima gordura). Não deixe a testa franzir. Se a testa mexer, você falhou. Não faça todos os dias. O volume vem da recuperação.",
        options: [],
        video_url: ""
    },
    "facial_palatal_tongue_press": {
        id: "facial_palatal_tongue_press",
        name: "Palatal Tongue Press (Definição de Mandíbula e Papada)",
        justification: "Este exercício substitui movimentos arriscados de pescoço que podem criar bandas no platisma.",
        instructions: "Feche a boca e relaxe os lábios. Pressione toda a superfície da língua (principalmente a parte de trás, não só a ponta) contra o céu da boca com força máxima. Mantenha a pressão por 5 a 10 segundos. Você deve sentir uma tensão profunda sob o queixo (músculo digástrico e milo-hióideo). Solte e repita.",
        safety_notes: "Não empurre a língua contra os dentes da frente (isso entorta os dentes). A pressão é para cima (vertical). Não use os dentes para morder enquanto faz força. O maxilar deve estar solto, apenas a língua trabalha. Não contraia o pescoço visivelmente (aquelas 'cordas' verticais não devem saltar).",
        options: [],
        video_url: ""
    },

    // --- ESCOLIOSE V2 EXERCISES ---
    "v2_incline_db_press": {
        id: "v2_incline_db_press",
        name: "Incline Dumbbell Press (Supino Inclinado com Halteres - 30º)",
        justification: "O uso de halteres é obrigatório para sua escoliose. A barra fixa o movimento e força o lado torto a compensar. Os halteres permitem liberdade articular. A inclinação de 30º foca no peitoral superior sem esmagar o ombro.",
        instructions: "Deite no banco. Retraia as escápulas. Desça os pesos com os cotovelos apontando levemente para dentro (ângulo de 45º). Empurre até o topo.",
        safety_notes: "Abrir os cotovelos em cruz (forma de T). Projetar a cabeça para frente.",
        options: [],
        video_url: ""
    },
    "v2_chest_supported_row": {
        id: "v2_chest_supported_row",
        name: "Chest Supported Row (Remada Apoiada no Peito)",
        justification: "A \"Remada Rei\" para dores nas costas. O apoio no peito elimina a carga na lombar, permitindo focar 100% nos Romboides sem risco de cisalhamento.",
        instructions: "Apoie o peito. Puxe a carga levando os cotovelos para o bolso de trás. Esmague as costas no final.",
        safety_notes: "Usar impulso da lombar (gangorra). Encolher os ombros para as orelhas.",
        options: [],
        video_url: ""
    },
    "v2_cable_lateral_raise_cuff": {
        id: "v2_cable_lateral_raise_cuff",
        name: "Cable Lateral Raise c/ Cuff (Elevação Lateral na Polia com Tornozeleira no Pulso)",
        justification: "ALTERAÇÃO CRÍTICA. Ao usar a tornozeleira no pulso em vez de segurar a manopla, você elimina a preensão manual. Isso desativa os flexores do antebraço, reduzindo drasticamente a chance de \"Double Crush\" (formigamento) e isolando puramente o deltoide.",
        instructions: "Prenda a tornozeleira no pulso. Cabo na altura do joelho. Puxe para o lado pensando em levantar o cotovelo.",
        safety_notes: "Subir a mão acima da linha do ombro. Segurar a manopla com força.",
        options: [],
        video_url: ""
    },
    "v2_lying_db_triceps": {
        id: "v2_lying_db_triceps",
        name: "Lying Dumbbell Triceps Extension (Tríceps Testa com Halteres)",
        justification: "Deitado, sua cervical fica neutra. O halter permite ajustar a pegada (pegada neutra) para não estressar o cotovelo.",
        instructions: "Deitado, braços para o teto, palmas viradas uma para a outra. Desça o peso ao lado da orelha.",
        safety_notes: "Abrir os cotovelos. Mover o ombro junto com o braço.",
        options: [],
        video_url: ""
    },
    "v2_hammer_curl": {
        id: "v2_hammer_curl",
        name: "Hammer Curl (Rosca Martelo)",
        justification: "A pegada neutra é a única segura para o nervo radial/ulnar em casos de tensão neural. Foca no braquial.",
        instructions: "Segure os halteres como martelos. Suba até o ombro.",
        safety_notes: "Girar o punho (supinar) no meio do caminho — isso torce o nervo.",
        options: [],
        video_url: ""
    },
    "v2_leg_press_unilateral": {
        id: "v2_leg_press_unilateral",
        name: "Leg Press 45º Unilateral",
        justification: "Unilateral permite que o quadril acomode a assimetria da escoliose. O banco suporta a lombar.",
        instructions: "Um pé na plataforma, alinhado com o quadril. Pé mais alto na chapa. A outra perna descansa no chão.",
        safety_notes: "Tirar a lombar do encosto (\"enrolar\" o quadril). Deixar o joelho entrar (valgo).",
        options: [],
        video_url: ""
    },
    "v2_hyperextension_45": {
        id: "v2_hyperextension_45",
        name: "45º Hyperextension (Banco Romano / Extensão de Tronco)",
        justification: "SUBSTITUIÇÃO OBRIGATÓRIA DO RDL. O RDL estira o nervo ciático (perigoso para você). O Banco Romano fixa o quadril e permite treinar glúteo/posterior sem estirar o nervo.",
        instructions: "Apoie o quadril no banco. Mantenha o queixo colado no peito e as costas arredondadas (como um tatu bola) o tempo todo para focar no glúteo e inibir a lombar. Suba apertando a bunda.",
        safety_notes: "Olhar para frente e arquear as costas (hiperextender a lombar) — isso pinça a coluna.",
        options: [],
        video_url: ""
    },
    "v2_lying_leg_curl": {
        id: "v2_lying_leg_curl",
        name: "Lying Leg Curl (Mesa Flexora - Deitado)",
        justification: "Única forma segura de treinar posterior até a falha com tensão neural. Quadril estendido = nervo frouxo.",
        instructions: "Quadril pressionado contra o banco.",
        safety_notes: "Levantar a bunda do banco ao subir o peso.",
        options: [],
        video_url: ""
    },
    "v2_adductor_machine": {
        id: "v2_adductor_machine",
        name: "Adductor Machine (Cadeira Adutora)",
        justification: "Estabiliza a pélvis.",
        instructions: "Amplitude máxima controlada.",
        safety_notes: "Movimentos curtos e rápidos (\"bombeando\").",
        options: [],
        video_url: ""
    },
    "v2_standing_calf_raise": {
        id: "v2_standing_calf_raise",
        name: "Standing Calf Raise (Panturrilha em Pé)",
        justification: "Básico para volume.",
        instructions: "Pausa de 2 segundos na parte de baixo (alongamento).",
        safety_notes: "Usar impulso. Dobrar os joelhos.",
        options: [],
        video_url: ""
    },
    "v2_high_incline_db_press": {
        id: "v2_high_incline_db_press",
        name: "High Incline Dumbbell Press (Desenvolvimento c/ Halteres - 75º)",
        justification: "Banco a 75º evita compressão vertical direta na cervical.",
        instructions: "Apoie a cabeça no banco (obrigatório). Cotovelos levemente para frente (\"V\").",
        safety_notes: "Olhar para cima desencostando a cabeça. Abrir os braços em \"T\".",
        options: [],
        video_url: ""
    },
    "v2_neutral_grip_pulldown": {
        id: "v2_neutral_grip_pulldown",
        name: "Neutral Grip Lat Pulldown (Puxada Alta Pegada Neutra)",
        justification: "Pegada neutra = rotação externa = espaço para os nervos. Evita Síndrome do Impacto.",
        instructions: "Puxe em direção ao topo do peito. Cotovelos para os bolsos da frente.",
        safety_notes: "Jogar o corpo para trás.",
        options: [],
        video_url: ""
    },
    "v2_reverse_pec_deck": {
        id: "v2_reverse_pec_deck",
        name: "Reverse Pec Deck (Crucifixo Inverso na Máquina)",
        justification: "SUBSTITUIÇÃO DO FACE PULL. O Face Pull exige rotação externa com abdução, o que pinça nervos em quem tem Double Crush. O Pec Deck trava seu tórax, elimina a instabilidade e foca no posterior de ombro/romboides com segurança total.",
        instructions: "Peito no apoio. Empurre os braços para trás com os cotovelos levemente dobrados.",
        safety_notes: "Encolher o trapézio ao empurrar.",
        options: [],
        video_url: ""
    },
    "v2_spider_curl": {
        id: "v2_spider_curl",
        name: "Spider Curl (Rosca Aranha - Peito no Banco Inclinado)",
        justification: "Braço à frente do corpo = nervo frouxo. Apoio no peito = sem roubo.",
        instructions: "Deite de bruços num banco a 45º. Braços mortos para baixo.",
        safety_notes: "Levantar o ombro junto com o peso.",
        options: [],
        video_url: ""
    },
    "v2_decline_db_press": {
        id: "v2_decline_db_press",
        name: "Decline Dumbbell Press (Supino Declinado com Halteres)",
        justification: "Tira a ação do trapézio e deltoide anterior. Foca no peitoral inferior e esterno.",
        instructions: "Prenda as pernas. Empurre em linha reta para o teto (linha do mamilo).",
        safety_notes: "Descer os halteres na linha do pescoço.",
        options: [],
        video_url: ""
    },
    "v2_barbell_hip_thrust": {
        id: "v2_barbell_hip_thrust",
        name: "Barbell Hip Thrust (Elevação Pélvica com Barra)",
        justification: "Constrói força de glúteo sem carga vertical na coluna. Essencial para estabilizar a bacia na escoliose.",
        instructions: "Costas no banco. Queixo no peito (olhando para os joelhos).",
        safety_notes: "Olhar para o teto ou jogar a cabeça para trás.",
        options: [],
        video_url: ""
    },
    "v2_single_leg_press": {
        id: "v2_single_leg_press",
        name: "Single Leg Press (Leg Press Unilateral)",
        justification: "Volume e segurança.",
        instructions: "Pés altos, foco no calcanhar.",
        safety_notes: "Tirar o glúteo do banco.",
        options: [],
        video_url: ""
    },
    "v2_leg_extension": {
        id: "v2_leg_extension",
        name: "Leg Extension (Cadeira Extensora)",
        justification: "Isolamento seguro de quadríceps.",
        instructions: "Suba completo, segure 1s.",
        safety_notes: "Chutar a máquina (\"dar bica\").",
        options: [],
        video_url: ""
    },
    "v2_seated_calf_raise": {
        id: "v2_seated_calf_raise",
        name: "Seated Calf Raise (Panturrilha Sentada)",
        justification: "Foca no Sóleo. A posição sentada (joelho dobrado) tira a tensão do nervo ciático, diferente da panturrilha em pé.",
        instructions: "Amplitude total.",
        safety_notes: "Balançar.",
        options: [],
        video_url: ""
    },
    "v2_dead_bug_isometric": {
        id: "v2_dead_bug_isometric",
        name: "Dead Bug (Inseto Morto) ISOMÉTRICO",
        justification: "Movimento dinâmico pode estalar a coluna. A isometria (segurar a posição) cria rigidez protetora.",
        instructions: "Costas chapadas no chão. Estenda braço e perna opostos e SEGURE por 5 segundos antes de trocar.",
        safety_notes: "Deixar a lombar arquear.",
        options: [],
        video_url: ""
    }
};

export const INITIAL_WORKOUTS: WorkoutSession[] = [
    {
        id: "upper_a",
        name: "WORKOUT 1: UPPER A",
        description: "Peito, Costas, Ombro, Tríceps",
        exercises: [
            {
                slotId: "ua_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "incline_db_press",
                availableExerciseIds: ["incline_db_press", "machine_chest_press", "smith_incline_press"],
                targetSets: 3,
                targetReps: "8-10",
                targetRir: "1-2"
            },
            {
                slotId: "ua_2",
                title: "Second Exercise (3 hard sets of 8-12 reps)",
                primaryExerciseId: "chest_supported_row",
                availableExerciseIds: ["chest_supported_row", "one_arm_db_row", "machine_high_row"],
                targetSets: 3,
                targetReps: "8-12",
                targetRir: "0-1"
            },
            {
                slotId: "ua_3",
                title: "Third Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "cable_lateral_raise",
                availableExerciseIds: ["cable_lateral_raise", "db_lateral_raise_seated", "machine_lateral_raise"],
                targetSets: 3,
                targetReps: "12-15",
                targetRir: "0-2"
            },
            {
                slotId: "ua_4",
                title: "Fourth Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "lying_db_triceps",
                availableExerciseIds: ["lying_db_triceps", "triceps_rope", "w_bar_skullcrusher"],
                targetSets: 3,
                targetReps: "10-15",
                targetRir: "0-1"
            },
            {
                slotId: "ua_5",
                title: "Fifth Exercise (3 Hard Sets of 12-15 reps)",
                primaryExerciseId: "hammer_curl",
                availableExerciseIds: ["hammer_curl", "rope_curl", "scott_curl"],
                targetSets: 3,
                targetReps: "12-15",
                targetRir: "0-1"
            }
        ]
    },
    {
        id: "lower_a",
        name: "WORKOUT 2: LOWER A",
        description: "Foco Quadríceps/Posterior",
        exercises: [
            {
                slotId: "la_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "leg_press_unilateral",
                availableExerciseIds: ["leg_press_unilateral", "split_squat"],
                targetSets: 3,
                targetReps: "8-10",
                targetRir: "1-2"
            },
            {
                slotId: "la_2",
                title: "Second Exercise (3 hard sets of 8-10 reps)",
                primaryExerciseId: "single_leg_rdl",
                availableExerciseIds: ["single_leg_rdl", "stiff_unilateral", "glute_extension_machine"],
                targetSets: 3,
                targetReps: "8-10",
                targetRir: "1-2",
                notes: "DICA DE OURO: Coelho semiflexionado."
            },
            {
                slotId: "la_3",
                title: "Third Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "lying_leg_curl",
                availableExerciseIds: ["lying_leg_curl", "standing_leg_curl"],
                targetSets: 3,
                targetReps: "10-15",
                notes: "+ 5 parciais no último set."
            },
            {
                slotId: "la_4",
                title: "Fourth Exercise (3 Hard Sets of 12-15 reps)",
                primaryExerciseId: "adductor_machine",
                availableExerciseIds: ["adductor_machine", "copenhagen_plank"],
                targetSets: 3,
                targetReps: "12-15",
                targetRir: "0-1"
            },
            {
                slotId: "la_5",
                title: "Fifth Exercise (4 hard sets of 12-15 reps)",
                primaryExerciseId: "standing_calf_raise",
                availableExerciseIds: ["standing_calf_raise", "leg_press_calf_raise"],
                targetSets: 4,
                targetReps: "12-15",
                notes: "Pausa 2s embaixo."
            }
        ]
    },
    {
        id: "upper_b",
        name: "WORKOUT 3: UPPER B",
        description: "Foco Vertical E Bíceps",
        exercises: [
            {
                slotId: "ub_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "high_incline_db_press",
                availableExerciseIds: ["high_incline_db_press", "landmine_press"],
                targetSets: 3,
                targetReps: "8-10",
                targetRir: "0-2"
            },
            {
                slotId: "ub_2",
                title: "Second Exercise (3 hard sets of 8-12 reps)",
                primaryExerciseId: "neutral_grip_lat_pulldown",
                availableExerciseIds: ["neutral_grip_lat_pulldown", "single_arm_pulldown", "assisted_pull_up"],
                targetSets: 3,
                targetReps: "8-12",
                notes: "+ 4 parciais"
            },
            {
                slotId: "ub_3",
                title: "Third Exercise (3 hard sets of 10-12 reps)",
                primaryExerciseId: "decline_db_press",
                availableExerciseIds: ["decline_db_press", "machine_chest_press", "push_ups"],
                targetSets: 3,
                targetReps: "10-12",
                targetRir: "0-2"
            },
            {
                slotId: "ub_4",
                title: "Fourth Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "spider_curl",
                availableExerciseIds: ["spider_curl", "preacher_curl", "concentration_curl"],
                targetSets: 3,
                targetReps: "10-15",
                targetRir: "0-1"
            },
            {
                slotId: "ub_5",
                title: "Fifth Exercise (3 Hard Sets of 15-20 reps)",
                primaryExerciseId: "face_pulls",
                availableExerciseIds: ["face_pulls", "band_pull_aparts"],
                targetSets: 3,
                targetReps: "15-20",
                targetRir: "0-2"
            }
        ]
    },
    {
        id: "lower_b",
        name: "WORKOUT 4: LOWER B",
        description: "Glúteo E Unilateral",
        exercises: [
            {
                slotId: "lb_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "barbell_hip_thrust",
                availableExerciseIds: ["barbell_hip_thrust", "machine_glute_drive", "smith_hip_thrust"],
                targetSets: 3,
                targetReps: "8-10",
                targetRir: "1-2"
            },
            {
                slotId: "lb_2",
                title: "Second Exercise (3 hard sets of 8-10 reps/leg)",
                primaryExerciseId: "single_leg_press_b",
                availableExerciseIds: ["single_leg_press_b", "step_ups", "reverse_lunge"],
                targetSets: 3,
                targetReps: "8-10",
                notes: "Pés no alto."
            },
            {
                slotId: "lb_3",
                title: "Third Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "leg_extension",
                availableExerciseIds: ["leg_extension", "sissy_squat"],
                targetSets: 3,
                targetReps: "12-15",
                notes: "+ Dropset"
            },
            {
                slotId: "lb_4",
                title: "Fourth Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "seated_calf_raise",
                availableExerciseIds: ["seated_calf_raise", "smith_calf_raise"],
                targetSets: 3,
                targetReps: "12-15",
                targetRir: "0-1"
            },
            {
                slotId: "lb_5",
                title: "Fifth Exercise (3 hard sets of 15-20 reps)",
                primaryExerciseId: "dead_bug",
                availableExerciseIds: ["dead_bug", "plank", "pallof_press"],
                targetSets: 3,
                targetReps: "15-20",
                targetRir: "0-2"
            }
        ]
    },
    // --- STANDARD HYPERTROPHY WORKOUTS (No Scoliosis) ---
    {
        id: "std_upper_a",
        name: "WORKOUT 1: UPPER A",
        description: "Foco Em Tensão De Alongamento",
        exercises: [
            {
                slotId: "std_ua_1",
                title: "First Exercise (Warm-up and 3 hard sets of 6-10 reps)",
                primaryExerciseId: "std_incline_db_press",
                availableExerciseIds: ["std_incline_db_press", "std_machine_chest_press", "std_smith_incline_press"],
                targetSets: 3,
                targetReps: "8",
                targetRir: "2-1"
            },
            {
                slotId: "std_ua_2",
                title: "Second Exercise (3 hard sets of 8-12 reps)",
                primaryExerciseId: "std_chest_supported_row",
                availableExerciseIds: ["std_chest_supported_row", "std_one_arm_db_row", "std_cable_seated_row"],
                targetSets: 3,
                targetReps: "10",
                targetRir: "2-0"
            },
            {
                slotId: "std_ua_3",
                title: "Third Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "std_cable_lateral_raise",
                availableExerciseIds: ["std_cable_lateral_raise", "std_db_lateral_raise"],
                targetSets: 3,
                targetReps: "12",
                targetRir: "2-0",
                notes: "Só use halter se não tiver cabo."
            },
            {
                slotId: "std_ua_4",
                title: "Fourth Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "std_overhead_cable_triceps",
                availableExerciseIds: ["std_overhead_cable_triceps", "std_triceps_pushdown", "std_skullcrushers"],
                targetSets: 3,
                targetReps: "12",
                targetRir: "1-0"
            },
            {
                slotId: "std_ua_5",
                title: "Fifth Exercise (3 Hard Sets of 12-15 reps)",
                primaryExerciseId: "std_hammer_curl",
                availableExerciseIds: ["std_hammer_curl", "std_bayesian_curl"],
                targetSets: 3,
                targetReps: "12",
                targetRir: "1-0"
            }
        ]
    },
    {
        id: "std_lower_a",
        name: "WORKOUT 2: LOWER A",
        description: "Foco Quadríceps/Posterior",
        exercises: [
            {
                slotId: "std_la_1",
                title: "First Exercise (Warm-up and 3 hard sets of 6-10 reps)",
                primaryExerciseId: "std_hack_squat",
                availableExerciseIds: ["std_hack_squat", "std_leg_press_45", "std_smith_squat"],
                targetSets: 3,
                targetReps: "8",
                targetRir: "2-1"
            },
            {
                slotId: "std_la_2",
                title: "Second Exercise (3 hard sets of 8-10 reps)",
                primaryExerciseId: "std_rdl",
                availableExerciseIds: ["std_rdl", "std_stiff"],
                targetSets: 3,
                targetReps: "10",
                targetRir: "2-1",
                notes: "Usar Straps se necessário. Controlar a descida."
            },
            {
                slotId: "std_la_3",
                title: "Third Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "std_seated_leg_curl",
                availableExerciseIds: ["std_seated_leg_curl", "std_lying_leg_curl"],
                targetSets: 3,
                targetReps: "12",
                notes: "Tronco levemente à frente. + 5 parciais na última."
            },
            {
                slotId: "std_la_4",
                title: "Fourth Exercise (3 Hard Sets of 12-15 reps)",
                primaryExerciseId: "std_adductor",
                availableExerciseIds: ["std_adductor"],
                targetSets: 3,
                targetReps: "15",
                targetRir: "1-0"
            },
            {
                slotId: "std_la_5",
                title: "Fifth Exercise (4 hard sets of 12-15 reps)",
                primaryExerciseId: "std_standing_calf",
                availableExerciseIds: ["std_standing_calf"],
                targetSets: 4,
                targetReps: "15",
                notes: "Pausa 2s embaixo (alongamento)."
            }
        ]
    },
    {
        id: "std_upper_b",
        name: "WORKOUT 3: UPPER B",
        description: "Foco Vertical/Bíceps",
        exercises: [
            {
                slotId: "std_ub_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "std_db_ohp",
                availableExerciseIds: ["std_db_ohp", "std_machine_shoulder_press"],
                targetSets: 3,
                targetReps: "10",
                targetRir: "2-0"
            },
            {
                slotId: "std_ub_2",
                title: "Second Exercise (3 hard sets of 8-12 reps)",
                primaryExerciseId: "std_neutral_pulldown",
                availableExerciseIds: ["std_neutral_pulldown", "std_pull_ups"],
                targetSets: 3,
                targetReps: "10",
                notes: "Foco no cotovelo descendo. + 4 parciais embaixo."
            },
            {
                slotId: "std_ub_3",
                title: "Third Exercise (3 hard sets of 10-12 reps)",
                primaryExerciseId: "std_dip",
                availableExerciseIds: ["std_dip", "std_machine_chest_press", "std_decline_press"],
                targetSets: 3,
                targetReps: "10",
                targetRir: "2-0"
            },
            {
                slotId: "std_ub_4",
                title: "Fourth Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "std_incline_db_curl",
                availableExerciseIds: ["std_incline_db_curl"],
                targetSets: 3,
                targetReps: "12",
                targetRir: "1-0"
            },
            {
                slotId: "std_ub_5",
                title: "Fifth Exercise (3 Hard Sets of 15-20 reps)",
                primaryExerciseId: "std_face_pulls",
                availableExerciseIds: ["std_face_pulls"],
                targetSets: 3,
                targetReps: "15",
                targetRir: "2-0"
            }
        ]
    },
    {
        id: "std_lower_b",
        name: "WORKOUT 4: LOWER B",
        description: "Foco Glúteo/Unilateral",
        exercises: [
            {
                slotId: "std_lb_1",
                title: "First Exercise (Warm-up and 2 hard sets of 5-8 reps)",
                primaryExerciseId: "std_deadlift",
                availableExerciseIds: ["std_deadlift"],
                targetSets: 2,
                targetReps: "5",
                targetRir: "2-1",
                notes: "Apenas 2 séries pesadas. Descanse 3-5 minutos."
            },
            {
                slotId: "std_lb_2",
                title: "Second Exercise (3 hard sets of 8-10 reps/leg)",
                primaryExerciseId: "std_single_leg_press",
                availableExerciseIds: ["std_single_leg_press"],
                targetSets: 3,
                targetReps: "10",
                notes: "Pés no alto da plataforma (Foco Glúteo)."
            },
            {
                slotId: "std_lb_3",
                title: "Third Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "std_leg_extension",
                availableExerciseIds: ["std_leg_extension"],
                targetSets: 3,
                targetReps: "15",
                notes: "Controlado. + Dropset na última."
            },
            {
                slotId: "std_lb_4",
                title: "Fourth Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "std_seated_calf",
                availableExerciseIds: ["std_seated_calf"],
                targetSets: 3,
                targetReps: "15",
                targetRir: "1-0",
                notes: "Foco: Músculo Sóleo."
            },
            {
                slotId: "std_lb_5",
                title: "Fifth Exercise (3 hard sets of 15-20 reps)",
                primaryExerciseId: "std_cable_crunch",
                availableExerciseIds: ["std_cable_crunch"],
                targetSets: 3,
                targetReps: "15",
                targetRir: "2-0"
            }
        ]
    },
    {
        id: "stretching",
        name: "ALONGAMENTO / MOBILIDADE",
        description: "Rotina Diária (Pré-Treino ou Em Casa)",
        exercises: [
            {
                slotId: "str_1",
                title: "1. Chin Tucks (Reset Cervical)",
                primaryExerciseId: "stretch_chin_tucks",
                availableExerciseIds: ["stretch_chin_tucks", "stretch_chin_tucks_lying", "stretch_chin_tucks_wall", "stretch_chin_tucks_car"],
                targetSets: 3,
                targetReps: "10",
                notes: "Pré-Treino: 1x 10 | Em Casa: 3x 10 (a cada 2h)"
            },
            {
                slotId: "str_2",
                title: "2. Sciatic Sliders (Fio Dental Neural)",
                primaryExerciseId: "stretch_sciatic",
                availableExerciseIds: ["stretch_sciatic", "stretch_sciatic_supine", "stretch_sciatic_slump"],
                targetSets: 2,
                targetReps: "15",
                notes: "Pré: 1x 10-12 (Suave) | Casa: 2x 15 (Manhã/Noite)"
            },
            {
                slotId: "str_3",
                title: "3. Y-W-T Raises (Foco no 'W')",
                primaryExerciseId: "stretch_ywt",
                availableExerciseIds: ["stretch_ywt", "face_pulls", "band_pull_aparts", "stretch_blackburns"],
                targetSets: 3,
                targetReps: "15",
                notes: "Pré: 2x 15 | Casa: 3x 15"
            },
            {
                slotId: "str_4",
                title: "4. Glute Bridge (Acordar Glúteo)",
                primaryExerciseId: "stretch_glute_bridge",
                availableExerciseIds: ["stretch_glute_bridge", "stretch_cook_hip_lift", "stretch_single_bridge", "stretch_frog_pump"],
                targetSets: 3,
                targetReps: "10s",
                notes: "Pré: 2x 10s (Iso) | Casa: 3x 10s (Iso)"
            },
            {
                slotId: "str_5",
                title: "5. Bird-Dog (Estabilidade)",
                primaryExerciseId: "stretch_bird_dog",
                availableExerciseIds: ["stretch_bird_dog", "dead_bug", "stretch_plank_tap"],
                targetSets: 3,
                targetReps: "6-8",
                notes: "Pré: 2x 5/lado | Casa: 3x 6-8/lado"
            },
            {
                slotId: "str_6",
                title: "6. Exercícios Faciais (Em Casa)",
                primaryExerciseId: "facial_cheek_lift",
                availableExerciseIds: ["facial_cheek_lift", "facial_palatal_tongue_press"],
                targetSets: 2,
                targetReps: "15",
                notes: "Cheek Lift: 2x15 (60s descanso) | Tongue Press: 3x10 (30s descanso). Segure 5-10s cada rep."
            }
        ]
    },
    // --- ESCOLIOSE V2 WORKOUTS ---
    {
        id: "v2_upper_a",
        name: "WORKOUT 1: UPPER A",
        description: "Peito, Costas, Ombro, Tríceps",
        exercises: [
            {
                slotId: "v2_ua_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "v2_incline_db_press",
                availableExerciseIds: ["v2_incline_db_press"],
                targetSets: 3,
                targetReps: "12, 10, 10",
                targetRir: "2, 2, 1"
            },
            {
                slotId: "v2_ua_2",
                title: "Second Exercise (3 hard sets of 8-12 reps)",
                primaryExerciseId: "v2_chest_supported_row",
                availableExerciseIds: ["v2_chest_supported_row"],
                targetSets: 3,
                targetReps: "12, 10, 10",
                targetRir: "2, 1, 0-1"
            },
            {
                slotId: "v2_ua_3",
                title: "Third Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "v2_cable_lateral_raise_cuff",
                availableExerciseIds: ["v2_cable_lateral_raise_cuff"],
                targetSets: 3,
                targetReps: "15, 12, 10+Dropset",
                targetRir: "2, 1, 0"
            },
            {
                slotId: "v2_ua_4",
                title: "Fourth Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "v2_lying_db_triceps",
                availableExerciseIds: ["v2_lying_db_triceps"],
                targetSets: 3,
                targetReps: "12",
                targetRir: "1, 1, 0"
            },
            {
                slotId: "v2_ua_5",
                title: "Fifth Exercise (3 Hard Sets of 12-15 reps)",
                primaryExerciseId: "v2_hammer_curl",
                availableExerciseIds: ["v2_hammer_curl"],
                targetSets: 3,
                targetReps: "12, 10, 10",
                targetRir: "1, 0, 0"
            }
        ]
    },
    {
        id: "v2_lower_a",
        name: "WORKOUT 2: LOWER A",
        description: "Foco Quadríceps/Posterior",
        exercises: [
            {
                slotId: "v2_la_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "v2_leg_press_unilateral",
                availableExerciseIds: ["v2_leg_press_unilateral"],
                targetSets: 3,
                targetReps: "10",
                targetRir: "2, 1, 1"
            },
            {
                slotId: "v2_la_2",
                title: "Second Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "v2_hyperextension_45",
                availableExerciseIds: ["v2_hyperextension_45"],
                targetSets: 3,
                targetReps: "12",
                targetRir: "2, 2, 1",
                notes: "Queixo no peito (Sempre). Coluna Arredondada (Glúteo). Aperte o glúteo no topo."
            },
            {
                slotId: "v2_la_3",
                title: "Third Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "v2_lying_leg_curl",
                availableExerciseIds: ["v2_lying_leg_curl"],
                targetSets: 3,
                targetReps: "12",
                notes: "Quadril colado. + 5 parciais na última série."
            },
            {
                slotId: "v2_la_4",
                title: "Fourth Exercise (3 Hard Sets of 12-15 reps)",
                primaryExerciseId: "v2_adductor_machine",
                availableExerciseIds: ["v2_adductor_machine"],
                targetSets: 3,
                targetReps: "15",
                targetRir: "1, 1, 0"
            },
            {
                slotId: "v2_la_5",
                title: "Fifth Exercise (4 hard sets of 12-15 reps)",
                primaryExerciseId: "v2_standing_calf_raise",
                availableExerciseIds: ["v2_standing_calf_raise"],
                targetSets: 4,
                targetReps: "15",
                notes: "Pausa 2s embaixo."
            }
        ]
    },
    {
        id: "v2_upper_b",
        name: "WORKOUT 3: UPPER B",
        description: "Foco Vertical E Bíceps",
        exercises: [
            {
                slotId: "v2_ub_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "v2_high_incline_db_press",
                availableExerciseIds: ["v2_high_incline_db_press"],
                targetSets: 3,
                targetReps: "10",
                targetRir: "2, 1, 0"
            },
            {
                slotId: "v2_ub_2",
                title: "Second Exercise (3 hard sets of 8-12 reps)",
                primaryExerciseId: "v2_neutral_grip_pulldown",
                availableExerciseIds: ["v2_neutral_grip_pulldown"],
                targetSets: 3,
                targetReps: "10",
                notes: "Foco no cotovelo. Sem balanço. + 4 parciais na última."
            },
            {
                slotId: "v2_ub_3",
                title: "Third Exercise (3 hard sets of 10-12 reps)",
                primaryExerciseId: "v2_reverse_pec_deck",
                availableExerciseIds: ["v2_reverse_pec_deck"],
                targetSets: 3,
                targetReps: "12",
                targetRir: "2, 1, 0"
            },
            {
                slotId: "v2_ub_4",
                title: "Fourth Exercise (3 hard sets of 10-15 reps)",
                primaryExerciseId: "v2_spider_curl",
                availableExerciseIds: ["v2_spider_curl"],
                targetSets: 3,
                targetReps: "12",
                targetRir: "1, 0, 0"
            },
            {
                slotId: "v2_ub_5",
                title: "Fifth Exercise (3 Hard Sets of 10-12 reps)",
                primaryExerciseId: "v2_decline_db_press",
                availableExerciseIds: ["v2_decline_db_press"],
                targetSets: 3,
                targetReps: "10",
                targetRir: "2, 1, 0"
            }
        ]
    },
    {
        id: "v2_lower_b",
        name: "WORKOUT 4: LOWER B",
        description: "Glúteo E Unilateral",
        exercises: [
            {
                slotId: "v2_lb_1",
                title: "First Exercise (Warm-up and 3 hard sets of 8-10 reps)",
                primaryExerciseId: "v2_barbell_hip_thrust",
                availableExerciseIds: ["v2_barbell_hip_thrust"],
                targetSets: 3,
                targetReps: "10",
                targetRir: "2, 1, 1"
            },
            {
                slotId: "v2_lb_2",
                title: "Second Exercise (3 hard sets of 8-10 reps/leg)",
                primaryExerciseId: "v2_single_leg_press",
                availableExerciseIds: ["v2_single_leg_press"],
                targetSets: 3,
                targetReps: "10",
                notes: "Pés no alto."
            },
            {
                slotId: "v2_lb_3",
                title: "Third Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "v2_leg_extension",
                availableExerciseIds: ["v2_leg_extension"],
                targetSets: 3,
                targetReps: "15",
                notes: "Controlado. + Dropset na última."
            },
            {
                slotId: "v2_lb_4",
                title: "Fourth Exercise (3 hard sets of 12-15 reps)",
                primaryExerciseId: "v2_seated_calf_raise",
                availableExerciseIds: ["v2_seated_calf_raise"],
                targetSets: 3,
                targetReps: "15",
                targetRir: "1, 0, 0"
            },
            {
                slotId: "v2_lb_5",
                title: "Fifth Exercise (3 hard sets of 15-20 reps)",
                primaryExerciseId: "v2_dead_bug_isometric",
                availableExerciseIds: ["v2_dead_bug_isometric"],
                targetSets: 3,
                targetReps: "10/lado",
                targetRir: "2, 1, 0",
                notes: "Segure 5s cada lado. Peso Corpo."
            }
        ]
    }
];
