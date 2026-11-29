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
        titulo: "Aquecimento 1",
        descricao: "Exemplo",
        youtube: "",
        tempo: 60,
    },
    {
        categoria: "aquecimento",
        titulo: "Aquecimento 2",
        descricao: "Exemplo",
        youtube: "",
        tempo: 90,
    },
    {
        categoria: "exercicios",
        titulo: "Exercício 1",
        descricao: "Exemplo",
        youtube: "",
        tempo: 120,
    },
    {
        categoria: "exercicios",
        titulo: "Exercício 2",
        descricao: "Exemplo",
        youtube: "",
        tempo: 180,
    },
    {
        categoria: "exercicios",
        titulo: "Exercício 3",
        descricao: "Exemplo",
        youtube: "",
        tempo: 300,
    },
    {
        categoria: "educacao",
        titulo: "Educativo 1",
        descricao: "Exemplo",
        youtube: "",
    },
    {
        categoria: "educacao",
        titulo: "Educativo 2",
        descricao: "Exemplo",
        youtube: "",
    },
];