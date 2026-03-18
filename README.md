# 🏛️ Landing Page - Advogado

> Uma landing page moderna e responsiva desenvolvida para profissionais da área jurídica.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## 📋 Sobre o Projeto

Este projeto é uma landing page profissional criada para advogados e escritórios de advocacia. O design moderno e responsivo foi desenvolvido para apresentar serviços jurídicos, destacar áreas de atuação e facilitar o contato com potenciais clientes.

### ✨ Características

- 🎨 Design moderno e profissional
- 📱 Totalmente responsivo (mobile-first)
- ⚡ Performance otimizada com Vite
- 🎯 Foco em conversão de clientes
- ♿ Acessibilidade web (WCAG)
- 🚀 Deploy fácil e rápido

## 🛠️ Tecnologias Utilizadas

Este projeto foi desenvolvido com as seguintes tecnologias:

- **[React](https://react.dev/)** - Biblioteca JavaScript para construção de interfaces
- **[Vite](https://vitejs.dev/)** - Build tool moderna e rápida
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utilitário
- **[ESLint](https://eslint.org/)** - Ferramenta de linting para JavaScript
- **[PostCSS](https://postcss.org/)** - Ferramenta para transformar CSS

## 📁 Estrutura do Projeto

```
advogado-landingpage/
├── public/              # Arquivos estáticos
├── src/                 # Código fonte
│   ├── components/      # Componentes React
│   ├── assets/          # Imagens, ícones, etc
│   ├── styles/          # Arquivos de estilo
│   ├── App.jsx          # Componente principal
│   └── main.jsx         # Entry point
├── index.html           # HTML principal
├── package.json         # Dependências do projeto
├── vite.config.js       # Configuração do Vite
├── tailwind.config.js   # Configuração do Tailwind
└── README.md            # Documentação
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- [Node.js](https://nodejs.org/en/) (versão 16 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

### 🔧 Instalação

1. **Clone o repositório**

```bash
git clone https://github.com/RondneyLoiola/advogado-landingpage.git
```

2. **Acesse a pasta do projeto**

```bash
cd advogado-landingpage
```

3. **Instale as dependências**

```bash
npm install
# ou
yarn install
```

### 💻 Executando em Desenvolvimento

```bash
npm run dev
# ou
yarn dev
```

O projeto estará disponível em: `http://localhost:5173`

### 🏗️ Build para Produção

```bash
npm run build
# ou
yarn build
```

Os arquivos otimizados serão gerados na pasta `dist/`

### 👁️ Preview do Build

```bash
npm run preview
# ou
yarn preview
```

## 📦 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria a build de produção |
| `npm run preview` | Visualiza a build de produção localmente |
| `npm run lint` | Executa o linter para verificar o código |

## 🎨 Customização

### Cores e Tema

As cores principais podem ser alteradas no arquivo `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#...',
        secondary: '#...',
        // adicione suas cores
      }
    }
  }
}
```

### Conteúdo

Para alterar o conteúdo da landing page, edite os componentes dentro da pasta `src/components/`

## 🤝 Como Contribuir

Contribuições são sempre bem-vindas! Se você quer contribuir com o projeto:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adicionando uma nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Rondney Loiola**

- GitHub: [@RondneyLoiola](https://github.com/RondneyLoiola)
- LinkedIn: [Seu LinkedIn]() _(adicione seu link)_

## 📞 Contato

Se você tiver alguma dúvida ou sugestão sobre o projeto, sinta-se à vontade para entrar em contato!

---

⭐ Se este projeto te ajudou de alguma forma, considere dar uma estrela no repositório!

**Desenvolvido com 💙 por Rondney Loiola**
