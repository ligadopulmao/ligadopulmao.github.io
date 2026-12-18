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

// destaque laranja do header quando clica
menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        link.classList.remove('menu_piscar');
        void link.offsetWidth; // força reiniciar a animação se clicar de novo
        link.classList.add('menu_piscar');
    });

    link.addEventListener('animationend', function () {
        link.classList.remove('menu_piscar');
    });
});

/* funções dos vídeos */

const NOMES_CATEGORIA = {
    aquecimento: 'Aquecimento',
    exercicios: 'Exercício',
    educacao: 'Educativo',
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
            <div>
                <h3></h3>
                <p></p>
            </div>
            <span class="video_tag"></span>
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

    // botão "i" do cronômetro: abre e fecha a caixa de explicação.
    // no celular não existe "passar o mouse", então o clique é o que garante que ela abra
    const infoCronometro = document.querySelector('.cronometro_info');
    const botaoInfo = document.getElementById('cronometro_info_botao');

    function alternarInfo(abrir) {
        infoCronometro.classList.toggle('aberto', abrir);
        botaoInfo.setAttribute('aria-expanded', abrir);
    }

    botaoInfo.addEventListener('click', function () {
        alternarInfo(!infoCronometro.classList.contains('aberto'));
    });

    // fecha ao tocar fora ou ao apertar Esc
    document.addEventListener('click', function (evento) {
        if (!evento.target.closest('.cronometro_info')) {
            alternarInfo(false);
        }
    });

    document.addEventListener('keydown', function (evento) {
        if (evento.key === 'Escape') {
            alternarInfo(false);
        }
    });

    // textos da caixa de orientações
    const ORIENTACOES = {
        exercicioComCronometro: 'Para realizar este exercício, primeiro assista ao vídeo com atenção e siga as instruções. Em seguida, se desejar, utilize o cronômetro para marcar o tempo.',
        exercicioSemCronometro: 'Para realizar este exercício, primeiro assista ao vídeo com atenção e siga as instruções.',
        educativo: 'Este conteúdo foi preparado para ajudar você a compreender melhor o cuidado com a sua saúde respiratória.',
        comProximo: 'Ao concluir, siga para o próximo vídeo indicado em “A seguir”.',
        ultimo: 'Não há mais vídeos após este. Clique em "Voltar para todos os vídeos" no topo da página para navegar pelos vídeos.',
    };

    // o texto muda conforme o tipo do vídeo, se tem cronômetro e se existe um "a seguir"
    function montarOrientacoes(video, temCronometro, temProximo) {
        let corpo = ORIENTACOES.educativo;
        if (video.categoria !== 'educacao') {
            corpo = temCronometro ? ORIENTACOES.exercicioComCronometro : ORIENTACOES.exercicioSemCronometro;
        }
        const final = temProximo ? ORIENTACOES.comProximo : ORIENTACOES.ultimo;

        const area = document.getElementById('orientacoes_texto');
        [corpo, final].forEach(function (texto) {
            const paragrafo = document.createElement('p');
            paragrafo.textContent = texto;
            area.appendChild(paragrafo);
        });
    }

    // preview do próximo vídeo
    function montarProximo(video) {
        const proximo = videos[videos.indexOf(video) + 1];
        if (!proximo) {
            return; // último vídeo da lista: não tem "A seguir"
        }

        document.getElementById('proximo_preview').appendChild(criarCard(proximo));
        document.getElementById('proximo').hidden = false;
    }

    // aviso "Orientações" no celular
    function montarAvisoOrientacoes() {
        const aviso = document.getElementById('orientacoes_aviso');
        const caixa = document.getElementById('video_orientacoes');
        const umaColuna = window.matchMedia('(max-width: 1100px)');

        // no computador não aparece
        if (!umaColuna.matches) {
            return;
        }

        function esconder() {
            aviso.classList.remove('orientacoes_aviso_visivel');
            observador.disconnect();
        }

        const observador = new IntersectionObserver(function (entradas) {
            const entrada = entradas[0];
            const jaPassou = entrada.boundingClientRect.top < 0;

            if (entrada.isIntersecting || jaPassou) {
                esconder();
            }
        });

        observador.observe(caixa);
        aviso.classList.add('orientacoes_aviso_visivel');

        aviso.addEventListener('click', function () {
            esconder();
            rolarAteOElemento('video_orientacoes');
        });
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

        const temCronometro = video.categoria !== 'educacao' && Number(video.tempo) > 0;
        const temProximo = Boolean(videos[videos.indexOf(video) + 1]);

        if (temCronometro) {
            montarCronometro(video);
        }
        montarProximo(video);
        montarOrientacoes(video, temCronometro, temProximo);
        montarAvisoOrientacoes();
    } else {
        titulo.textContent = 'Vídeo não encontrado';
        descricao.textContent = 'Esse vídeo não existe ou foi removido. Volte e escolha outro na lista.';
        playerVideo.hidden = true;
        document.getElementById('video_orientacoes').hidden = true;
    }
}

