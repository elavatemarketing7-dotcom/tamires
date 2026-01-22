
export const EXPERT_DATA = {
  name: "Tamiris Barra",
  profession: "Biomédica Esteta",
  crbm: "CRBM 010008",
  whatsapp: "https://api.whatsapp.com/send?phone=5551998645407&utm_source=ig&utm_medium=social",
  instagram: "https://www.instagram.com/dratamirisbarra/",
  address: "Porto Alegre, RS", // Adicionar se disponível
  locationLink: "https://www.google.com/maps/search/Dra.+Tamiris+Barra"
};

export const IMAGES = {
  hero: "https://i.imgur.com/hJaSmZM.png",
  bio: "https://i.imgur.com/lv2CbMc.png",
  extra1: "https://i.imgur.com/zh6vym1.png",
  extra2: "https://i.imgur.com/DZQW7bo.png",
  video: "https://i.imgur.com/22RnUuK.mp4",
  gallery: [
    "https://i.imgur.com/zz01Sru.png",
    "https://i.imgur.com/OFVuaKb.png",
    "https://i.imgur.com/CoPZNDM.png",
    "https://i.imgur.com/rPjbnjC.png",
    "https://i.imgur.com/zrxY7w4.png",
    "https://i.imgur.com/lC17o8H.png",
    "https://i.imgur.com/xzlDj8X.png",
    "https://i.imgur.com/12vBsXr.png",
    "https://i.imgur.com/QAaPq8v.png",
    "https://i.imgur.com/BGhywEN.png"
  ],
  testimonials: [
    "https://i.imgur.com/LM33oJf.png",
    "https://i.imgur.com/xQTaugN.png",
    "https://i.imgur.com/ej7Lre7.png"
  ]
};

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual o seu principal objetivo hoje?",
    options: ["Naturalidade acima de tudo", "Transformação completa", "Corrigir algo que me incomoda", "Prevenção do envelhecimento"]
  },
  {
    id: 2,
    question: "Você já realizou algum procedimento estético?",
    options: ["Sim, e adoro", "Nunca fiz, tenho receio", "Fiz e não gostei do resultado"]
  },
  {
    id: 3,
    question: "O que mais te preocupa em um procedimento?",
    options: ["Ficar artificial", "Sentir dor", "Segurança do profissional", "Preço"]
  },
  {
    id: 4,
    question: "Em quanto tempo você deseja ver essa mudança?",
    options: ["O quanto antes", "Nos próximos meses", "Estou apenas pesquisando"]
  }
];
