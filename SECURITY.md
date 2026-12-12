# Segurança — FE-AA1

Este documento registra o modelo de ameaça e as decisões de segurança da demonstração Botão com um Cérebro.

## Escopo

O projeto é uma demonstração estática de uma máquina de estados para um botão de envio.

A aplicação:

- não possui backend;
- não realiza autenticação;
- não acessa banco de dados;
- não envia mensagens reais;
- não coleta informações do visitante;
- não utiliza APIs externas;
- não utiliza bibliotecas ou dependências de terceiros.

## Dados processados

Nenhum dado pessoal é solicitado, armazenado ou transmitido.

A mensagem exibida na interface é conteúdo estático de demonstração.

Os resultados de sucesso e erro são simulados localmente pelo JavaScript.

## Superfície de ataque

A superfície de ataque é limitada a:

- arquivos HTML, CSS e JavaScript estáticos;
- execução local de temporizadores;
- carregamento de ícones SVG incorporados ao HTML;
- hospedagem pública no Netlify;
- interação do visitante com botões nativos.

O projeto não aceita texto digitado, parâmetros de URL, uploads ou conteúdo externo.

## Segurança do DOM

O JavaScript não utiliza:

```text
eval
Function
innerHTML
outerHTML
document.write
insertAdjacentHTML
```

Os textos dinâmicos são definidos com:

```text
textContent
```

Isso evita interpretar os rótulos e mensagens como código HTML.

## Content Security Policy

O arquivo `netlify.toml` define uma Content Security Policy restritiva.

Diretivas principais:

```text
default-src 'self'
script-src 'self'
style-src 'self'
img-src 'self' data:
font-src 'self'
connect-src 'self'
object-src 'none'
base-uri 'self'
form-action 'self'
frame-ancestors 'none'
upgrade-insecure-requests
```

A política permite somente os recursos necessários ao funcionamento da demonstração.

## Proteção contra incorporação

As configurações:

```text
frame-ancestors 'none'
X-Frame-Options: DENY
```

impedem que a demonstração seja incorporada em frames de outros sites.

Essa proteção reduz o risco de clickjacking.

## Tipos de conteúdo

O cabeçalho:

```text
X-Content-Type-Options: nosniff
```

orienta o navegador a respeitar os tipos de conteúdo declarados.

## Política de referência

O cabeçalho:

```text
Referrer-Policy: strict-origin-when-cross-origin
```

limita as informações enviadas no cabeçalho de referência durante navegações entre origens.

## Permissões do navegador

A Permissions Policy bloqueia recursos não utilizados:

```text
camera
microphone
geolocation
payment
usb
```

A demonstração não solicita nenhuma dessas permissões.

## Transporte seguro

O projeto será publicado com HTTPS no Netlify.

O cabeçalho HSTS configurado é:

```text
Strict-Transport-Security: max-age=31536000
```

A política solicita o uso de transporte seguro durante o período definido.

## Concorrência e temporizadores

Durante o estado `loading`:

- o botão principal fica desativado;
- os gatilhos de sucesso e erro ficam desativados;
- novas operações são recusadas pela lógica;
- callbacks antigos são invalidados por um identificador incremental;
- temporizadores pendentes são cancelados quando necessário;
- temporizadores são limpos quando a página é abandonada.

Essas medidas impedem que uma operação antiga sobrescreva um estado mais recente.

## Estados permitidos

A máquina aceita somente:

```text
idle
loading
success
error
disabled
```

Os resultados aceitos são:

```text
success
error
```

Estados ou resultados desconhecidos geram erro explícito durante o desenvolvimento.

## Segredos e configuração

O projeto não requer:

- chaves de API;
- tokens;
- senhas;
- credenciais;
- variáveis de ambiente.

O `.gitignore` bloqueia arquivos `.env` caso sejam criados acidentalmente no futuro.

Nenhum segredo deve ser adicionado ao HTML, CSS, JavaScript, README ou histórico Git.

## Dependências

O projeto não utiliza gerenciador de pacotes nem dependências externas.

Isso elimina, nesta versão, riscos relacionados a pacotes de terceiros e scripts de instalação.

## Acessibilidade como segurança de interação

A interface utiliza:

- botões HTML nativos;
- foco visível;
- atributos `disabled`;
- `aria-busy`;
- `aria-live`;
- `aria-atomic`;
- `aria-pressed`;
- feedback textual além de cor e movimento.

Essas medidas tornam o estado da ação explícito e reduzem interações acidentais.

## Movimento reduzido

Quando `prefers-reduced-motion: reduce` está ativo:

- deslocamentos são removidos;
- o tremor do erro é removido;
- transições são reduzidas;
- texto, cor, ícones e mensagens permanecem disponíveis.

O feedback funcional não depende da animação.

## Limitações conhecidas

A operação é simulada e não representa uma chamada de rede real.

Caso o componente seja integrado futuramente a uma API, será necessário adicionar:

- validação da resposta do servidor;
- limites de tempo;
- tratamento de falhas de rede;
- política de repetição;
- proteção adequada contra abuso;
- armazenamento seguro de segredos somente no servidor;
- revisão da Content Security Policy para os destinos realmente necessários.

## Relato de vulnerabilidades

Não publique detalhes sensíveis de uma possível vulnerabilidade em uma issue pública.

Utilize um canal privado do responsável pelo repositório para fornecer:

- descrição do problema;
- passos mínimos para reprodução;
- impacto observado;
- navegador e sistema utilizados;
- sugestão de correção, quando disponível.

## Verificações realizadas

- estados inativo, carregando, sucesso, erro e desativado;
- proteção contra cliques repetidos;
- nova tentativa após erro;
- ativação por Enter e Espaço;
- foco visível;
- layout móvel em 375 × 667 pixels;
- movimento reduzido;
- Console sem erros;
- ausência de coleta ou transmissão de dados reais.
