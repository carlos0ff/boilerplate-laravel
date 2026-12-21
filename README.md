<p align="center">
  <img src="./.github/boilerplate-laravel-banner.svg" width="100%" alt="Boilerplate Laravel — Uma base para projetos com Vue e Inertia">
</p>

<p align="center">
  <a href="https://github.com/carlos0ff/boilerplate-laravel/stargazers"><img src="https://img.shields.io/github/stars/carlos0ff/boilerplate-laravel?style=for-the-badge&labelColor=1f2328&label=stars&logo=github&logoColor=white&color=e3b341" alt="stars"></a>
  <a href="https://github.com/carlos0ff/boilerplate-laravel/network/members"><img src="https://img.shields.io/github/forks/carlos0ff/boilerplate-laravel?style=for-the-badge&labelColor=1f2328&label=forks&logo=git&logoColor=F05032&color=2f81f7" alt="forks"></a>
  <a href="https://github.com/carlos0ff/boilerplate-laravel/issues"><img src="https://img.shields.io/github/issues/carlos0ff/boilerplate-laravel?style=for-the-badge&labelColor=1f2328&label=issues&logo=github&logoColor=white&color=3fb950" alt="issues"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-f0883e?style=for-the-badge&labelColor=1f2328&logo=opensourceinitiative&logoColor=42b66b" alt="Licença MIT"></a>
  <img src="https://img.shields.io/badge/Linguagem-PHP-777BB4?style=for-the-badge&labelColor=1f2328&logo=php" alt="PHP">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Laravel%2013-e53627?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel 13">
  <img src="https://img.shields.io/badge/Vue%203-28765a?style=for-the-badge&logo=vuedotjs&logoColor=white" alt="Vue 3">
  <img src="https://img.shields.io/badge/Inertia.js-8055ca?style=for-the-badge&logo=inertia&logoColor=white" alt="Inertia.js">
  <img src="https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind%20CSS%204-126684?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
</p>

<p align="center">
  <a href="#instalação">Instalação</a> ·
  <a href="#primeira-página">Primeira página</a> ·
  <a href="#verificações">Verificações</a> ·
  <a href="#licença">Licença</a>
</p>

O **Boilerplate Laravel** é uma base para aplicações com Laravel, Vue e TypeScript. O Inertia conecta as rotas do servidor às páginas Vue. O projeto inclui Tailwind CSS, Ziggy e Wayfinder.

> **Uso de IA** — Desenvolvo o código do projeto sem IA. Usei IA para criar as imagens e editar este README.

## Instalação

Para uma instalação nova, use PHP 8.4.1 ou superior com PDO SQLite, Composer, Node.js 22.12 ou superior e npm.

```bash
git clone https://github.com/carlos0ff/boilerplate-laravel.git
cd boilerplate-laravel
composer setup
composer dev
```

O script `setup` instala as dependências, prepara o arquivo `.env`, gera a chave da aplicação, executa as migrações e compila o frontend. Para voltar ao projeto depois, execute apenas `composer dev` e abra [localhost:8000](http://localhost:8000).

## Primeira página

Para acompanhar uma requisição do navegador até o componente, siga estes três arquivos.

1. Em [routes/web.php](./routes/web.php), a rota `/` retorna `Inertia::render('fracassado')`.
2. Em [resources/js/app.ts](./resources/js/app.ts), o Inertia procura o componente correspondente dentro de `pages/`.
3. Abra [a página de demonstração](./resources/js/pages/fracassado.vue), altere o título e confira o resultado no navegador.

Ao renomear o componente, atualize também as chamadas a `Inertia::render` que usam o nome anterior.

## Verificações

| Comando | Finalidade |
| --- | --- |
| `php artisan route:list --except-vendor` | Conferir as rotas do projeto |
| `php artisan test` | Executar os testes PHP |
| `npm run prettier:analyse` | Verificar a formatação sem gravar alterações |
| `npm run build` | Compilar o frontend para produção |

Consulte [composer.json](./composer.json), [package.json](./package.json) e [vite.config.ts](./vite.config.ts) para adaptar a base ao seu projeto.

## Licença

Distribuído sob a licença [MIT](./LICENSE).
