/*
    lista de vídeos

    para adicionar um vídeo:

    categoria  -> "aquecimento", "exercicios" ou "educacao"
    titulo     -> o título do vídeo
    descricao  -> a descrição do vídeo
    youtube    -> o código do vídeo no youtube. ele fica no link do vídeo:
                  youtube.com/watch?v=ESTE_CODIGO   ou   youtu.be/ESTE_CODIGO
    tempo      -> (opcional) tempo do cronômetro, EM SEGUNDOS. 90 = 1 minuto e 30 segundos
                  se não tiver, o cronômetro não aparece

    obs: a ordem dos vídeos importa
*/
const videos = [
    {
        categoria: "aquecimento",
        titulo: "Aquecimentos",
        descricao: "6 movimentos, 4 vezes cada, um seguido do outro.",
        youtube: "kfzI24T7DEw",
        tempo: 90,
    },
    {
        categoria: "exercicios",
        titulo: "Exercícios Respiratórios",
        descricao: "2 respirações, de um minuto cada, uma seguida da outra.",
        youtube: "T13R8HPtybQ",
        tempo: 60,
    },
    {
        categoria: "exercicios",
        titulo: "Alongamentos",
        descricao: "6 alongamentos feitos em sequência.",
        youtube: "2SwaFSv5mk8",
    },
    {
        categoria: "educacao",
        titulo: "Importância do exercício físico",
        descricao: "Aprenda sobre atividades e exercícios físicos",
        youtube: "XnEUr6nIi90",
    },
];