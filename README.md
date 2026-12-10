<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/banner-boilerplate-dark.png">
    <img src="./.github/banner-boilerplate.png" alt="Boilerplate Laravel construído do zero com PHP 8.5, Laravel 13, Vue 3, Inertia, Tailwind 4 e TypeScript">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/carlos0ff"><img height="20" src="https://img.shields.io/static/v1?label=Overview&message=Jos%C3%A9%20Carlos&style=for-the-badge&color=000000&labelColor=1f2328&logo=github" alt="Overview: José Carlos"></a>
  <img height="20" src="https://img.shields.io/badge/dynamic/xml?url=https%3A%2F%2Fkomarev.com%2Fghpvc%2F%3Fusername%3Dcarlos0ff-boilerplate-laravel%26abbreviated%3Dtrue&query=%2F%2F%2A%5Blocal-name%28%29%3D%27text%27%5D%5Blast%28%29%5D&label=Visualiza%C3%A7%C3%B5es&style=for-the-badge&color=000000&labelColor=1f2328&logo=github" alt="Visualizações">
  <a href="https://github.com/carlos0ff/boilerplate-laravel/stargazers"><img height="20" src="https://img.shields.io/github/stars/carlos0ff/boilerplate-laravel?style=for-the-badge&color=000000&labelColor=1f2328&label=STARS&logo=github" alt="Stars"></a>
  <a href="https://github.com/carlos0ff/boilerplate-laravel/network/members"><img height="20" src="https://img.shields.io/github/forks/carlos0ff/boilerplate-laravel?style=for-the-badge&color=000000&labelColor=1f2328&label=FORKS&logo=git" alt="Forks"></a>
  <a href="https://github.com/carlos0ff/boilerplate-laravel/issues"><img height="20" src="https://img.shields.io/github/issues/carlos0ff/boilerplate-laravel?style=for-the-badge&color=000000&labelColor=1f2328&label=ISSUES&logo=github" alt="Issues"></a>
  <a href="./LICENSE"><img height="20" src="https://img.shields.io/static/v1?label=LICENSE&message=MIT&style=for-the-badge&color=000000&labelColor=1f2328&logo=opensourceinitiative" alt="Licença: MIT"></a>
  <img height="20" src="https://img.shields.io/static/v1?label=Linguagem&message=PHP&style=for-the-badge&color=000000&labelColor=1f2328&logo=php" alt="Linguagem: PHP">
</p>

# Boilerplate Laravel

Ponto de partida para aplicações **Laravel + Inertia + Vue 3 + TypeScript**, rodando em Docker com **Laravel Sail**.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Back-end | PHP 8.3+ · Laravel 13 · Inertia (server) · Wayfinder |
| Front-end | Vue 3 (`<script setup lang="ts">`) · Inertia (client) · TypeScript 6 |
| Estilo | Tailwind CSS 4 · `clsx` · `tailwind-merge` · `class-variance-authority` · `tw-animate-css` |
| Build | Vite 8 · `laravel-vite-plugin` · `@laravel/vite-plugin-wayfinder` |
| Qualidade | ESLint (Vue + TS) · Prettier · Laravel Pint · PHPUnit |
| Ambiente | Laravel Sail (Docker) · MySQL |
| Idioma | `lucascudo/laravel-pt-br-localization` |

## Requisitos

- Docker com Docker Compose (no Windows, use o WSL 2)
- PHP 8.3+ e Composer **ou** apenas Docker (veja a instalação sem PHP local abaixo)

## Instalação

```bash
git clone <url-do-repositorio> boilerplate-laravel
cd boilerplate-laravel
```

Instale as dependências PHP:

```bash
composer install
```

Sem PHP local, use a imagem do Sail:

```bash
docker run --rm -u "$(id -u):$(id -g)" -v "$(pwd):/var/www/html" -w /var/www/html laravelsail/php84-composer:latest composer install --ignore-platform-reqs
```

Crie o `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Ajuste no `.env` a porta e o banco usados pelo Sail:

```dotenv
APP_URL=http://localhost:8000
APP_PORT=8000
APP_LOCALE=pt_BR

DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=sail
DB_PASSWORD=password
```

Suba os containers e prepare a aplicação:

```bash
./vendor/bin/sail up -d
```

```bash
./vendor/bin/sail artisan key:generate
```

```bash
./vendor/bin/sail artisan migrate
```

```bash
./vendor/bin/sail npm install
```

```bash
./vendor/bin/sail npm run dev
```

A aplicação fica em **http://localhost:8000**.

> Dica: crie um alias para não digitar o caminho inteiro: `alias sail='sh $([ -f sail ] && echo sail || echo vendor/bin/sail)'`

## Portas

| Serviço | Endereço |
| --- | --- |
| Aplicação | http://localhost:8000 (`APP_PORT`) |
| Vite (HMR) | http://localhost:5173 (`VITE_PORT`) |
| MySQL | `localhost:3306` (`FORWARD_DB_PORT`) |

Se a porta já estiver em uso (por exemplo, um Apache local na 80), troque o valor no `.env` e rode `sail down && sail up -d`.

## Scripts

### npm

| Comando | O que faz |
| --- | --- |
| `sail npm run dev` | Servidor do Vite com HMR |
| `sail npm run build` | Build de produção em `public/build` |
| `sail npm run lint` | ESLint com `--fix` |
| `sail npm run prettier:analyse` | Verifica a formatação de `resources/` e dos `.ts` da raiz |
| `sail npm run prettier:execute` | Formata `resources/` e os `.ts` da raiz |

### Composer / Artisan

| Comando | O que faz |
| --- | --- |
| `sail composer test` | Limpa o cache de config e roda os testes |
| `sail artisan test` | Roda os testes (PHPUnit) |
| `sail bin pint` | Formata o código PHP com Laravel Pint |
| `sail artisan route:list --except-vendor` | Lista as rotas da aplicação |
| `sail artisan wayfinder:generate` | Gera as rotas e actions tipadas para o front-end |

## Estrutura

```text
resources/
├── css/
│   └── app.css            # entrada do Tailwind
├── js/
│   ├── app.ts             # bootstrap do Inertia + Vue
│   ├── pages/             # páginas Inertia (Inertia::render("nome") → pages/nome.vue)
│   └── wayfinder/         # arquivos gerados pelo Wayfinder (não editar)
└── views/
    └── app.blade.php      # layout raiz do Inertia
routes/
└── web.php                # rotas da aplicação
```

### Criando uma página

1. Crie o componente em `resources/js/pages`:

    ```vue
    <script setup lang="ts">
    const titulo: string = "Minha página";
    </script>

    <template>
        <h1 class="text-2xl font-bold">{{ titulo }}</h1>
    </template>
    ```

2. Registre a rota em `routes/web.php`:

    ```php
    Route::get("/minha-pagina", fn () => Inertia::render("minha-pagina"))->name("minha-pagina");
    ```

O nome passado ao `Inertia::render` é o caminho do arquivo dentro de `resources/js/pages`, sem `.vue`. No Linux/WSL maiúsculas e minúsculas fazem diferença.

## Padrões de código

- **Aspas duplas** (`"`) em JS, TS, Vue e CSS. O Prettier está com `singleQuote: false`.
- Indentação de 4 espaços (2 em arquivos `.yml`) e `printWidth` de 150.
- O Prettier organiza imports e ordena as classes do Tailwind automaticamente.
- Componentes Vue usam `<script setup lang="ts">`.
- Rode `sail npm run lint` e `sail npm run prettier:execute` antes de commitar.
- Commits seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).

## Solução de problemas

| Sintoma | Causa provável |
| --- | --- |
| `localhost` abre a página padrão do Apache | Um Apache local ocupa a porta. Pare o serviço (`sudo systemctl stop apache2`) ou use outra `APP_PORT`. |
| `ERR_CONNECTION_REFUSED` | Containers parados ou porta errada. Confira com `docker ps`. |
| Página em branco | Erro no front-end. Veja o console do navegador (F12) e se o `sail npm run dev` está rodando. |
| `404` em uma URL | A rota não existe em `routes/web.php`. Confira com `sail artisan route:list`. |
| `ERESOLVE` ao instalar pacotes do ESLint | O `typescript-eslint` aceita TypeScript até 6.0.x. Mantenha `typescript@~6.0.3`. |

## Licença

MIT.
