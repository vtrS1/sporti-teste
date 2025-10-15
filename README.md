# 📊 SportiDashboard

Uma aplicação moderna de dashboard desenvolvida em Angular para visualização e análise de dados esportivos com funcionalidades de fiscalização e monitoramento.

## 🚀 Tecnologias Utilizadas

- **Angular 17** - Framework principal
- **TypeScript** - Linguagem de programação
- **SCSS** - Pré-processador CSS
- **Tailwind CSS** - Framework CSS utilitário
- **Angular SSR** - Server-Side Rendering
- **PostCSS** - Processamento de CSS

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── core/
│   │   ├── models/          # Modelos de dados (Fiscalização)
│   │   └── services/        # Serviços principais (Dashboard)
│   ├── pages/
│   │   └── home/           # Página principal
│   │       ├── card/       # Componente de cartões
│   │       ├── oversight/  # Componente de fiscalização
│   │       └── pie/        # Componente de gráficos pizza
│   └── shared/
│       ├── components/     # Componentes compartilhados
│       │   ├── sidebar/    # Barra lateral de navegação
│       │   └── topbar/     # Barra superior
│       └── services/       # Serviços compartilhados
└── assets/                 # Recursos estáticos
```

## 🛠️ Instalação e Configuração

1. **Clone o repositório:**

```bash
git clone [url-do-repositorio]
cd sporti-teste
```

2. **Instale as dependências:**

```bash
npm install
```

3. **Execute o projeto:**

```bash
npm start
# ou
ng serve
```

4. **Acesse a aplicação:**
   Navegue para `http://localhost:4200/`

## 🎨 Design System

O projeto utiliza Tailwind CSS para estilização, proporcionando:

- Design consistente e moderno
- Responsividade nativa
- Componentes reutilizáveis
- Performance otimizada
