export interface ProcessStep {
  id: string;
  number: number;
  title: { en: string; es: string; hi: string };
  shortDesc: { en: string; es: string; hi: string };
  detailedDesc: { en: string; es: string; hi: string };
  icon: string;
  color: string;
  milestones: { en: string[]; es: string[]; hi: string[] };
}

export interface GlossaryTerm {
  term: string;
  definition: { en: string; es: string; hi: string };
  category: string;
}

export interface TimelineEvent {
  id: string;
  title: { en: string; es: string; hi: string };
  date: string;
  status: 'completed' | 'ongoing' | 'upcoming';
  desc: { en: string; es: string; hi: string };
}

export interface QuizQuestion {
  id: string;
  question: { en: string; es: string; hi: string };
  options: { en: string[]; es: string[]; hi: string[] };
  correctIndex: number;
  explanation: { en: string; es: string; hi: string };
  points: number;
}

export interface FAQItem {
  question: { en: string; es: string; hi: string };
  answer: { en: string; es: string; hi: string };
  category: string;
}

export const electionSteps: ProcessStep[] = [
  {
    id: "registration",
    number: 1,
    title: {
      en: "Voter Registration",
      es: "Registro de Votantes",
      hi: "मतदाता पंजीकरण"
    },
    shortDesc: {
      en: "First step to participate. Eligible citizens apply to get registered on the electoral roll.",
      es: "Primer paso para participar. Los ciudadanos elegibles solicitan registrarse en el padrón electoral.",
      hi: "भाग लेने के लिए पहला कदम। पात्र नागरिक मतदाता सूची में पंजीकरण के लिए आवेदन करते हैं।"
    },
    detailedDesc: {
      en: "Registration ensures that you are officially recognized as a voter in your constituency. Eligible citizens (usually 18+ years old, citizen of the country, and resident of the constituency) submit Form 6 or equivalent documentation to the Election Commission. This can be done online or offline. Once processed, your name is entered into the official voters' list, and you are issued a Voter Photo Identity Card (EPIC).",
      es: "El registro garantiza que sea reconocido oficialmente como votante en su distrito electoral. Los ciudadanos elegibles (generalmente mayores de 18 años, ciudadanos del país y residentes del distrito electoral) presentan el Formulario 6 o la documentación equivalente ante la Comisión Electoral. Esto se puede realizar de forma digital o física. Una vez procesado, su nombre se ingresa en la lista oficial de votantes y se le entrega una Credencial para Votar.",
      hi: "पंजीकरण यह सुनिश्चित करता है कि आप अपने निर्वाचन क्षेत्र में एक मतदाता के रूप में आधिकारिक तौर पर मान्यता प्राप्त हैं। पात्र नागरिक (आमतौर पर 18+ वर्ष, देश का नागरिक और निर्वाचन क्षेत्र का निवासी) चुनाव आयोग को फॉर्म 6 या समकक्ष दस्तावेज जमा करते हैं। यह ऑनलाइन या ऑफलाइन किया जा सकता है। प्रक्रिया पूरी होने के बाद, आपका नाम आधिकारिक मतदाता सूची में दर्ज किया जाता है और आपको एक मतदाता फोटो पहचान पत्र (EPIC) जारी किया जाता है।"
    },
    icon: "UserPlus",
    color: "blue",
    milestones: {
      en: ["Verify Eligibility", "Fill Registration Form", "Upload Required Documents", "Receive Voter ID (EPIC)"],
      es: ["Verificar Elegibilidad", "Llenar Formulario de Registro", "Subir Documentos Requeridos", "Recibir Credencial para Votar"],
      hi: ["पात्रता सत्यापित करें", "पंजीकरण फॉर्म भरें", "आवश्यक दस्तावेज अपलोड करें", "मतदाता पहचान पत्र (EPIC) प्राप्त करें"]
    }
  },
  {
    id: "verification",
    number: 2,
    title: {
      en: "Roll Verification",
      es: "Verificación de Padrón",
      hi: "सूची सत्यापन"
    },
    shortDesc: {
      en: "Checking details on the electoral rolls. Citizens check their names, details, and polling stations.",
      es: "Revisar los datos en el padrón electoral. Los ciudadanos comprueban sus nombres, datos y mesas electorales.",
      hi: "मतदाता सूची में विवरण की जाँच करना। नागरिक अपने नाम, विवरण और मतदान केंद्रों की जाँच करते हैं।"
    },
    detailedDesc: {
      en: "Before elections, the Election Commission publishes draft voter lists. Voters should inspect the rolls (often available online or at local booths) to verify that their details are correct and that their names are not accidentally omitted. If corrections are needed, or if a name is missing, voters can submit Form 8 for corrections or Form 6 to register before the final deadline.",
      es: "Antes de las elecciones, la Comisión Electoral publica borradores de la lista de votantes. Los votantes deben inspeccionar los padrones (disponibles en línea o en cabinas locales) para verificar que sus datos sean correctos y que sus nombres no hayan sido omitidos por error. Si se necesitan correcciones, los votantes pueden presentar el Formulario 8 para modificaciones o el Formulario 6 para registrarse antes de la fecha límite.",
      hi: "चुनाव से पहले, चुनाव आयोग मसौदा मतदाता सूची प्रकाशित करता है। मतदाताओं को यह सत्यापित करने के लिए सूचियों का निरीक्षण करना चाहिए कि उनके विवरण सही हैं और उनके नाम गलती से छूटे नहीं हैं। यदि सुधार की आवश्यकता है, या कोई नाम गायब है, तो मतदाता अंतिम समय सीमा से पहले सुधार के लिए फॉर्म 8 या पंजीकरण के लिए फॉर्म 6 जमा कर सकते हैं।"
    },
    icon: "CheckSquare",
    color: "indigo",
    milestones: {
      en: ["Search Name Online", "Verify Polling Booth", "Apply for Corrections", "Final Electoral Roll Publication"],
      es: ["Buscar Nombre en Línea", "Verificar Casilla Electoral", "Solicitar Correcciones", "Publicación del Padrón Electoral Final"],
      hi: ["ऑनलाइन नाम खोजें", "मतदान केंद्र का सत्यापन करें", "सुधार के लिए आवेदन करें", "अंतिम मतदाता सूची का प्रकाशन"]
    }
  },
  {
    id: "campaigning",
    number: 3,
    title: {
      en: "Political Campaigning",
      es: "Campaña Política",
      hi: "राजनीतिक चुनाव प्रचार"
    },
    shortDesc: {
      en: "Candidates and parties present their manifestos and reach out to voters to win support.",
      es: "Los candidatos y partidos presentan sus manifiestos y se acercan a los votantes para ganar apoyo.",
      hi: "उम्मीदवार और दल अपने घोषणापत्र प्रस्तुत करते हैं और समर्थन हासिल करने के लिए मतदाताओं से संपर्क करते हैं।"
    },
    detailedDesc: {
      en: "Once nominations are finalized, political campaigns kick off. Candidates hold rallies, debate, distribute leaflets, broadcast manifestos, and make door-to-door visits to share their vision and policies. A strict 'Model Code of Conduct' is enforced by the Election Commission to ensure fair play, prevent bribery, restrict government misuse of power, and mandate a quiet period (usually 48 hours) before voting begins.",
      es: "Una vez que se concretan las candidaturas oficiales, comienzan las campañas. Los candidatos realizan mítines, debaten, distribuyen folletos, transmiten propuestas y hacen visitas puerta a puerta. La Comisión Electoral aplica un estricto 'Código de Conducta' para garantizar el juego limpio, evitar sobornos, limitar el abuso de poder gubernamental y exigir una veda electoral (normalmente 48 horas) antes de que inicie la votación.",
      hi: "नामांकन तय होने के बाद, राजनीतिक प्रचार शुरू होता है। उम्मीदवार अपनी नीतियों को साझा करने के लिए रैलियां करते हैं, बहस करते हैं, पत्रक वितरित करते हैं, घोषणापत्र प्रसारित करते हैं और घर-घर जाकर संपर्क करते हैं। चुनाव आयोग द्वारा निष्पक्षता सुनिश्चित करने, रिश्वतखोरी रोकने, सरकारी मशीनरी के दुरुपयोग को प्रतिबंधित करने और मतदान शुरू होने से पहले एक शांत अवधि (आमतौर पर 48 घंटे की मौन अवधि) को अनिवार्य करने के लिए एक सख्त 'आदर्श आचार संहिता' लागू की जाती है।"
    },
    icon: "Megaphone",
    color: "purple",
    milestones: {
      en: ["Candidate Nomination", "Manifesto Launch", "Public Rallies & Debates", "Campaign Silence Period"],
      es: ["Nominación de Candidatos", "Lanzamiento de Manifiesto", "Mítines y Debates Públicos", "Período de Veda Electoral"],
      hi: ["उम्मीदवार का नामांकन", "घोषणापत्र का विमोचन", "जनसभाएं और बहस", "चुनाव प्रचार निषेध अवधि (मौन काल)"]
    }
  },
  {
    id: "voting",
    number: 4,
    title: {
      en: "Voting Day",
      es: "Día de la Votación",
      hi: "मतदान का दिन"
    },
    shortDesc: {
      en: "The core of democracy. Citizens head to polling stations to cast their ballots securely.",
      es: "El núcleo de la democracia. Los ciudadanos acuden a las casillas para emitir su voto de forma segura.",
      hi: "लोकतंत्र का मूल। नागरिक सुरक्षित रूप से अपना वोट डालने के लिए मतदान केंद्रों पर जाते हैं।"
    },
    detailedDesc: {
      en: "On election day, registered voters go to their designated polling booth. After identity verification by polling officers, an indelible ink mark is applied to the voter's finger. The voter enters the private voting compartment and casts their vote. In modern systems, this is done using Electronic Voting Machines (EVM) coupled with Voter Verifiable Paper Audit Trail (VVPAT) machines, or paper ballots. Special provisions exist for postal ballots for remote/essential workers.",
      es: "El día de la elección, los votantes registrados acuden a la casilla electoral asignada. Tras la verificación de identidad, se aplica tinta indeleble en el dedo del elector. El votante ingresa a la cabina secreta y emite su voto. En los sistemas modernos, esto se realiza mediante Urnas Electrónicas (EVM) acopladas a sistemas de Auditoría de Papel (VVPAT), o con boletas de papel. Existen disposiciones de voto por correo para personal de salud o seguridad.",
      hi: "मतदान के दिन, पंजीकृत मतदाता अपने निर्धारित मतदान केंद्र पर जाते हैं। मतदान अधिकारियों द्वारा पहचान सत्यापन के बाद, मतदाता की उंगली पर अमिट स्याही लगाई जाती है। मतदाता निजी मतदान कक्ष में प्रवेश करता है और अपना वोट डालता है। आधुनिक प्रणालियों में, यह इलेक्ट्रॉनिक वोटिंग मशीन (EVM) और वोटर वेरिफिएबल पेपर ऑडिट ट्रेल (VVPAT) मशीनों, या मतपत्रों का उपयोग करके किया जाता है। दूरदराज/आवश्यक सेवा कार्यकर्ताओं के लिए पोस्टल बैलट की विशेष व्यवस्था होती है।"
    },
    icon: "Vote",
    color: "amber",
    milestones: {
      en: ["Arrive at Booth", "Identity Verification", "Indelible Ink Application", "Cast Vote in Privacy Booth"],
      es: ["Llegar a la Casilla", "Verificación de Identidad", "Aplicación de Tinta Indeleble", "Votar en la Cabina Privada"],
      hi: ["बूथ पर पहुंचें", "पहचान का सत्यापन", "अमिट स्याही लगाना", "गोपनीय कक्ष में वोट डालना"]
    }
  },
  {
    id: "counting",
    number: 5,
    title: {
      en: "Vote Counting",
      es: "Conteo de Votos",
      hi: "मतगणना"
    },
    shortDesc: {
      en: "Security seals are broken, and votes are counted in the presence of candidate agents.",
      es: "Se rompen los sellos de seguridad y se cuentan los votos ante los representantes de los candidatos.",
      hi: "सुरक्षा सील तोड़ी जाती है और उम्मीदवारों के एजेंटों की उपस्थिति में वोटों की गिनती की जाती है।"
    },
    detailedDesc: {
      en: "Once voting finishes, EVMs and ballot boxes are sealed under tight security and stored in strongrooms. On counting day, in secure halls and under CCTV surveillance, the seals are broken in front of candidates' official representatives. The votes from each machine or ballot box are counted, logged, and verified round-by-round. Any discrepancy in EVM counts can be audited using the VVPAT paper slips of randomly selected booths.",
      es: "Una vez concluida la votación, las urnas electrónicas y los paquetes electorales se sellan bajo estricta seguridad y se guardan en bodegas resguardadas. El día del cómputo, en salas vigiladas, los sellos se abren ante los representantes autorizados. Los votos de cada urna se cuentan y registran ronda por ronda. Cualquier discrepancia en las máquinas puede auditarse utilizando los talones de papel del sistema VVPAT de casillas seleccionadas al azar.",
      hi: "मतदान समाप्त होने के बाद, EVM और मतपेटी को कड़ी सुरक्षा में सील कर दिया जाता है और स्ट्रांगरूम में सुरक्षित रखा जाता है। मतगणना के दिन, सुरक्षित हॉलों में और सीसीटीवी की निगरानी में, उम्मीदवारों के आधिकारिक प्रतिनिधियों के सामने सील तोड़ी जाती है। प्रत्येक मशीन या मतपेटी से वोटों की गिनती की जाती है, उन्हें दर्ज किया जाता है और दौर-दर-दौर सत्यापित किया जाता है। किसी भी विसंगति के मामले में, बेतरतीब ढंग से चुने गए बूथों की VVPAT पर्चियों से मिलान किया जाता है।"
    },
    icon: "Calculator",
    color: "teal",
    milestones: {
      en: ["Secure Strongroom Storage", "Seal Verification", "Round-by-Round Counting", "VVPAT Slip Audit Check"],
      es: ["Resguardo en Bodegas Especiales", "Verificación de Sellos", "Conteo Ronda por Ronda", "Auditoría de Talones VVPAT"],
      hi: ["सुरक्षित स्ट्रांगरूम भंडारण", "सील का सत्यापन", "दौर-दर-दौर गणना", "VVPAT पर्ची ऑडिट जांच"]
    }
  },
  {
    id: "results",
    number: 6,
    title: {
      en: "Results & Declaration",
      es: "Declaración de Resultados",
      hi: "परिणामों की घोषणा"
    },
    shortDesc: {
      en: "The winner is officially declared, certified, and prepares to assume office.",
      es: "El ganador es declarado oficialmente, certificado y se prepara para asumir el cargo.",
      hi: "विजेता की आधिकारिक घोषणा की जाती है, प्रमाण पत्र दिया जाता है और वे पद संभालने की तैयारी करते हैं।"
    },
    detailedDesc: {
      en: "After counting all votes, the Returning Officer compiles the final scores. The candidate with the highest number of valid votes is declared elected (under First-Past-The-Post systems). The Election Commission issues a certificate of election to the winner. Once all results are consolidated, a gazette notification is issued, paving the way for the formation of the new government or legislature.",
      es: "Tras contar todos los votos, el Funcionario Electoral compila los resultados finales. El candidato con el mayor número de votos válidos es declarado electo. La Comisión Electoral emite una constancia de mayoría al ganador. Una vez que se consolidan todos los resultados, se publica en el boletín oficial, abriendo el camino para la formación del nuevo gobierno.",
      hi: "सभी वोटों की गिनती के बाद, रिटर्निंग ऑफिसर अंतिम परिणामों को संकलित करता है। सबसे अधिक वैध वोट प्राप्त करने वाले उम्मीदवार को निर्वाचित घोषित किया जाता है। चुनाव आयोग विजेता को निर्वाचन प्रमाण पत्र जारी करता है। सभी परिणाम समेकित होने के बाद, राजपत्र अधिसूचना जारी की जाती है, जिससे नई सरकार या विधायिका के गठन का मार्ग प्रशस्त होता है।"
    },
    icon: "Award",
    color: "emerald",
    milestones: {
      en: ["Final Compilation", "Issue of Election Certificate", "Official Gazette Notification", "Government Formation"],
      es: ["Compilación Final de Actas", "Emisión de Constancia de Mayoría", "Publicación en Diario Oficial", "Formación de Gobierno"],
      hi: ["अंतिम संकलन", "निर्वाचन प्रमाण पत्र जारी करना", "आधिकारिक राजपत्र अधिसूचना", "सरकार का गठन"]
    }
  }
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Voter ID",
    definition: {
      en: "An official identity document issued by the Election Commission that proves you are a registered voter.",
      es: "Un documento oficial de identidad emitido por la Comisión Electoral que acredita que eres un votante registrado.",
      hi: "चुनाव आयोग द्वारा जारी किया गया एक आधिकारिक पहचान दस्तावेज जो यह साबित करता है कि आप एक पंजीकृत मतदाता हैं।"
    },
    category: "Documents"
  },
  {
    term: "Constituency",
    definition: {
      en: "A specific geographical area represented by an elected official in a legislative body.",
      es: "Un área geográfica específica representada por un funcionario electo en un órgano legislativo.",
      hi: "एक विशिष्ट भौगोलिक क्षेत्र जिसका प्रतिनिधित्व विधायी निकाय में एक निर्वाचित अधिकारी द्वारा किया जाता है।"
    },
    category: "Structure"
  },
  {
    term: "EVM",
    definition: {
      en: "Electronic Voting Machine. A device used to record votes electronically instead of paper ballots.",
      es: "Máquina de Votación Electrónica. Un dispositivo utilizado para registrar los votos de forma electrónica en lugar de boletas de papel.",
      hi: "इलेक्ट्रॉनिक वोटिंग मशीन। मतपत्रों के स्थान पर इलेक्ट्रॉनिक रूप से वोट रिकॉर्ड करने के लिए उपयोग किया जाने वाला उपकरण।"
    },
    category: "Technology"
  },
  {
    term: "VVPAT",
    definition: {
      en: "Voter Verifiable Paper Audit Trail. An independent verification system attached to EVMs that lets voters verify their vote was cast correctly via a paper slip.",
      es: "Rastro de Auditoría de Papel Verificable por el Votante. Un sistema de verificación acoplado a las EVM que permite a los votantes comprobar su voto mediante un talón impreso.",
      hi: "वोटर वेरिफिएबल पेपर ऑडिट ट्रेल। EVM से जुड़ी एक स्वतंत्र सत्यापन प्रणाली जो मतदाताओं को यह सत्यापित करने देती है कि उनका वोट सही तरीके से डाला गया है या नहीं।"
    },
    category: "Technology"
  },
  {
    term: "Postal Ballot",
    definition: {
      en: "A ballot paper sent to a voter by mail, used by individuals who are unable to go to a polling station in person (e.g. military personnel, remote workers).",
      es: "Una boleta electoral enviada por correo, utilizada por personas que no pueden acudir en persona a una casilla (por ejemplo, personal militar).",
      hi: "डाक मतपत्र। डाक द्वारा मतदाता को भेजा गया मतपत्र, जिसका उपयोग उन व्यक्तियों द्वारा किया जाता है जो व्यक्तिगत रूप से मतदान केंद्र पर जाने में असमर्थ हैं।"
    },
    category: "Voting Methods"
  },
  {
    term: "NOTA",
    definition: {
      en: "'None Of The Above'. A ballot option that allows voters to officially register their disapproval of all competing candidates.",
      es: "'Ninguno de los anteriores'. Opción en la boleta que permite a los votantes registrar oficialmente su rechazo hacia todos los candidatos en contienda.",
      hi: "'इनमें से कोई नहीं' (नोटा)। मतपत्र पर एक विकल्प जो मतदाताओं को सभी प्रतिस्पर्धी उम्मीदवारों को अस्वीकार करने का अधिकार देता है।"
    },
    category: "Voting Options"
  },
  {
    term: "Election Commission",
    definition: {
      en: "The independent governmental body responsible for organizing, conducting, and supervising all national and state elections.",
      es: "El órgano gubernamental independiente encargado de organizar, realizar y supervisar todas las elecciones nacionales y estatales.",
      hi: "सभी राष्ट्रीय और राज्यीय चुनावों के आयोजन, संचालन और पर्यवेक्षण के लिए जिम्मेदार स्वतंत्र सरकारी निकाय (चुनाव आयोग)।"
    },
    category: "Administration"
  },
  {
    term: "Model Code of Conduct",
    definition: {
      en: "A set of guidelines issued by the Election Commission to regulate the conduct of political parties and candidates during elections.",
      es: "Conjunto de directrices emitidas por la Comisión Electoral para regular el comportamiento de los partidos políticos y candidatos durante los comicios.",
      hi: "चुनावों के दौरान राजनीतिक दलों और उम्मीदवारों के आचरण को विनियमित करने के लिए चुनाव आयोग द्वारा जारी दिशा-निर्देशों का एक सेट (आदर्श आचार संहिता)।"
    },
    category: "Administration"
  },
  {
    term: "Electoral Roll",
    definition: {
      en: "The official list of all citizens who are registered and eligible to vote in a particular election.",
      es: "La lista oficial de todos los ciudadanos que están registrados y son elegibles para votar en una elección específica.",
      hi: "उन सभी नागरिकों की आधिकारिक सूची जो किसी विशेष चुनाव में मतदान करने के लिए पंजीकृत और पात्र हैं (मतदाता सूची)।"
    },
    category: "Structure"
  },
  {
    term: "Indelible Ink",
    definition: {
      en: "A semi-permanent violet ink applied to the voter's finger to prevent double voting and voting fraud.",
      es: "Una tinta violeta semipermanente que se aplica en el dedo del votante para evitar el voto doble y el fraude electoral.",
      hi: "दोहरा मतदान और चुनावी धोखाधड़ी को रोकने के लिए मतदाता की उंगली पर लगाई जाने वाली अर्ध-स्थायी बैंगनी स्याही (अमिट स्याही)।"
    },
    category: "Security"
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: "1",
    title: {
      en: "Electoral Roll Update",
      es: "Actualización de Lista Electoral",
      hi: "मतदाता सूची अद्यतनीकरण"
    },
    date: "2026-06-10",
    status: "ongoing",
    desc: {
      en: "The Election Commission begins verifying and accepting voter registration forms online and offline.",
      es: "La Comisión Electoral comienza a verificar y recibir solicitudes de inscripción en línea y en oficinas.",
      hi: "चुनाव आयोग ऑनलाइन और ऑफलाइन मतदाता पंजीकरण फॉर्मों का सत्यापन और उन्हें स्वीकार करना शुरू कर रहा है।"
    }
  },
  {
    id: "2",
    title: {
      en: "Notification of Election",
      es: "Notificación Oficial de Elecciones",
      hi: "चुनाव की अधिसूचना"
    },
    date: "2026-06-25",
    status: "upcoming",
    desc: {
      en: "Official gazette notification is issued, publicizing constituency boundaries and schedules.",
      es: "Se publica la notificación oficial en el boletín, detallando fechas clave y distritos electorales.",
      hi: "आधिकारिक राजपत्र अधिसूचना जारी की जाएगी, जिसमें निर्वाचन क्षेत्र की सीमाओं और कार्यक्रमों का प्रचार किया जाएगा।"
    }
  },
  {
    id: "3",
    title: {
      en: "Candidate Nominations Open",
      es: "Apertura de Registro de Candidatos",
      hi: "उम्मीदवारों के नामांकन की शुरुआत"
    },
    date: "2026-07-02",
    status: "upcoming",
    desc: {
      en: "Candidates submit their nomination papers, affidavits, and security deposits to returning officers.",
      es: "Los candidatos entregan su documentación, declaraciones patrimoniales y depósitos ante la autoridad.",
      hi: "उम्मीदवार रिटर्निंग अधिकारियों को अपने नामांकन पत्र, हलफनामा और सुरक्षा राशि जमा करेंगे।"
    }
  },
  {
    id: "4",
    title: {
      en: "Scrutiny of Nominations",
      es: "Escrutinio de Candidaturas",
      hi: "नामांकन पत्रों की जांच"
    },
    date: "2026-07-10",
    status: "upcoming",
    desc: {
      en: "Returning officers inspect and verify candidate credentials, allowing or rejecting nominations.",
      es: "Los funcionarios electorales revisan los expedientes de candidatos, aceptando o rechazando registros.",
      hi: "रिटर्निंग अधिकारी उम्मीदवारों के क्रेडेंशियल्स का निरीक्षण और सत्यापन करेंगे, नामांकनों को स्वीकार या अस्वीकार करेंगे।"
    }
  },
  {
    id: "5",
    title: {
      en: "Campaigning Silence Period Begins",
      es: "Inicio de Veda Electoral (Silencio)",
      hi: "चुनाव प्रचार निषेध अवधि (मौन काल) की शुरुआत"
    },
    date: "2026-07-28",
    status: "upcoming",
    desc: {
      en: "48 hours of silence mandatory before voting day. Rallies and media ads are prohibited.",
      es: "Obligatorio 48 horas antes del día del voto. Quedan prohibidos mítines y publicidad en medios.",
      hi: "मतदान के दिन से 48 घंटे पहले मौन अवधि अनिवार्य है। रैलियों और मीडिया विज्ञापनों पर प्रतिबंध रहेगा।"
    }
  },
  {
    id: "6",
    title: {
      en: "Voting Day (Phase 1)",
      es: "Día del Voto (Fase 1)",
      hi: "मतदान का दिन (चरण 1)"
    },
    date: "2026-07-30",
    status: "upcoming",
    desc: {
      en: "Voters go to the polling booths to cast votes. EVM systems active.",
      es: "Los electores acuden a las urnas a votar. Sistemas EVM activos.",
      hi: "मतदाता वोट डालने के लिए मतदान केंद्रों पर जाएंगे। EVM सिस्टम सक्रिय होंगे।"
    }
  },
  {
    id: "7",
    title: {
      en: "Counting of Votes",
      es: "Conteo y Cómputo",
      hi: "मतगणना"
    },
    date: "2026-08-05",
    status: "upcoming",
    desc: {
      en: "Official security seals are verified, counting begins, and live updates are tracked.",
      es: "Se validan los sellos de seguridad oficiales, comienza el cómputo y se muestran cifras en vivo.",
      hi: "आधिकारिक सुरक्षा सीलों का सत्यापन किया जाएगा, मतगणना शुरू होगी और लाइव अपडेट ट्रैक किए जाएंगे।"
    }
  }
];

