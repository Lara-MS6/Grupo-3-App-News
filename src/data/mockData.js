export const NOTICIAS = [
  { 
    id: 1, 
    titulo: 'Governo anuncia novo pacote econômico para 2025', 
    categoria: 'Economia', 
    tag: 'economia', 
    uf: 'DF', 
    autor: 'Carlos Melo', 
    data: '28 abr 2025', 
    publicada: true, 
    thumb: 'thumbBlue', 
    emoji: '📊', 
    corpo: 'O governo federal apresentou hoje um conjunto de medidas econômicas voltadas para estimular o crescimento e controlar a inflação. O pacote inclui redução de impostos, incentivos ao crédito e ampliação de programas sociais.' 
  },
  { 
    id: 2, 
    titulo: 'Pesquisadores descobrem nova espécie na Amazônia', 
    categoria: 'Ciência', 
    tag: 'ciência', 
    uf: 'AM', 
    autor: 'Ana Lima', 
    data: '27 abr 2025', 
    publicada: true, 
    thumb: 'thumbGreen', 
    emoji: '🌿', 
    corpo: 'Uma equipe de biólogos da USP identificou uma nova espécie de primata na floresta amazônica. O animal apresenta características únicas que o diferenciam de espécies conhecidas.' 
  },
  { 
    id: 3, 
    titulo: 'Seleção brasileira vence e avança nas eliminatórias', 
    categoria: 'Esportes', 
    tag: 'esportes', 
    uf: 'SP', 
    autor: 'João Ferreira', 
    data: '26 abr 2025', 
    publicada: true, 
    thumb: 'thumbAmber', 
    emoji: '⚽', 
    corpo: 'A seleção brasileira de futebol goleou por 3 a 0 e garantiu sua classificação para a próxima fase das eliminatórias.' 
  },
  { 
    id: 4, 
    titulo: 'Onda de calor atinge recordes históricos no sudeste', 
    categoria: 'Clima', 
    tag: 'clima', 
    uf: 'SP', 
    autor: 'Maria Costa', 
    data: '25 abr 2025', 
    publicada: false, 
    thumb: 'thumbRed', 
    emoji: '🌡️', 
    corpo: 'Temperaturas acima de 42°C foram registradas em diversas cidades do sudeste brasileiro.' 
  },
];

export const COMENTARIOS = [
  { id: 1, noticiaId: 1, autor: 'Fernanda R.', texto: 'Espero que as medidas realmente ajudem as famílias de baixa renda.' },
  { id: 2, noticiaId: 1, autor: 'Roberto S.', texto: 'Precisamos ver os detalhes antes de comemorar.' },
  { id: 3, noticiaId: 2, autor: 'Paula M.', texto: 'Que notícia incrível! A biodiversidade brasileira é um tesouro.' },
];

export const TAGS = ['economia', 'ciência', 'esportes', 'clima', 'política', 'saúde', 'tecnologia'];
export const UFS = ['SP', 'RJ', 'MG', 'RS', 'BA', 'DF', 'AM'];

export const USUARIOS = [
  { id: 1, nome: 'Carlos Melo', email: 'carlos@mail.com', perfil: 'Autor', uf: 'SP', ativo: true },
  { id: 2, nome: 'Ana Lima', email: 'ana@mail.com', perfil: 'Autor', uf: 'AM', ativo: true },
  { id: 3, nome: 'Pedro Alves', email: 'pedro@mail.com', perfil: 'Leitor', uf: 'RJ', ativo: true },
  { id: 4, nome: 'Luisa B.', email: 'luisa@mail.com', perfil: 'Editor', uf: 'DF', ativo: true },
];

export const ROLE_USERS = {
  autor: { nome: 'Carlos Melo', email: 'carlos@mail.com', role: 'autor', initials: 'CM', avClass: 'avBlue' },
  leitor: { nome: 'Pedro Alves', email: 'pedro@mail.com', role: 'leitor', initials: 'PA', avClass: 'avGreen' },
  editor: { nome: 'Luisa B.', email: 'luisa@mail.com', role: 'editor', initials: 'LB', avClass: 'avPurple' },
  admin: { nome: 'Admin', email: 'admin@mail.com', role: 'admin', initials: 'AD', avClass: 'avRed' },
};