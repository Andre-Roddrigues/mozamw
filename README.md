# MOZAMW - Gestão de Equipamentos

Um projeto moderno de gestão e catálogo de equipamentos, desenvolvido com tecnologias de ponta para oferecer uma experiência de utilizador excepcional.

## 🚀 Características

- ⚡ Vite + React 19 para desenvolvimento rápido
- 🎨 Tailwind CSS para estilização moderna
- 📱 Design responsivo e mobile-first
- 🌐 Suporte multilingue (Português e Inglês)
- 🧩 Componentes reutilizáveis com Shadcn/ui
- 🧪 Testes unitários com Vitest
- 📝 Validação de formulários com React Hook Form
- 🎯 SEO otimizado

## 📋 Pré-requisitos

- Node.js 18+ 
- Bun (recomendado) ou npm

## 🛠️ Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-username/MOZAMW.git
cd MOZAMW

# Instale as dependências
bun install
# ou
npm install
```

## 📖 Uso

### Desenvolvimento

```bash
bun dev
# ou
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no seu navegador.

### Build para Produção

```bash
bun run build
# ou
npm run build
```

### Preview da Build

```bash
bun run preview
# ou
npm run preview
```

### Testes

```bash
# Testes unitários
bun test
# ou
npm run test

# Watch mode
bun test:watch
# ou
npm run test:watch
```

### Linting

```bash
bun run lint
# ou
npm run lint
```

## 📁 Estrutura do Projeto

```
src/
├── components/        # Componentes reutilizáveis
│   ├── ui/           # Componentes base (Shadcn/ui)
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   └── ...
├── pages/            # Páginas da aplicação
├── lib/              # Utilitários e funções auxiliares
├── messages/         # Ficheiros de tradução (i18n)
├── hooks/            # Custom React hooks
├── assets/           # Imagens, ícones, etc.
└── test/             # Testes unitários
```

## 🌍 Páginas

- **Home** - Página inicial com catálogo de produtos
- **Serviços** - Listagem de serviços disponíveis
- **Sobre** - Informações sobre a empresa
- **Contacto** - Formulário de contacto
- **Confirmação** - Página de confirmação pós-contacto

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, PostCSS
- **UI Components**: Shadcn/ui, Radix UI
- **Formulários**: React Hook Form
- **Validação**: Zod
- **Testes**: Vitest
- **Linting**: ESLint
- **i18n**: Sistema de tradução customizado

## 📝 Variáveis de Ambiente

Crie um ficheiro `.env.local` na raiz do projeto:

```
# Exemplo de variáveis (ajuste conforme necessário)
VITE_APP_TITLE=MOZAMW
```

## 🤝 Contribuindo

1. Faça um Fork do projeto
2. Crie um branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para o branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o ficheiro [LICENSE](LICENSE) para detalhes.

## 📧 Suporte

Para questões ou sugestões, entre em contacto através do formulário de contacto no site ou abra uma issue no repositório.

---

Desenvolvido com ❤️