export const quizQuestions: QuizQuestion[] = [
  // Beginner
  {
    id: "q1",
    question: {
      en: "What is the minimum age required to vote in national elections in most democratic countries?",
      es: "¿Cuál es la edad mínima requerida para votar en elecciones nacionales en la mayoría de los países?",
      hi: "अधिकांश लोकतांत्रिक देशों में राष्ट्रीय चुनावों में मतदान करने के लिए आवश्यक न्यूनतम आयु क्या है?"
    },
    options: {
      en: ["16 years old", "18 years old", "21 years old", "25 years old"],
      es: ["16 años de edad", "18 años de edad", "21 años de edad", "25 años de edad"],
      hi: ["16 वर्ष", "18 वर्ष", "21 वर्ष", "25 वर्ष"]
    },
    correctIndex: 1,
    explanation: {
      en: "In most democracies, citizens become eligible to vote upon turning 18 years of age.",
      es: "En la mayoría de las democracias, los ciudadanos tienen derecho al voto al cumplir 18 años.",
      hi: "अधिकांश लोकतंत्रों में, नागरिक 18 वर्ष की आयु पूरी करने पर मतदान करने के पात्र हो जाते हैं।"
    },
    points: 10
  },
  {
    id: "q2",
    question: {
      en: "What does the abbreviation 'EVM' stand for?",
      es: "¿Qué significan las siglas 'EVM' en el contexto electoral?",
      hi: "चुनावी संदर्भ में 'EVM' का पूर्ण रूप क्या है?"
    },
    options: {
      en: ["Electronic Voting Method", "Electronic Voting Machine", "Electors Verification Manual", "Efficient Voter Measurement"],
      es: ["Método de Votación Electrónico", "Máquina de Votación Electrónica", "Manual de Verificación de Electores", "Medida Eficiente del Votante"],
      hi: ["इलेक्ट्रॉनिक वोटिंग मेथड", "इलेक्ट्रॉनिक वोटिंग मशीन", "इलेक्टर्स वेरिफिकेशन मैनुअल", "एफिशिएंट वोटर मेजरमेंट"]
    },
    correctIndex: 1,
    explanation: {
      en: "EVM stands for Electronic Voting Machine, which is a device used to record votes electronically.",
      es: "EVM significa Máquina de Votación Electrónica, que es un dispositivo utilizado para capturar los sufragios electrónicamente.",
      hi: "EVM का मतलब इलेक्ट्रॉनिक वोटिंग मशीन है, जो इलेक्ट्रॉनिक रूप से वोट रिकॉर्ड करने के लिए इस्तेमाल किया जाने वाला उपकरण है।"
    },
    points: 10
  },
  {
    id: "q3",
    question: {
      en: "Which color ink is marked on a voter's finger to prevent duplicate voting?",
      es: "¿De qué color es la tinta que se aplica en el dedo del votante para evitar el doble voto?",
      hi: "दोहरे मतदान को रोकने के लिए मतदाता की उंगली पर किस रंग की स्याही लगाई जाती है?"
    },
    options: {
      en: ["Red Ink", "Black Ink", "Indelible Violet Ink", "Green Ink"],
      es: ["Tinta Roja", "Tinta Negra", "Tinta Violeta Indeleble", "Tinta Verde"],
      hi: ["लाल स्याही", "काली स्याही", "अमिट बैंगनी स्याही", "हरी स्याही"]
    },
    correctIndex: 2,
    explanation: {
      en: "Indelible violet ink containing silver nitrate is marked on the voter's left forefinger. It reacts with skin oils and light, leaving a semi-permanent stain.",
      es: "Se coloca tinta violeta indeleble con nitrato de plata en el dedo índice del votante. Reacciona con la piel y la luz, dejando una mancha semipermanente.",
      hi: "मतदाता की बाईं तर्जनी पर अमिट बैंगनी स्याही लगाई जाती है। यह त्वचा और प्रकाश के साथ प्रतिक्रिया करती है, जिससे एक अर्ध-स्थायी निशान छूट जाता है।"
    },
    points: 10
  },
  // Intermediate
  {
    id: "q4",
    question: {
      en: "What is the purpose of the VVPAT machine connected to the EVM?",
      es: "¿Cuál es el propósito del sistema VVPAT conectado a la urna electrónica (EVM)?",
      hi: "EVM से जुड़ी VVPAT मशीन का उद्देश्य क्या है?"
    },
    options: {
      en: [
        "To speed up the counting process",
        "To allow voters to verify their vote via a printed slip in a glass window",
        "To enable remote voting via internet",
        "To print receipt leaflets for the voter to take home"
      ],
      es: [
        "Acelerar el conteo de los votos",
        "Permitir que los votantes verifiquen su sufragio con un comprobante en una ventana de vidrio",
        "Habilitar el voto a distancia por internet",
        "Imprimir recibos para que el elector se los lleve a casa"
      ],
      hi: [
        "मतगणना प्रक्रिया को तेज करना",
        "मतदाताओं को कांच की खिड़की में एक मुद्रित पर्ची के माध्यम से अपने वोट को सत्यापित करने की अनुमति देना",
        "इंटरनेट के माध्यम से दूरस्थ मतदान सक्षम करना",
        "मतदाता को घर ले जाने के लिए रसीद पर्ची प्रिंट करके देना"
      ]
    },
    correctIndex: 1,
    explanation: {
      en: "The Voter Verifiable Paper Audit Trail (VVPAT) prints a slip showing the candidate voted for, displaying it behind a glass screen for 7 seconds to build trust and audit capability.",
      es: "La Venta de Auditoría VVPAT imprime un comprobante que muestra al candidato elegido, exhibiéndolo por 7 segundos detrás de un visor para brindar transparencia.",
      hi: "वोटर वेरिफिएबल पेपर ऑडिट ट्रेल (VVPAT) एक पर्ची प्रिंट करती है जिसमें वोट किए गए उम्मीदवार का नाम दिखता है, और इसे 7 सेकंड के लिए एक ग्लास स्क्रीन के पीछे प्रदर्शित किया जाता है।"
    },
    points: 15
  },
  {
    id: "q5",
    question: {
      en: "What does the option 'NOTA' on a ballot represent?",
      es: "¿Qué representa la opción 'NOTA' en una boleta de votación?",
      hi: "मतपत्र पर 'नोटा' (NOTA) विकल्प क्या दर्शाता है?"
    },
    options: {
      en: ["National Office of Voter Affairs", "None Of The Above", "Notice of Temporary Abstention", "Nomination of Trustworthy Agent"],
      es: ["Oficina Nacional de Asuntos del Votante", "Ninguno De Los Anteriores", "Aviso de Abstención Temporal", "Nominación de Representante de Confianza"],
      hi: ["नेशनल ऑफिस ऑफ वोटर अफेयर्स", "इनमें से कोई नहीं (नोटा)", "नोटिस ऑफ टेम्परेरी एब्स्टेंशन", "नॉमिनेशन ऑफ ट्रस्टवर्दी एजेंट"]
    },
    correctIndex: 1,
    explanation: {
      en: "NOTA stands for 'None Of The Above'. It gives voters the right to reject all candidates in the election officially.",
      es: "NOTA significa 'Ninguno De Los Anteriores' (None Of The Above). Da a los electores el derecho de expresar formalmente su rechazo a todos los candidatos.",
      hi: "नोटा (NOTA) का अर्थ 'इनमें से कोई नहीं' है। यह मतदाताओं को चुनाव में सभी उम्मीदवारों को आधिकारिक तौर पर खारिज करने का अधिकार देता है।"
    },
    points: 15
  },
  {
    id: "q6",
    question: {
      en: "What is the 'Model Code of Conduct' in elections?",
      es: "¿Qué es el 'Código de Conducta' o veda en las elecciones?",
      hi: "चुनावों में 'आदर्श आचार संहिता' क्या है?"
    },
    options: {
      en: [
        "A handbook on how voters should behave at the polling station",
        "A set of rules for election officials to count votes",
        "Guidelines issued to political parties and candidates to ensure clean, free, and fair campaigns",
        "Laws detailing penalties for political funding structures"
      ],
      es: [
        "Un folleto de comportamiento para los votantes en la casilla",
        "Normas para que los funcionarios de casilla cuenten los votos",
        "Pautas dictadas para partidos y candidatos para asegurar campañas limpias, libres y equitativas",
        "Leyes que detallan las sanciones para las estructuras de financiamiento"
      ],
      hi: [
        "एक पुस्तिका कि मतदाताओं को मतदान केंद्र पर कैसा व्यवहार करना चाहिए",
        "चुनाव अधिकारियों द्वारा वोटों की गिनती के नियमों का एक सेट",
        "स्वच्छ, स्वतंत्र और निष्पक्ष प्रचार सुनिश्चित करने के लिए राजनीतिक दलों और उम्मीदवारों को जारी किए गए दिशानिर्देश",
        "राजनीतिक फंडिंग संरचनाओं के लिए दंड का विवरण देने वाले कानून"
      ]
    },
    correctIndex: 2,
    explanation: {
      en: "The Model Code of Conduct governs speeches, rallies, polling booth activities, and governmental declarations once elections are announced to secure an even playing field.",
      es: "Regula discursos, propaganda, casillas electorales y anuncios gubernamentales desde el llamado a las urnas para asegurar condiciones equitativas.",
      hi: "आदर्श आचार संहिता चुनावों की घोषणा होने के बाद भाषणों, रैलियों, मतदान केंद्रों की गतिविधियों और सरकारी घोषणाओं को नियंत्रित करती है ताकि सभी को समान अवसर मिल सके।"
    },
    points: 15
  },
  // Advanced
  {
    id: "q7",
    question: {
      en: "In a First-Past-The-Post (FPTP) electoral system, how is the winner of a constituency determined?",
      es: "En un sistema electoral de Mayoría Relativa (FPTP), ¿cómo se determina al ganador de un distrito?",
      hi: "फर्स्ट-पास्ट-द-पोस्ट (FPTP) चुनावी प्रणाली में, किसी निर्वाचन क्षेत्र का विजेता कैसे निर्धारित किया जाता है?"
    },
    options: {
      en: [
        "The candidate who obtains more than 50% of the total cast votes",
        "The candidate who secures the highest number of votes, regardless of whether it is a majority or not",
        "The candidate selected by a secondary run-off vote between the top two contenders",
        "The candidate representing the party with the most aggregate national votes"
      ],
      es: [
        "El candidato que obtiene más del 50% de los votos emitidos",
        "El candidato que logra el mayor número de votos, sin importar si alcanza la mayoría absoluta o no",
        "El candidato elegido en una segunda vuelta entre los dos primeros competidores",
        "El candidato del partido que obtuvo más votos a nivel nacional"
      ],
      hi: [
        "उम्मीदवार जिसने कुल डाले गए मतों का 50% से अधिक प्राप्त किया हो",
        "उम्मीदवार जो मतों की सबसे अधिक संख्या प्राप्त करता है, भले ही वह बहुमत हो या न हो",
        "शीर्ष दो दावेदारों के बीच दूसरे दौर के मतदान द्वारा चुना गया उम्मीदवार",
        "राष्ट्रीय स्तर पर सबसे अधिक कुल वोट प्राप्त करने वाले दल का प्रतिनिधित्व करने वाला उम्मीदवार"
      ]
    },
    correctIndex: 1,
    explanation: {
      en: "Under First-Past-The-Post (FPTP) / Plurality system, the candidate with the highest number of votes wins the seat, even if they score below 50% of the total votes.",
      es: "En el sistema de Mayoría Relativa (FPTP), el candidato con más sufragios gana el escaño, incluso si no supera el 50% del total de votos registrados.",
      hi: "फर्स्ट-पास्ट-द-पोस्ट (FPTP) प्रणाली के तहत, सबसे अधिक वोट पाने वाला उम्मीदवार सीट जीतता है, भले ही वह कुल वोटों के 50% से कम हो।"
    },
    points: 20
  },
  {
    id: "q8",
    question: {
      en: "What is the primary function of a Returning Officer (RO) in an election?",
      es: "¿Cuál es la función principal de un Vocal Ejecutivo o Funcionario Electoral Principal (RO) en un distrito?",
      hi: "चुनाव में रिटर्निंग ऑफिसर (RO) का प्राथमिक कार्य क्या होता है?"
    },
    options: {
      en: [
        "To write the political party election manifestos",
        "To manage the central national voter roll databases",
        "To supervise the conduct of elections, vote counting, and declare results in a specific constituency",
        "To police the boundaries and assign security forces to the polling booths"
      ],
      es: [
        "Redactar los manifiestos electorales de los partidos políticos",
        "Administrar las bases de datos del padrón electoral nacional",
        "Supervisar las elecciones, coordinar el conteo y declarar al ganador en un distrito específico",
        "Vigilar fronteras y asignar fuerzas de seguridad a las casillas"
      ],
      hi: [
        "राजनीतिक दल के चुनाव घोषणापत्र लिखना",
        "केंद्रीय राष्ट्रीय मतदाता सूची डेटाबेस का प्रबंधन करना",
        "एक विशिष्ट निर्वाचन क्षेत्र में चुनाव के संचालन, मतगणना की निगरानी करना और परिणाम घोषित करना",
        "सीमाओं की निगरानी करना और मतदान केंद्रों पर सुरक्षा बल तैनात करना"
      ]
    },
    correctIndex: 2,
    explanation: {
      en: "A Returning Officer is designated for each constituency by the Election Commission. They oversee nominations, setup booths, supervise polling, coordinate counting, and declare outcomes.",
      es: "El Funcionario Electoral Principal es asignado por la Comisión para supervisar nominaciones, habilitar casillas, coordinar el cómputo y formalizar resultados.",
      hi: "चुनाव आयोग द्वारा प्रत्येक निर्वाचन क्षेत्र के लिए एक रिटर्निंग ऑफिसर मनोनीत किया जाता है। वे नामांकन, बूथों की स्थापना, मतदान की निगरानी, मतगणना और परिणाम घोषित करने का कार्य करते हैं।"
    },
    points: 20
  }
];

