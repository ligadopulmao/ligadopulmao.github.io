const header = document.querySelector('header');
const rolagem_para_logo = 250;
const logo_sempre_visivel = header.hasAttribute('data-logo-fixa');

// isso faz a logo aparecer no header só depois de rolar a página
function atualizarHeader() {
    header.classList.toggle('logo_visivel', logo_sempre_visivel || window.scrollY > rolagem_para_logo);
}

window.addEventListener('scroll', atualizarHeader);
atualizarHeader();

const botaoMenu = document.querySelector('.menu_botao');
const menu = document.querySelector('nav');

function fecharMenu() {
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu');
}

botaoMenu.addEventListener('click', function () {
    const aberto = menu.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', aberto);
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});

// fecha o menu quando se clica em um link
menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', fecharMenu);
});

/* funções dos vídeos */

const NOMES_CATEGORIA = {
    aquecimento: 'Aquecimento',
    exercicios: 'Exercício',
    educacao: 'Educativo',
};

const TEXTO_PROXIMO = {
    aquecimento: 'Ir para o próximo aquecimento',
    exercicios: 'Ir para o próximo exercício',
    educacao: 'Ir para o próximo vídeo',
};

// identificador do vídeo na barra de endereço (video.html?id=...).
function idDoVideo(video) {
    return video.youtube || 'exemplo' + videos.indexOf(video);
}

// procura na lista o vídeo que tem esse identificador
function acharVideo(id) {
    return videos.find(function (video) {
        return idDoVideo(video) === id;
    });
}

function formatarTempo(segundos) {
    const minutos = Math.floor(segundos / 60);
    const resto = segundos % 60;
    return String(minutos).padStart(2, '0') + ':' + String(resto).padStart(2, '0');
}

// descobre o próximo vídeo e o texto do botão
function acharProximo(video) {
    const mesmoTipo = videos.filter(function (v) {
        return v.categoria === video.categoria;
    });
    const proximo = mesmoTipo[mesmoTipo.indexOf(video) + 1];

    if (proximo) {
        return {
            video: proximo,
            texto: TEXTO_PROXIMO[video.categoria] || 'Ir para o próximo vídeo',
        };
    }

    if (video.categoria === 'aquecimento') {
        const primeiroExercicio = videos.find(function (v) {
            return v.categoria === 'exercicios';
        });
        if (primeiroExercicio) {
            return { video: primeiroExercicio, texto: 'Ir para os exercícios' };
        }
    }

    return null;
}

// monta o card de um vídeo
function criarCard(video) {
    const link = 'video.html?id=' + encodeURIComponent(idDoVideo(video));
    const imagem = video.youtube
        ? `<img src="https://img.youtube.com/vi/${encodeURIComponent(video.youtube)}/hqdefault.jpg" alt="" loading="lazy">`
        : '';

    const card = document.createElement('article');
    card.className = 'video_card';
    card.innerHTML = `
        <a class="video_thumb" href="${link}">${imagem}</a>
        <div class="video_info">
            <span class="video_tag"></span>
            <h3></h3>
            <p></p>
        </div>`;

    card.querySelector('.video_thumb').setAttribute('aria-label', 'Assistir ao vídeo: ' + video.titulo);

    const tag = card.querySelector('.video_tag');
    tag.className = 'video_tag tag_' + video.categoria;
    tag.textContent = NOMES_CATEGORIA[video.categoria] || video.categoria;
    card.querySelector('h3').textContent = video.titulo;
    card.querySelector('p').textContent = video.descricao;

    return card;
}

/* seção de vídeos */

// só roda na página que tem a lista de vídeos
const listaVideos = document.getElementById('videos_lista');

if (listaVideos) {
    const botoesFiltro = document.querySelectorAll('.videos_filtro');
    let categoriaAtual = 'todos';

    function mostrarVideos() {
        const filtrados = videos.filter(function (video) {
            return categoriaAtual === 'todos' || video.categoria === categoriaAtual;
        });

        listaVideos.innerHTML = '';

        if (filtrados.length === 0) {
            const aviso = document.createElement('p');
            aviso.className = 'videos_vazio';
            aviso.textContent = 'Ainda não há vídeos nesta categoria.';
            listaVideos.appendChild(aviso);
        }

        filtrados.forEach(function (video) {
            listaVideos.appendChild(criarCard(video));
        });

        botoesFiltro.forEach(function (botao) {
            botao.setAttribute('aria-pressed', botao.dataset.categoria === categoriaAtual);
        });
    }

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener('click', function () {
            categoriaAtual = botao.dataset.categoria;
            mostrarVideos();
        });
    });

    mostrarVideos();
}

