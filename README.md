# Botão com um Cérebro — FE-AA1

Demonstração de um botão acessível que comunica o ciclo completo de uma ação assíncrona simulada por meio de texto, cor, ícones e movimento intencional.

## URL pública

Demonstração pública: [Abrir Botão com um Cérebro](https://fe-aa1-smart-button.netlify.app)

## Objetivo

Demonstrar uma microinteração orientada por estado, com transições compreensíveis e proteção contra interações concorrentes.

A ação demonstrada é:

```text
Enviar mensagem
```

## Estados implementados

### Inativo

O botão está disponível e apresenta:

```text
Enviar mensagem
Pronto para enviar.
```

### Hover e foco

- O hover utiliza uma pequena elevação visual.
- O foco por teclado utiliza contorno visível com alto contraste.
- O feedback de foco não depende apenas de movimento.

### Carregando

O botão apresenta:

```text
Enviando...
Enviando mensagem. Aguarde.
```

Durante o carregamento:

- o spinner permanece visível;
- o botão principal fica desativado;
- os gatilhos de sucesso e erro ficam desativados;
- cliques repetidos não iniciam operações concorrentes.

### Sucesso

O botão apresenta:

```text
Mensagem enviada
Mensagem enviada com sucesso.
```

O estado utiliza texto, cor e ícone de confirmação.

### Erro

O botão apresenta:

```text
Tentar novamente
Não foi possível enviar a mensagem. Tente novamente.
```

O estado utiliza texto, cor, ícone e um tremor curto quando movimento reduzido não está ativo.

### Desativado

O botão apresenta:

```text
Demonstração desativada
A demonstração está desativada.
```

O controle correspondente muda para:

```text
Ativar demonstração
```

## Gatilhos controláveis

A demonstração oferece resultados determinísticos:

- `Forçar sucesso`;
- `Forçar erro`;
- `Desativar demonstração`.

O avaliador não depende de resultado aleatório para observar cada estado.

## Máquina de estados

Estados funcionais:

```text
idle
loading
success
error
disabled
```

Fluxos principais:

```text
idle → loading → success → idle
idle → loading → error → idle
error → loading → success → idle
idle → disabled → idle
```

Novos cliques durante `loading` são bloqueados pela interface e pela lógica.

## Decisões de duração e easing

### 180 ms

Utilizado em hover, foco e interações rápidas. A duração confirma imediatamente que o controle recebeu atenção, sem tornar a interface lenta.

### 220 ms

Utilizado na entrada e saída de ícones e nas mudanças visuais de estado. A duração permite perceber a transição sem interromper a leitura.

### 280 ms

Utilizado no tremor curto do estado de erro. O movimento ocorre uma vez e chama atenção para a falha sem manter animação contínua.

### Easing

Foram utilizadas curvas `ease-out` e curvas cúbicas personalizadas. A aceleração inicial e a desaceleração final oferecem resposta rápida e finalização suave.

## Performance

As animações principais utilizam:

```text
transform
opacity
```

A largura e a altura do botão permanecem estáveis durante as mudanças de estado. Isso evita saltos de layout e recálculos visuais desnecessários.

## Movimento reduzido

O projeto respeita:

```css
@media (prefers-reduced-motion: reduce)
```

Nesse modo:

- deslocamentos são removidos;
- o tremor do erro é removido;
- transições são reduzidas;
- texto, cor, ícones e mensagens permanecem disponíveis;
- o feedback funcional não é eliminado.

## Acessibilidade

O projeto utiliza:

- elemento `<button>` nativo;
- ativação por `Enter` e `Espaço`;
- foco visível;
- `aria-live="polite"`;
- `aria-atomic="true"`;
- `aria-busy`;
- `aria-pressed`;
- atributo `disabled`;
- texto para todos os estados;
- feedback que não depende apenas de cor;
- link para pular ao conteúdo;
- suporte a movimento reduzido.

## Robustez

A implementação utiliza:

- estado central único;
- identificador incremental de operação;
- cancelamento de temporizadores pendentes;
- invalidação de callbacks antigos;
- bloqueio de ações durante carregamento;
- limpeza ao abandonar a página.

Uma operação antiga não pode sobrescrever uma interação mais recente.

## Segurança

A demonstração:

- não coleta dados pessoais;
- não envia mensagens reais;
- não utiliza APIs externas;
- não contém chaves ou segredos;
- não utiliza dependências de terceiros;
- não utiliza `eval`;
- não utiliza `innerHTML`;
- atualiza textos com `textContent`;
- utiliza cabeçalhos defensivos no Netlify;
- restringe recursos com Content Security Policy.

Mais detalhes estão disponíveis em `SECURITY.md`.

## Estrutura

```text
fe-aa1-smart-button/
├── PROOFS/
│   └── FE-AA1/
├── .gitignore
├── index.html
├── netlify.toml
├── README.md
├── script.js
├── SECURITY.md
└── styles.css
```

## Arquivos

### `index.html`

Contém a estrutura semântica, os botões, os ícones SVG e as regiões acessíveis de status.

### `styles.css`

Contém o layout, os estados visuais, as transições, a responsividade e o tratamento de movimento reduzido.

### `script.js`

Contém a máquina de estados, os temporizadores, os gatilhos de teste e as proteções contra operações concorrentes.

### `netlify.toml`

Define a pasta de publicação e os cabeçalhos HTTP defensivos.

### `SECURITY.md`

Documenta o modelo de ameaça e as decisões de segurança.

## Execução local

O projeto não possui dependências nem etapa de compilação.

Para executar:

1. Abra a pasta do projeto.
2. Abra `index.html` em um navegador.
3. Teste os estados pelos controles da demonstração.

## Evidências

As evidências estão organizadas em:

```text
PROOFS/FE-AA1/
```

Arquivos atuais:

```text
FEAA1_01_Idle_Focus_OK.png
FEAA1_02_Loading_Spam_Protection_OK.png
FEAA1_03_Forced_Success_OK.png
FEAA1_04_Forced_Error_OK.png
FEAA1_05_Disabled_State_OK.png
FEAA1_06_Mobile_375px_Console_OK.png
FEAA1_07_Reduced_Motion_OK.png
FEAA1_08_Public_Deploy_OK.png
FEAA1_09_Security_Headers_OK.png
```