export const faqData: FAQItem[] = [
  {
    question: {
      en: "Who is eligible to register to vote?",
      es: "¿Quién es elegible para registrarse para votar?",
      hi: "मतदान करने के लिए पंजीकरण करने के लिए कौन पात्र है?"
    },
    answer: {
      en: "You are generally eligible to vote if you are a citizen of the country, at least 18 years of age on the qualifying date, and a resident in the constituency where you wish to register.",
      es: "Por lo general, eres elegible si eres ciudadano del país, tienes al menos 18 años cumplidos a la fecha de corte y resides en el distrito donde deseas registrarte.",
      hi: "आमतौर पर आप मतदान करने के पात्र हैं यदि आप देश के नागरिक हैं, पात्रता तिथि को कम से कम 18 वर्ष की आयु के हैं, और उस निर्वाचन क्षेत्र के निवासी हैं जहां आप पंजीकरण करना चाहते हैं।"
    },
    category: "Eligibility"
  },
  {
    question: {
      en: "Can I vote if I do not have my Voter ID (EPIC) card on election day?",
      es: "¿Puedo votar si no tengo mi credencial para votar (EPIC) el día de la elección?",
      hi: "यदि मेरे पास मतदान के दिन मतदाता पहचान पत्र (EPIC) कार्ड नहीं है, तो क्या मैं मतदान कर सकता हूँ?"
    },
    answer: {
      en: "Yes, as long as your name is listed on the official electoral roll. You can present alternative approved government-issued photo identity documents (e.g. Passport, Driver's License, Aadhaar, National Identity Card).",
      es: "Sí, siempre y cuando tu nombre figure en el padrón electoral oficial. Puedes presentar otras identificaciones oficiales con fotografía (por ejemplo, pasaporte, licencia de conducir).",
      hi: "हाँ, बशर्ते आपका नाम आधिकारिक मतदाता सूची में शामिल हो। आप वैकल्पिक रूप से स्वीकृत सरकारी फोटो पहचान दस्तावेज (जैसे पासपोर्ट, ड्राइविंग लाइसेंस, आधार कार्ड) प्रस्तुत कर सकते हैं।"
    },
    category: "Voting Process"
  },
  {
    question: {
      en: "What should I do if my name is missing from the voters' list?",
      es: "¿Qué debo hacer si mi nombre no aparece en la lista de votantes?",
      hi: "यदि मेरा नाम मतदाता सूची से गायब है तो मुझे क्या करना चाहिए?"
    },
    answer: {
      en: "If elections are not active or the registration window is open, you can submit Form 6 online or at the electoral office to get your name added. Check the deadline before each election.",
      es: "Si la convocatoria sigue abierta, puedes presentar una solicitud en línea (Formulario 6) para que te agreguen. Asegúrate de revisar las fechas límite de registro.",
      hi: "यदि चुनाव सक्रिय नहीं हैं या पंजीकरण खिड़की खुली है, तो आप अपना नाम जोड़ने के लिए ऑनलाइन या चुनावी कार्यालय में फॉर्म 6 जमा कर सकते हैं। प्रत्येक चुनाव से पहले समय सीमा की जांच अवश्य करें।"
    },
    category: "Registration"
  },
  {
    question: {
      en: "How does the voting process ensure my vote is secret?",
      es: "¿Cómo asegura el proceso de votación que mi voto sea secreto?",
      hi: "मतदान प्रक्रिया यह कैसे सुनिश्चित करती है कि मेरा वोट गुप्त रहे?"
    },
    answer: {
      en: "EVMs and ballot papers are cast inside a three-sided cardboard enclosure. Nobody can see which button you press or which candidate you mark. The VVPAT slip drops directly into a sealed black box after you view it.",
      es: "Las máquinas y boletas se marcan dentro de mamparas de cartón de tres lados. Nadie puede ver el botón que presionas. El comprobante VVPAT cae directamente en un contenedor sellado.",
      hi: "EVM और मतपत्र तीन तरफ से बंद कार्डबोर्ड कक्ष के भीतर डाले जाते हैं। कोई भी यह नहीं देख सकता कि आप कौन सा बटन दबाते हैं या किस उम्मीदवार को चिह्नित करते हैं। VVPAT पर्ची सीधे एक सीलबंद बॉक्स में गिर जाती है।"
    },
    category: "Security"
  }
];