function mostrarSecao(secao) {
    const secaoSobreNos = document.getElementById('sobre');
    const secaoPrincipal = document.getElementById('secao_principal');
    const sobreNosOpcaoMenu = document.getElementById('sobre_nos_opcao_menu')

    sobreNosOpcaoMenu.classList.toggle('menu_ativo', secao === 'sobre');

    if (secao === 'sobre') {
        secaoSobreNos.style.display = 'block';
        secaoPrincipal.style.display = 'none';
        rolarAteOElemento('sobre');
    } else {
        secaoPrincipal.style.display = '';
        secaoSobreNos.style.display = 'none';
        rolarAteOElemento(secao);
    }
}

function rolarAteOElemento(elementoId) {
    document.getElementById(elementoId).scrollIntoView({
        behavior: "smooth"
    });
}

//acessa o sobre nós vindo da página de vídeos
if (window.location.hash === '#sobre' && document.getElementById('sobre')) {
    mostrarSecao('sobre');

    // tira o #sobre do endereço, senão atualizar a página reabriria a seção
    history.replaceState(null, '', window.location.pathname + window.location.search);
}

/* carrossel de fotos (sobre nós) */

const carrossel = document.getElementById('carrossel');

if (carrossel) {
    const trilho = carrossel.querySelector('.carrossel_trilho');
    const total = trilho.children.length;
    const areaPontos = carrossel.querySelector('.carrossel_pontos');
    const pontos = [];
    let atual = 0;

    function irParaFoto(numero) {
        atual = (numero + total) % total;
        trilho.style.transform = 'translateX(-' + atual * 100 + '%)';

        pontos.forEach(function (ponto, i) {
            ponto.setAttribute('aria-current', i === atual);
        });
    }

    if (total < 2) {
        carrossel.classList.add('carrossel_unico');
    } else {
        for (let i = 0; i < total; i++) {
            const ponto = document.createElement('button');
            ponto.type = 'button';
            ponto.className = 'carrossel_ponto';
            ponto.setAttribute('aria-label', 'Ir para a foto ' + (i + 1) + ' de ' + total);
            ponto.addEventListener('click', function () {
                irParaFoto(i);
            });
            areaPontos.appendChild(ponto);
            pontos.push(ponto);
        }
    }

    carrossel.querySelector('.carrossel_anterior').addEventListener('click', function () {
        irParaFoto(atual - 1);
    });

    carrossel.querySelector('.carrossel_proxima').addEventListener('click', function () {
        irParaFoto(atual + 1);
    });

    // arrastar o dedo no celular
    let inicioToque = null;

    carrossel.addEventListener('touchstart', function (evento) {
        inicioToque = evento.touches[0].clientX;
    }, { passive: true });

    carrossel.addEventListener('touchend', function (evento) {
        if (inicioToque === null) {
            return;
        }
        const diferenca = evento.changedTouches[0].clientX - inicioToque;
        inicioToque = null;

        if (Math.abs(diferenca) > 40) {
            irParaFoto(diferenca < 0 ? atual + 1 : atual - 1);
        }
    });

    irParaFoto(0);
}