<<<<<<< HEAD
<div align="center">

# 👗 C&M Charmes Moda — E-commerce Full-Stack

**Vitrine digital e sistema de pedidos para moda feminina, evoluindo de front-end estático para arquitetura back-end tipada com foco em Zero Trust e DevSecOps.**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

</div>

---

## 🛠️ Arquitetura & Tecnologias

| Camada | Tecnologias | Papel no Projeto |
| :--- | :--- | :--- |
| **Front-end** | HTML5, CSS3, JavaScript Vanilla | Vitrine de moda, filtros, seleção de tamanho e sacola |
| **Back-end** | Node.js, TypeScript, Fastify, **Zod** | API REST tipada (`GET /produtos`, `POST /pedidos`), validação estrita e regras de negócio |
| **Banco & Segurança** | PostgreSQL / Supabase | Persistência de catálogo, pedidos, itens com preço congelado e controle de estoque |
| **CI & DevSecOps** | GitHub Actions (`npm audit`, `tsc`) | Checagem de tipagem, build e auditoria automatizada de dependências |

---

## 🔒 Segurança & Boas Práticas (DevSecOps)

| Vetor de Risco | Mitigação Implementada | Camada |
| :--- | :--- | :--- |
| **Adulteração de Preços / Totais** | Modelo **Zero Trust**: o servidor calcula `totalOficial` e congela preço unitário ignorando valores enviados pelo cliente | Back-end |
| **Estoque Insuficiente / Inconsistente** | Validação de disponibilidade, tamanho e baixa de estoque no servidor antes de confirmar o pedido | Back-end |
| **Payload Malicioso ou Inválido** | Validação estrita de schema, tipos, UUIDs, enums e limites de quantidade com **Zod** | API REST |
| **Dependências Vulneráveis & Segredos** | Variáveis em `.env` (fora do Git) e esteira em `.github/workflows/ci-devsecops.yml` com `npm audit` | CI / DevSecOps |

---

## 📐 Modelagem UML

### 1. Diagrama de Casos de Uso

<div align="center">
  <img src="docs/uml/casos-de-uso.png" alt="Diagrama de Casos de Uso UML - C&M Charmes Moda" width="100%" />
</div>

### 2. Diagrama de Classes (Domínio e Estoque)

<div align="center">
  <img src="docs/uml/diagrama-classes.png" alt="Diagrama de Classes UML - C&M Charmes Moda" width="100%" />
</div>

### 3. Diagrama de Sequência (POST /pedidos — Zero Trust)

<div align="center">
  <img src="docs/uml/diagrama-sequencia.png" alt="Diagrama de Sequência UML - POST /pedidos" width="100%" />
</div>

### 4. Diagrama de Componentes

<div align="center">
  <img src="docs/uml/diagrama-componentes.png" alt="Diagrama de Componentes UML - C&M Charmes Moda" width="100%" />
</div>

---

## 📂 Estrutura do Projeto

```text
c&m-version2/
├── .github/
│   └── workflows/
│       └── ci-devsecops.yml          # Pipeline de typecheck, build e npm audit
├── docs/
│   ├── modelagem-uml.md              # Diagramas UML em Mermaid
│   └── uml/                          # Imagens exportadas dos diagramas UML
├── backend/
│   ├── .env.example                  # Exemplo de variáveis de ambiente
│   ├── package.json                  # Scripts e dependências (Fastify, Zod, TypeScript)
│   ├── tsconfig.json                 # Configuração estrita do TypeScript
│   └── src/
│       ├── server.ts                 # Inicialização do servidor e CORS
│       ├── data/
│       │   └── catalogo-inicial.ts   # Catálogo inicial, tamanhos e estoque
│       ├── schemas/
│       │   └── pedido.schema.ts      # Validação de entrada com Zod
│       └── routes/
           ├── produtos.ts           # Rota GET /produtos
           └── pedidos.ts            # Rota POST /pedidos (Zero Trust + estoque)
└── README.md
```

---

## 🚀 Roadmap de Evolução

* **API Local & Testes:** Validar `GET /produtos`, `POST /pedidos` (baixa de estoque e rejeição com HTTP 400 via Zod) e fluxo completo no servidor local.
* **Persistência Relacional:** Conectar PostgreSQL / Supabase para persistir `produtos`, `pedidos` e `itens_pedido` com preço congelado.
* **Segurança & Integração Front-end:** Avaliar atualização das dependências sinalizadas no `npm audit` e conectar a vitrine web à API REST.

---

<div align="center">

Desenvolvido por **Letícia Queiroz**  
Graduanda em Análise e Desenvolvimento de Sistemas • Foco em **Back-end, Infraestrutura e DevSecOps**

