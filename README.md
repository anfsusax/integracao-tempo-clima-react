# 🌤️ Consulta CEP e Clima

Aplicação React moderna que integra APIs públicas para consulta de CEP e previsão do tempo, desenvolvida com foco em boas práticas, UX, testes e responsividade.

## 📖 Sobre o Projeto

Assim como Moisés precisou de orientação divina para guiar o povo de Israel pelo deserto, esta aplicação serve como um guia confiável para encontrar endereços e prever condições climáticas. Da mesma forma que o cajado de Moisés se transformou em serpente para demonstrar poder, nossa aplicação transforma um simples CEP em informações completas de localização e clima, demonstrando o poder da integração de APIs modernas.

## 🚀 Tecnologias

- **React 19** - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool moderna e rápida
- **React Hook Form** - Gerenciamento de formulários performático
- **Zod** - Validação de schemas TypeScript-first
- **TanStack Query** - Gerenciamento de estado servidor e cache
- **React Router** - Roteamento para aplicações React
- **Tailwind CSS** - Framework CSS utility-first
- **Vitest** - Framework de testes rápido
- **Testing Library** - Utilitários para testes de componentes React

## 📋 Funcionalidades

### US01 - Consulta de CEP
- Formulário com validação em tempo real
- Máscara automática de CEP (XXXXX-XXX)
- Consulta primária na BrasilAPI CEP v2
- Fallback automático para ViaCEP em caso de falha
- Exibição completa de dados do endereço
- Feedback visual durante carregamento

### US02 - Consulta de Clima
- Integração automática após consulta de CEP
- Seleção de dias de previsão (1-7 dias)
- Uso de coordenadas quando disponíveis
- Geocodificação automática quando necessário
- Exibição de temperatura atual, sensação térmica e umidade
- Previsão diária com temperaturas mínimas e máximas
- Cache inteligente de 10 minutos

### US03 - Interface Responsiva
- Layout adaptável de 320px a 1920px+
- Design moderno e acessível
- Estados visuais claros (hover, focus, disabled)
- Feedback adequado para todas as ações
- Contraste adequado para leitura

### US04 - Tratamento de Erros
- Mensagens de erro amigáveis e contextuais
- Tratamento específico para diferentes tipos de erro
- Opção de retry manual
- Estados de loading bem definidos
- Timeout e retry automático nas requisições

### US05 - Histórico de Consultas
- Armazenamento das últimas 10 consultas
- Persistência no localStorage
- Seleção rápida de consultas anteriores
- Formatação de datas relativas
- Opção de limpar histórico

### US06 - Testes Automatizados
- Testes unitários para utilitários e validações
- Testes de integração para fluxos completos
- Testes de componentes com Testing Library
- Cobertura de funcionalidades críticas
- Mocking de APIs para testes consistentes

## 🛠️ Instalação

### Pré-requisitos

- Node.js 18+ e npm (ou yarn/pnpm)
- Git

### Passos

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd integracao-tempo-clima
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto em modo desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

## 📜 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Preview do build de produção
- `npm test` - Executa testes
- `npm run test:ui` - Executa testes com interface visual
- `npm run test:coverage` - Executa testes com relatório de cobertura
- `npm run lint` - Verifica código com ESLint
- `npm run format` - Formata código com Prettier

## 🐳 Docker

### Build da imagem

```bash
docker build -t integracao-tempo-clima .
```

### Executar container

```bash
docker run -p 8080:80 integracao-tempo-clima
```

### Docker Compose

```bash
docker-compose up -d
```

A aplicação estará disponível em `http://localhost:8080`

## 🏗️ Estrutura do Projeto

