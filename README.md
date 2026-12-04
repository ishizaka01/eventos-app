# Gerenciador de Eventos

Aplicação full stack para cadastrar, consultar, editar e excluir **eventos** e seus **participantes**, com autenticação JWT e documentação Swagger.

Projeto do Trabalho Final de Frameworks Web II - UNILAVRAS (Prof. João Marcelo de Almeida Garcia).

## Integrantes

| Nome completo |
|---|
| Henrique Candido Ishizaka |

## Links

| Item | Link |
|---|---|
| Repositório | https://github.com/ishizaka01/eventos-app |
| Vídeo de demonstração | COLE_AQUI_O_LINK_DO_VIDEO |
| Deploy do back-end (Swagger) | COLE_AQUI_O_LINK_DO_DEPLOY_OU_REMOVA_ESTA_LINHA |
| Deploy do front-end | COLE_AQUI_O_LINK_DO_DEPLOY_OU_REMOVA_ESTA_LINHA |

## Tecnologias

- **Front-end:** React, Vite, React Router, Material UI e Axios.
- **Back-end:** Java 25, Spring Boot 4, Spring Web MVC, Spring Data JPA, Bean Validation e Spring Security.
- **Banco de dados:** H2 (persistência em arquivo).
- **Autenticação:** JWT (biblioteca jjwt).
- **Documentação:** Swagger UI (springdoc-openapi).

## Modelagem

```
Evento (1) ------- (N) Participante          Usuario (autenticação)
```

- **Evento:** id, nome, descrição, data e local.
- **Participante:** id, nome, e-mail e evento (relacionamento `@ManyToOne`).
- **Usuario:** id, nome, e-mail (único) e senha (armazenada com BCrypt).

## Requisitos

- JDK 25 ou superior.
- Node.js 22 ou superior e npm.

## Como executar localmente

Abra dois terminais na pasta do projeto.

### 1. Back-end

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

No Linux/macOS: `./mvnw spring-boot:run`.

- API: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- Console H2: `http://localhost:8080/h2-console`
  - JDBC URL: `jdbc:h2:file:./data/eventosdb`
  - User Name: `sa`
  - Password: em branco.

**Variáveis de ambiente (opcionais):**

| Variável | Descrição | Padrão |
|---|---|---|
| `JWT_SECRET` | Chave usada para assinar o token JWT (mínimo de 32 caracteres). Defina uma chave própria em produção. | valor de desenvolvimento em `application.properties` |

Exemplo no PowerShell:

```powershell
$env:JWT_SECRET = "uma-chave-secreta-com-pelo-menos-32-caracteres"
.\mvnw.cmd spring-boot:run
```

### 2. Front-end

```powershell
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Se a API estiver em outro endereço, crie um arquivo `.env` dentro de `frontend`, usando `.env.example` como modelo:

```env
VITE_API_URL=http://localhost:8080
```

Depois de alterar o `.env`, reinicie o Vite.

### 3. Primeiro acesso

1. Abra `http://localhost:5173`. Você será redirecionado para a tela de login.
2. Clique em **Cadastre-se**, crie uma conta e você entrará automaticamente.
3. Use o sistema normalmente. O botão **Sair** encerra a sessão.

## Funcionalidades

- Cadastro e login de usuários (JWT).
- Rotas do front-end protegidas: sem login, o usuário é redirecionado para `/login`.
- Listar, cadastrar, consultar, editar e excluir eventos (não permite excluir evento com participantes).
- Listar, cadastrar, editar e excluir participantes de um evento.
- Validação de campos obrigatórios e formato de e-mail.
- Indicadores de carregamento (loading) e exibição das mensagens de erro da API.

## Autenticação (JWT)

- `POST /auth/register` e `POST /auth/login` são públicos e retornam `{ token, nome, email }`.
- Todas as rotas `/eventos/**` e `/participantes/**` exigem o cabeçalho:

```
Authorization: Bearer <token>
```

- Sem token, ou com token inválido/expirado, a API responde `401` em JSON.
- No front-end, um interceptor do Axios (`src/services/api.js`) anexa o token automaticamente e encerra a sessão se a API responder `401`.
- O token expira em 24 horas (`jwt.expiration-ms`).

## Documentação da API (Swagger)

Com o back-end rodando, acesse `http://localhost:8080/swagger-ui.html` (JSON da especificação em `/v3/api-docs`).

Para testar rotas protegidas no Swagger:

1. Execute `POST /auth/login` (ou `/auth/register`) e copie o valor de `token` da resposta.
2. Clique em **Authorize**, cole o token (sem a palavra `Bearer`) e confirme.
3. Execute os endpoints de Eventos e Participantes.

## Endpoints

| Método | Endpoint | Acesso | Finalidade |
|---|---|---|---|
| POST | `/auth/register` | Público | Registrar usuário |
| POST | `/auth/login` | Público | Autenticar usuário |
| GET | `/eventos` | JWT | Listar eventos |
| GET | `/eventos/{id}` | JWT | Buscar evento |
| POST | `/eventos` | JWT | Cadastrar evento |
| PUT | `/eventos/{id}` | JWT | Atualizar evento |
| DELETE | `/eventos/{id}` | JWT | Excluir evento |
| GET | `/participantes?eventoId={id}` | JWT | Listar participantes (filtro opcional por evento) |
| GET | `/participantes/{id}` | JWT | Buscar participante |
| POST | `/participantes` | JWT | Cadastrar participante |
| PUT | `/participantes/{id}` | JWT | Atualizar participante |
| DELETE | `/participantes/{id}` | JWT | Excluir participante |

### Exemplo de JSON para registrar um usuário

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "senha": "123456"
}
```

### Exemplo de JSON para cadastrar um evento

```json
{
  "nome": "Workshop de Tecnologia",
  "descricao": "Evento sobre desenvolvimento de software",
  "data": "2026-12-15",
  "local": "Lavras - MG"
}
```

### Exemplo de JSON para cadastrar um participante

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "evento": {
    "id": 1
  }
}
```

## Estrutura do projeto

```
eventos-app/
  backend/src/main/java/com/eventos/api/
    config/        SecurityConfig, OpenApiConfig
    controller/    Auth, Evento e Participante
    service/       regras de negócio
    repository/    Spring Data JPA
    model/         entidades JPA
    dto/           objetos de entrada e saída de autenticação
    security/      JwtService e JwtAuthFilter
    exception/     tratamento global de erros
  frontend/src/
    components/    Layout, ProtectedRoute, AuthCard, ParticipanteDialog
    context/       AuthContext e AuthProvider
    hooks/         useAuth
    pages/         Login, Registro, Eventos, Formulário e Detalhes
    services/      api (Axios), authService, eventoService, participanteService
    utils/         formatação de datas e mensagens de erro
```

## Verificações

Front-end:

```powershell
npm run lint
npm run build
```

Back-end:

```powershell
.\mvnw.cmd test
```