</div>
=======
'<div align="center">' \
'' \
'# 👗 C&M Charmes Moda — E-commerce Full-Stack' \
'' \
'**Vitrine digital e sistema de pedidos para moda feminina, evoluindo de front-end estático para arquitetura back-end tipada com foco em Zero Trust e DevSecOps.**' \
'' \
'![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)' \
'![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)' \
'![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)' \
'![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)' \
'![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)' \
'' \
'</div>' \
'' \
'---' \
'' \
'## 🛠️ Arquitetura & Tecnologias' \
'' \
'| Camada | Tecnologias | Papel no Projeto |' \
'| :--- | :--- | :--- |' \
'| **Front-end** | HTML5, CSS3, JavaScript Vanilla | Vitrine de moda, filtros, seleção de tamanho e sacola |' \
'| **Back-end** | Node.js, TypeScript, Fastify, **Zod** | API REST tipada (`GET /produtos`, `POST /pedidos`), validação estrita e regras de negócio |' \
'| **Banco & Segurança** | PostgreSQL / Supabase | Persistência de catálogo, pedidos, itens com preço congelado e controle de estoque |' \
'| **CI & DevSecOps** | GitHub Actions (`npm audit`, `tsc`) | Checagem de tipagem, build e auditoria automatizada de dependências |' \
'' \
'---' \
'' \
'## 🔒 Segurança & Boas Práticas (DevSecOps)' \
'' \
'| Vetor de Risco | Mitigação Implementada | Camada |' \
'| :--- | :--- | :--- |' \
'| **Adulteração de Preços / Totais** | Modelo **Zero Trust**: o servidor calcula `totalOficial` e congela preço unitário ignorando valores enviados pelo cliente | Back-end |' \
'| **Estoque Insuficiente / Inconsistente** | Validação de disponibilidade, tamanho e baixa de estoque no servidor antes de confirmar o pedido | Back-end |' \
'| **Payload Malicioso ou Inválido** | Validação estrita de schema, tipos, UUIDs, enums e limites de quantidade com **Zod** | API REST |' \
'| **Dependências Vulneráveis & Segredos** | Variáveis em `.env` (fora do Git) e esteira em `.github/workflows/ci-devsecops.yml` com `npm audit` | CI / DevSecOps |' \
'' \
'---' \
'' \
'## 📐 Modelagem UML' \
'' \
'### 1. Diagrama de Casos de Uso' \
'' \
'<div align="center">' \
'  <img src="docs/uml/casos-de-uso.png" alt="Diagrama de Casos de Uso UML - C&M Charmes Moda" width="100%" />' \
'</div>' \
'' \
'### 2. Diagrama de Classes (Domínio e Estoque)' \
'' \
'<div align="center">' \
'  <img src="docs/uml/diagrama-classes.png" alt="Diagrama de Classes UML - C&M Charmes Moda" width="100%" />' \
'</div>' \
'' \
'### 3. Diagrama de Sequência (POST /pedidos — Zero Trust)' \
'' \
'<div align="center">' \
'  <img src="docs/uml/diagrama-sequencia.png" alt="Diagrama de Sequência UML - POST /pedidos" width="100%" />' \
'</div>' \
'' \
'### 4. Diagrama de Componentes' \
'' \
'<div align="center">' \
'  <img src="docs/uml/diagrama-componentes.png" alt="Diagrama de Componentes UML - C&M Charmes Moda" width="100%" />' \
'</div>' \
'' \
'---' \
'' \
'## 📂 Estrutura do Projeto' \
'' \
'```text' \
'c&m-version2/' \
'├── .github/' \
'│   └── workflows/' \
'│       └── ci-devsecops.yml          # Pipeline de typecheck, build e npm audit' \
'├── docs/' \
'│   ├── modelagem-uml.md              # Diagramas UML em Mermaid' \
'│   └── uml/                          # Imagens exportadas dos diagramas UML' \
'├── backend/' \
'│   ├── .env.example                  # Exemplo de variáveis de ambiente' \
'│   ├── package.json                  # Scripts e dependências (Fastify, Zod, TypeScript)' \
'│   ├── tsconfig.json                 # Configuração estrita do TypeScript' \
'│   └── src/' \
'│       ├── server.ts                 # Inicialização do servidor e CORS' \
'│       ├── data/' \
'│       │   └── catalogo-inicial.ts   # Catálogo inicial, tamanhos e estoque' \
'│       ├── schemas/' \
'│       │   └── pedido.schema.ts      # Validação de entrada com Zod' \
'│       └── routes/' \
'           ├── produtos.ts           # Rota GET /produtos' \
'           └── pedidos.ts            # Rota POST /pedidos (Zero Trust + estoque)' \
'└── README.md' \
'```' \
'' \
'---' \
'' \
'## 🚀 Roadmap de Evolução' \
'' \
'* **API Local & Testes:** Validar `GET /produtos`, `POST /pedidos` (baixa de estoque e rejeição com HTTP 400 via Zod) e fluxo completo no servidor local.' \
'* **Persistência Relacional:** Conectar PostgreSQL / Supabase para persistir `produtos`, `pedidos` e `itens_pedido` com preço congelado.' \
'* **Segurança & Integração Front-end:** Avaliar atualização das dependências sinalizadas no `npm audit` e conectar a vitrine web à API REST.' \
'' \
'---' \
'' \
'<div align="center">' \
'' \
'Desenvolvido por **Letícia Queiroz**  ' \
'Graduanda em Análise e Desenvolvimento de Sistemas • Foco em **Back-end, Infraestrutura e DevSecOps**' \
'' \
'</div>' \
> README.md
>>>>>>> e649def9fa59fa9dbc879bceaf5f800593b42374