```
integracao-tempo-clima/
├── src/
│   ├── components/          # Componentes React reutilizáveis
│   │   ├── CepForm.tsx
│   │   ├── CepResult.tsx
│   │   ├── WeatherCard.tsx
│   │   ├── WeatherSelector.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── HistoryList.tsx
│   │   └── Layout.tsx
│   ├── pages/               # Páginas da aplicação
│   │   └── HomePage.tsx
│   ├── services/            # Serviços de API
│   │   ├── cepService.ts
│   │   └── weatherService.ts
│   ├── hooks/               # Hooks customizados
│   │   └── useCepHistory.ts
│   ├── utils/               # Funções utilitárias
│   │   ├── cepValidation.ts
│   │   └── dateFormat.ts
│   ├── types/               # Definições TypeScript
│   │   └── index.ts
│   ├── tests/               # Configuração de testes
│   │   └── setup.ts
│   ├── App.tsx              # Componente raiz
│   ├── main.tsx             # Entry point
│   └── index.css            # Estilos globais
├── public/                  # Arquivos estáticos
├── tests/                   # Testes automatizados
│   ├── components/
│   ├── services/
│   ├── utils/
│   └── hooks/
├── Dockerfile               # Configuração Docker
├── docker-compose.yml       # Docker Compose
├── nginx.conf              # Configuração Nginx
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🔌 APIs Utilizadas

### CEP
- **BrasilAPI CEP v2** (Primária)
  - Endpoint: `https://brasilapi.com.br/api/cep/v2/{cep}`
  - Retorna coordenadas quando disponíveis

- **ViaCEP** (Fallback)
  - Endpoint: `https://viacep.com.br/ws/{cep}/json/`
  - Usado quando BrasilAPI falha

### Clima
- **Open-Meteo Forecast**
  - Endpoint: `https://api.open-meteo.com/v1/forecast`
  - Previsão do tempo baseada em coordenadas

- **Open-Meteo Geocoding**
  - Endpoint: `https://geocoding-api.open-meteo.com/v1/search`
  - Conversão de cidade/UF em coordenadas

## 🧪 Testes

A aplicação possui testes automatizados cobrindo:

- Validação de CEP
- Formatação de dados
- Hooks customizados
- Utilitários e helpers
- Componentes React
- Fluxos de integração

Execute os testes com:
```bash
npm test
```

Para ver a interface visual dos testes:
```bash
npm run test:ui
```

Para gerar relatório de cobertura:
```bash
npm run test:coverage
```

## 🎨 Decisões Técnicas

### Gerenciamento de Estado
- **TanStack Query**: Escolhido para gerenciar estado servidor, cache e sincronização
- **React Hook Form**: Para formulários performáticos com validação

### Validação
- **Zod**: Validação TypeScript-first, type-safe e performática

### Estilização
- **Tailwind CSS**: Escolhido por sua produtividade, consistência e facilidade de manutenção

### Testes
- **Vitest**: Framework moderno e rápido, compatível com Vite
- **Testing Library**: Foco em testes que simulam comportamento do usuário

### Build e Deploy
- **Vite**: Build tool extremamente rápida
- **Nginx**: Servidor web eficiente para produção
- **Docker**: Containerização para consistência entre ambientes

## 📱 Responsividade

A aplicação foi desenvolvida com mobile-first approach:

- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

## ♿ Acessibilidade

- Semântica HTML adequada
- Labels e ARIA attributes
- Contraste de cores adequado
- Navegação por teclado
- Feedback visual claro

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👥 Personas

Este projeto foi desenvolvido considerando as seguintes personas:

- **Usuário**: Busca informações de CEP e clima de forma rápida e intuitiva
- **Integrador**: Precisa de APIs confiáveis e bem documentadas
- **Testador**: Requer testes automatizados e cobertura adequada
- **Mantenedor (Dev)**: Necessita código limpo, organizado e bem documentado
- **Avaliador**: Precisa de documentação clara e projeto executável facilmente

## 🐛 Problemas Conhecidos

Nenhum problema conhecido no momento. Se encontrar algum, por favor abra uma issue.

## 🔮 Próximas Melhorias

- [ ] Suporte a múltiplos idiomas
- [ ] Gráficos de temperatura ao longo do tempo
- [ ] Exportação de histórico
- [ ] Modo escuro
- [ ] Notificações de clima
- [ ] Integração com mapas

---

Desenvolvido com ❤️ usando React 19 + TypeScript