/* página do vídeo */

// só roda na página que tem o player
const playerVideo = document.getElementById('video_player');

if (playerVideo) {
    const parametros = new URLSearchParams(window.location.search);
    const video = acharVideo(parametros.get('id'));
    const titulo = document.getElementById('video_titulo');
    const descricao = document.getElementById('video_descricao');

    // cronômetro
    function montarCronometro(video) {
        const caixa = document.getElementById('cronometro');
        const mostrador = document.getElementById('cronometro_tempo');
        const botaoIniciar = document.getElementById('cronometro_iniciar');
        const botaoReiniciar = document.getElementById('cronometro_reiniciar');
        const aviso = document.getElementById('cronometro_aviso');

        const duracao = Number(video.tempo);
        let restante = duracao;
        let intervalo = null;

        function atualizar() {
            mostrador.textContent = formatarTempo(restante);
        }

        function pausar(textoDoBotao) {
            clearInterval(intervalo);
            intervalo = null;
            botaoIniciar.textContent = textoDoBotao;
        }

        function iniciar() {
            if (restante === 0) {
                restante = duracao;
            }
            aviso.textContent = '';
            botaoIniciar.textContent = 'Pausar';

            intervalo = setInterval(function () {
                restante = restante - 1;
                atualizar();

                if (restante === 0) {
                    pausar('Iniciar');
                    aviso.textContent = 'Tempo!';
                }
            }, 1000);
        }

        botaoIniciar.addEventListener('click', function () {
            if (intervalo) {
                pausar('Continuar');
            } else {
                iniciar();
            }
        });

        botaoReiniciar.addEventListener('click', function () {
            pausar('Iniciar');
            restante = duracao;
            aviso.textContent = '';
            atualizar();
        });

        atualizar();
        caixa.hidden = false;
    }

    // preview do próximo vídeo
    function montarProximo(video) {
        const proximo = acharProximo(video);
        if (!proximo) {
            return;
        }

        const botao = document.getElementById('proximo_botao');
        botao.href = 'video.html?id=' + encodeURIComponent(idDoVideo(proximo.video));
        botao.textContent = proximo.texto;

        document.getElementById('proximo_preview').appendChild(criarCard(proximo.video));
        document.getElementById('proximo').hidden = false;
    }

    if (video) {
        document.title = video.titulo + ' - Site LPF';
        titulo.textContent = video.titulo;
        descricao.textContent = video.descricao;

        if (video.youtube) {
            const iframe = document.createElement('iframe');
            iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.youtube);
            iframe.title = video.titulo;
            iframe.allowFullscreen = true;
            playerVideo.appendChild(iframe);
        } else {
            playerVideo.innerHTML = '<div class="video_player_vazio">Vídeo em breve</div>';
        }

        if (video.categoria !== 'educacao' && Number(video.tempo) > 0) {
            montarCronometro(video);
        }
        montarProximo(video);
    } else {
        titulo.textContent = 'Vídeo não encontrado';
        descricao.textContent = 'Esse vídeo não existe ou foi removido. Volte e escolha outro na lista.';
        playerVideo.hidden = true;
    }

    if (document.getElementById('cronometro').hidden && document.getElementById('proximo').hidden) {
        document.getElementById('video_lateral').hidden = true;
    }
}

function mostrarSecao(secao) {
    const secaoSobreNos = document.getElementById('sobre');
    const secaoPrincipal = document.getElementById('secao_principal');

    switch (secao) {
        case "sobre":
            secaoSobreNos.style.display = 'block';
            secaoPrincipal.style.display = 'none';
            rolarAteOElemento('sobre');
            break;
        case "videos":
            secaoPrincipal.style.display = 'block';
            secaoSobreNos.style.display = 'none';
            rolarAteOElemento('videos');
            break;
        case "hero":
            secaoPrincipal.style.display = 'block';
            secaoSobreNos.style.display = 'none';
            rolarAteOElemento('hero');
            break;
    }
}

function rolarAteOElemento(elementoId) {
    document.getElementById(elementoId).scrollIntoView({
        behavior: "smooth"
    });
}
