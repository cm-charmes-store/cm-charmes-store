# Modelagem UML — C&M Charmes Moda (Evolução TypeScript + Node.js + DevSecOps)

## 1. Diagrama de Casos de Uso

```mermaid
flowchart LR
    Cliente((Cliente))
    Gestor((Gestor / Loja))
    Pipeline((CI / DevSecOps))

    subgraph Sistema C&M Charmes
        UC1([Explorar Catálogo e Filtros])
        UC2([Selecionar Tamanho e Montar Sacola])
        UC3([Enviar Pedido para Validação e Registro])
        UC4([Gerenciar Peças, Preços e Estoque])
        UC5([Rodar Checagens de Tipos, Build e Segurança])
    end

    Cliente --> UC1
    Cliente --> UC2
    Cliente --> UC3

    Gestor --> UC4
    Pipeline --> UC5
```

## 2. Diagrama de Classes

```mermaid
classDiagram
    class Produto {
        +UUID id
        +String nome
        +String categoria
        +String tamanho
        +Decimal preco
        +Int estoque
        +Boolean ativo
        +verificarDisponibilidade(qtd: Int) Boolean
        +baixarEstoque(qtd: Int) Void
    }

    class Pedido {
        +UUID id
        +String clienteNome
        +String telefone
        +String endereco
        +FormaPagamento formaPagamento
        +StatusPedido status
        +Decimal totalOficial
        +DateTime criadoEm
        +calcularTotalOficial() Decimal
    }

    class ItemPedido {
        +UUID id
        +UUID pedidoId
        +UUID produtoId
        +String tamanho
        +Int quantidade
        +Decimal precoUnitarioCongelado
        +calcularSubtotal() Decimal
    }

    class FormaPagamento {
        <<enumeration>>
        PIX
        BOLETO
        CARTAO
        WHATSAPP
    }

    class StatusPedido {
        <<enumeration>>
        PENDENTE
        CONFIRMADO
        ENVIADO
        CANCELADO
    }

    Pedido "1" *-- "1..*" ItemPedido : contém
    Produto "1" -- "0..*" ItemPedido : referencia
    Pedido --> FormaPagamento : utiliza
    Pedido --> StatusPedido : possui
```

## 3. Diagrama de Sequência (`POST /pedidos`)

```mermaid
sequenceDiagram
    actor Cliente
    participant Front as Front-end (Vitrine Web)
    participant API as API Node.js + TypeScript
    participant DB as Banco de Dados / Persistência

    Cliente->>Front: Escolhe peça, tamanho, quantidade e envia pedido
    Front->>API: POST /pedidos { cliente, itens: [{ produtoId, tamanho, qtd }] }
    API->>API: Valida schema e tipos na entrada

    alt Payload inválido
        API-->>Front: HTTP 400 Bad Request
        Front-->>Cliente: Exibe mensagem de validação
    else Payload válido
        API->>DB: Consulta preço oficial, ativo e estoque disponível
        DB-->>API: Retorna dados oficiais
        API->>API: Recalcula total no servidor e confere estoque (Zero Trust)

        alt Estoque insuficiente ou produto inativo
            API-->>Front: HTTP 409 / 422 (Estoque indisponível)
            Front-->>Cliente: Informa indisponibilidade da peça
        else Estoque disponível
            API->>DB: Grava Pedido + ItemPedido (preço congelado) e desconta estoque
            DB-->>API: Confirma persistência e ID do pedido
            API-->>Front: HTTP 201 Created { pedidoId, totalOficial, status }
            Front-->>Cliente: Exibe confirmação
        end
    end
```

## 4. Diagrama de Componentes

```mermaid
flowchart TB
    subgraph ClientSide["Camada Cliente (Vitrine Web)"]
        UI[Catálogo, Filtros & Sacola]
        Storage[(localStorage / Estado Local)]
    end

    subgraph ServerSide["Camada Back-end (Node.js + TypeScript)"]
        Routes[Rotas REST: GET /produtos, POST /pedidos]
        Validator[Validação Estrita de Contrato]
        Domain[Regras Zero Trust, Preço & Estoque]
        Repo[Camada de Persistência]
    end

    subgraph DataLayer["Banco de Dados"]
        PG[(Tabelas: produtos, pedidos, itens_pedido)]
    end

    subgraph SecOps["Práticas DevSecOps & CI"]
        Env[Variáveis de Ambiente / Segredos Isolados]
        CI[GitHub Actions: Typecheck, Build & Auditoria]
    end

    UI --> Storage
    UI -->|JSON: produtoId, tamanho, qtd| Routes
    Routes --> Validator --> Domain --> Repo --> PG
    Domain -.->|Configuração sem segredos no código| Env
    CI -.->|Valida código e dependências a cada push| Routes
```
