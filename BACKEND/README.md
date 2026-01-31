# 🚀 BACKEND - BerilsOn Loneke
## API REST Completa para Plataforma de Cursos Online

---

## 📋 ÍNDICE

- [Sobre](#sobre)
- [Tecnologias](#tecnologias)
- [Estrutura](#estrutura)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Uso](#uso)
- [API Endpoints](#api-endpoints)
- [Modelos de Dados](#modelos-de-dados)
- [Autenticação](#autenticação)
- [Pagamentos](#pagamentos)
- [Deployment](#deployment)

---

## 📖 SOBRE

Backend completo e profissional para o site BerilsOn Loneke, construído com Node.js, Express e MongoDB. Inclui sistema de autenticação, gestão de cursos, pagamentos via Stripe, upload de arquivos e muito mais.

### **Funcionalidades Principais:**

✅ Autenticação JWT completa (registro, login, recuperação de senha)
✅ CRUD completo de cursos e formações
✅ Sistema de inscrições e progresso do aluno
✅ Blog com comentários e likes
✅ Pagamentos via Stripe
✅ Upload de arquivos (imagens, vídeos)
✅ Sistema de emails (Nodemailer)
✅ Proteção contra ataques comuns
✅ Rate limiting
✅ Validação de dados
✅ Logs e monitoramento

---

## 🛠 TECNOLOGIAS

### **Core:**
- Node.js (>= 18.0.0)
- Express (^4.18.2)
- MongoDB / Mongoose (^8.0.3)

### **Segurança:**
- bcryptjs (^2.4.3) - Hash de senhas
- jsonwebtoken (^9.0.2) - JWT tokens
- helmet (^7.1.0) - Security headers
- express-rate-limit (^7.1.5) - Rate limiting
- express-mongo-sanitize (^2.2.0) - NoSQL injection
- xss-clean (^0.1.4) - XSS protection
- hpp (^0.2.3) - HTTP Parameter Pollution

### **Utilidades:**
- express-validator (^7.0.1) - Validação
- cors (^2.8.5) - CORS
- dotenv (^16.3.1) - Variáveis de ambiente
- cookie-parser (^1.4.6) - Cookies
- multer (^1.4.5) - Upload de arquivos
- sharp (^0.33.1) - Processamento de imagens
- nodemailer (^6.9.7) - Envio de emails
- slugify (^1.6.6) - Geração de slugs
- stripe (^14.10.0) - Pagamentos
- cloudinary (^1.41.3) - Hospedagem de imagens
- compression (^1.7.4) - Compressão
- morgan (^1.10.0) - Logger
- colors (^1.4.0) - Console colorido

### **Dev Dependencies:**
- nodemon (^3.0.2) - Auto-reload
- jest (^29.7.0) - Testes
- supertest (^6.3.3) - Testes de API

---

## 📁 ESTRUTURA

```
backend/
│
├── config/
│   └── database.js           # Configuração MongoDB
│
├── controllers/              # Lógica de negócio
│   ├── auth.js              # Autenticação
│   ├── users.js             # Usuários
│   ├── courses.js           # Cursos
│   ├── posts.js             # Blog
│   ├── enrollments.js       # Inscrições
│   ├── payments.js          # Pagamentos
│   └── contact.js           # Contato
│
├── middleware/              # Middleware customizado
│   ├── auth.js             # Autenticação/Autorização
│   ├── error.js            # Tratamento de erros
│   ├── upload.js           # Upload de arquivos
│   └── validators.js       # Validações
│
├── models/                  # Schemas MongoDB
│   ├── User.js             # Usuário
│   ├── Course.js           # Curso
│   ├── Post.js             # Post do blog
│   ├── Enrollment.js       # Inscrição
│   └── Payment.js          # Pagamento
│
├── routes/                  # Rotas da API
│   ├── auth.js             # /api/v1/auth
│   ├── users.js            # /api/v1/users
│   ├── courses.js          # /api/v1/courses
│   ├── posts.js            # /api/v1/posts
│   ├── enrollments.js      # /api/v1/enrollments
│   ├── payments.js         # /api/v1/payments
│   └── contact.js          # /api/v1/contact
│
├── services/                # Serviços
│   ├── email.service.js    # Envio de emails
│   ├── payment.service.js  # Stripe
│   └── upload.service.js   # Cloudinary
│
├── utils/                   # Utilitários
│   ├── errorResponse.js    # Classe de erro
│   ├── asyncHandler.js     # Async wrapper
│   └── seeder.js           # Seed do banco
│
├── uploads/                 # Arquivos temporários
│
├── .env.example            # Exemplo de variáveis
├── .gitignore             # Git ignore
├── package.json           # Dependências
├── server.js              # Entry point
└── README.md              # Este arquivo
```

---

## 📥 INSTALAÇÃO

### **1. Pré-requisitos:**

- Node.js >= 18.0.0
- npm >= 9.0.0
- MongoDB (local ou Atlas)
- Conta Stripe (para pagamentos)
- Conta Cloudinary (para uploads)

### **2. Clonar e instalar:**

```bash
# Clone o repositório
git clone [url-do-repo]

# Entre no diretório
cd backend

# Instale as dependências
npm install
```

### **3. Configurar banco de dados:**

**Opção A: MongoDB Local**
```bash
# Certifique-se que MongoDB está rodando
mongod

# Em outro terminal, crie o banco
mongo
> use berilson-loneke
```

**Opção B: MongoDB Atlas (Recomendado)**
1. Crie conta em https://www.mongodb.com/atlas
2. Crie um cluster
3. Copie a connection string
4. Cole no arquivo .env

---

## ⚙️ CONFIGURAÇÃO

### **1. Variáveis de Ambiente:**

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite o arquivo .env
nano .env
```

### **2. Variáveis Obrigatórias:**

```env
# Servidor
NODE_ENV=development
PORT=5000

# MongoDB
MONGO_URI=mongodb://localhost:27017/berilson-loneke

# JWT
JWT_SECRET=seu_secret_aqui_mude_isso
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30

# Email (Gmail)
EMAIL_SERVICE=gmail
EMAIL_FROM=noreply@berilsonloneke.com
EMAIL_FROM_NAME=BerilsOn Loneke
EMAIL_USERNAME=seu-email@gmail.com
EMAIL_PASSWORD=sua_senha_de_app

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLIC_KEY=pk_test_...

# Cloudinary
CLOUDINARY_CLOUD_NAME=seu_cloud_name
CLOUDINARY_API_KEY=sua_api_key
CLOUDINARY_API_SECRET=seu_api_secret

# URLs
CLIENT_URL=http://localhost:8000
API_URL=http://localhost:5000
```

### **3. Configurar Gmail (para emails):**

1. Ative autenticação de 2 fatores
2. Gere senha de app: https://myaccount.google.com/apppasswords
3. Use essa senha no EMAIL_PASSWORD

### **4. Configurar Stripe:**

1. Crie conta em https://stripe.com
2. Modo teste: Dashboard > Developers > API keys
3. Copie Secret key e Public key

### **5. Configurar Cloudinary:**

1. Crie conta em https://cloudinary.com
2. Dashboard > Settings
3. Copie Cloud name, API Key e API Secret

---

## 🚀 USO

### **Desenvolvimento:**

```bash
# Rodar com nodemon (auto-reload)
npm run dev

# Ou rodar normal
npm start
```

### **Seed do Banco (dados de teste):**

```bash
npm run seed
```

### **Testes:**

```bash
npm test
```

### **Produção:**

```bash
NODE_ENV=production npm start
```

---

## 📡 API ENDPOINTS

### **Base URL:** `http://localhost:5000/api/v1`

### **Autenticação** (`/auth`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| POST | `/register` | Registrar novo usuário | ❌ |
| POST | `/login` | Login | ❌ |
| GET | `/logout` | Logout | ✅ |
| GET | `/me` | Dados do usuário logado | ✅ |
| PUT | `/update-details` | Atualizar perfil | ✅ |
| PUT | `/update-password` | Alterar senha | ✅ |
| POST | `/forgot-password` | Esqueci minha senha | ❌ |
| PUT | `/reset-password/:token` | Resetar senha | ❌ |
| GET | `/verify-email/:token` | Verificar email | ❌ |

### **Usuários** (`/users`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/` | Listar usuários | Admin |
| GET | `/:id` | Buscar usuário | ✅ |
| PUT | `/:id` | Atualizar usuário | User/Admin |
| DELETE | `/:id` | Deletar usuário | Admin |
| PUT | `/:id/avatar` | Upload avatar | ✅ |

### **Cursos** (`/courses`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/` | Listar cursos | ❌ |
| GET | `/:id` | Buscar curso | ❌ |
| POST | `/` | Criar curso | Admin |
| PUT | `/:id` | Atualizar curso | Admin |
| DELETE | `/:id` | Deletar curso | Admin |
| POST | `/:id/reviews` | Avaliar curso | ✅ |
| GET | `/:id/aulas` | Listar aulas | ✅ |

### **Posts** (`/posts`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/` | Listar posts | ❌ |
| GET | `/:slug` | Buscar post | ❌ |
| POST | `/` | Criar post | Admin |
| PUT | `/:id` | Atualizar post | Admin |
| DELETE | `/:id` | Deletar post | Admin |
| POST | `/:id/like` | Curtir post | ✅ |
| POST | `/:id/comments` | Comentar | ✅ |

### **Inscrições** (`/enrollments`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/` | Minhas inscrições | ✅ |
| POST | `/` | Criar inscrição | ✅ |
| GET | `/:id` | Buscar inscrição | ✅ |
| PUT | `/:id/progress` | Atualizar progresso | ✅ |
| POST | `/:id/certificate` | Emitir certificado | ✅ |

### **Pagamentos** (`/payments`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| POST | `/create-checkout` | Criar checkout | ✅ |
| POST | `/webhook` | Webhook Stripe | ❌ |
| GET | `/` | Meus pagamentos | ✅ |
| GET | `/:id` | Buscar pagamento | ✅ |

### **Contato** (`/contact`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| POST | `/` | Enviar mensagem | ❌ |

---

## 💾 MODELOS DE DADOS

### **User (Usuário)**

```javascript
{
  nome: String,
  email: String (unique),
  senha: String (hashed),
  role: 'user' | 'premium' | 'vip' | 'admin',
  avatar: String,
  bio: String,
  telefone: String,
  website: String,
  redesSociais: {
    youtube: String,
    instagram: String,
    twitter: String,
    linkedin: String,
    github: String
  },
  cursosInscritos: [ObjectId],
  assinatura: {
    tipo: 'free' | 'premium' | 'vip',
    dataInicio: Date,
    dataFim: Date,
    status: 'active' | 'cancelled' | 'expired'
  },
  emailVerified: Boolean,
  timestamps: true
}
```

### **Course (Curso)**

```javascript
{
  titulo: String,
  slug: String (unique),
  descricao: String,
  descricaoCompleta: String,
  categoria: String,
  nivel: 'iniciante' | 'intermediario' | 'avancado',
  preco: Number,
  precoDesconto: Number,
  duracao: Number (horas),
  numeroAulas: Number,
  instrutor: ObjectId (User),
  thumbnail: String,
  videoIntro: String,
  modulos: [{
    titulo: String,
    ordem: Number,
    aulas: [{
      titulo: String,
      ordem: Number,
      duracao: Number,
      tipo: 'video' | 'texto' | 'quiz' | 'projeto',
      conteudo: String,
      gratuita: Boolean
    }]
  }],
  requisitos: [String],
  oquevaiaprender: [String],
  tags: [String],
  destaque: Boolean,
  status: 'rascunho' | 'publicado' | 'arquivado',
  estatisticas: {
    visualizacoes: Number,
    inscricoes: Number,
    avaliacaoMedia: Number,
    numeroAvaliacoes: Number
  },
  avaliacoes: [{
    usuario: ObjectId,
    nota: Number (1-5),
    comentario: String,
    data: Date
  }],
  timestamps: true
}
```

### **Enrollment (Inscrição)**

```javascript
{
  usuario: ObjectId (User),
  curso: ObjectId (Course),
  status: 'ativo' | 'concluido' | 'cancelado' | 'expirado',
  dataInscricao: Date,
  dataConclusao: Date,
  progresso: {
    percentual: Number (0-100),
    aulasCompletadas: [{
      moduloId: ObjectId,
      aulaId: ObjectId,
      dataConclusao: Date,
      tempoGasto: Number
    }],
    ultimaAulaAcessada: {
      moduloId: ObjectId,
      aulaId: ObjectId,
      dataAcesso: Date
    }
  },
  certificado: {
    emitido: Boolean,
    dataEmissao: Date,
    numeroSerie: String,
    urlPDF: String
  },
  timestamps: true
}
```

### **Payment (Pagamento)**

```javascript
{
  usuario: ObjectId (User),
  curso: ObjectId (Course),
  tipo: 'curso' | 'assinatura' | 'mentoria' | 'produto',
  valor: Number,
  moeda: 'BRL' | 'USD' | 'EUR',
  status: 'pendente' | 'processando' | 'aprovado' | 'recusado' | 'estornado',
  metodoPagamento: 'cartao_credito' | 'cartao_debito' | 'pix' | 'boleto',
  stripeSessionId: String,
  stripePaymentIntentId: String,
  comprovante: {
    numeroTransacao: String,
    urlRecibo: String
  },
  timestamps: true
}
```

---

## 🔐 AUTENTICAÇÃO

### **JWT (JSON Web Token)**

O sistema usa JWT para autenticação. O token é retornado no login e deve ser enviado em requisições protegidas.

### **Como usar:**

```javascript
// 1. Login
POST /api/v1/auth/login
{
  "email": "usuario@email.com",
  "senha": "senha123"
}

// Resposta:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}

// 2. Usar token em outras requisições
Headers: {
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### **Níveis de Acesso:**

1. **Público** - Sem autenticação
2. **User** - Usuário autenticado
3. **Premium** - Usuário com assinatura premium
4. **VIP** - Usuário VIP (mentoria)
5. **Admin** - Administrador

---

## 💳 PAGAMENTOS

### **Stripe Integration**

O sistema usa Stripe para processar pagamentos.

### **Fluxo:**

```javascript
// 1. Cliente cria checkout
POST /api/v1/payments/create-checkout
{
  "cursoId": "...",
  "tipo": "curso"
}

// Resposta com URL do checkout Stripe
{
  "success": true,
  "url": "https://checkout.stripe.com/..."
}

// 2. Cliente completa pagamento no Stripe

// 3. Stripe envia webhook
POST /api/v1/payments/webhook
// (Webhook assinado pelo Stripe)

// 4. Backend cria enrollment automaticamente
```

### **Webhooks Stripe:**

Configure no Dashboard Stripe:
```
Endpoint: https://seu-dominio.com/api/v1/payments/webhook
Eventos: payment_intent.succeeded, payment_intent.payment_failed
```

---

## 🚀 DEPLOYMENT

### **Opção 1: Heroku**

```bash
# 1. Instalar Heroku CLI
# 2. Login
heroku login

# 3. Criar app
heroku create berilson-backend

# 4. Configurar variáveis
heroku config:set NODE_ENV=production
heroku config:set MONGO_URI=...
# etc...

# 5. Deploy
git push heroku main

# 6. Abrir
heroku open
```

### **Opção 2: AWS / DigitalOcean**

1. Provisionar servidor Ubuntu
2. Instalar Node.js e MongoDB
3. Clonar repositório
4. Configurar nginx como reverse proxy
5. Usar PM2 para gerenciar processo

### **Opção 3: Vercel (Serverless)**

```bash
npm install -g vercel
vercel
```

---

## 📝 NOTAS IMPORTANTES

1. **Segurança**: Nunca commite o arquivo `.env`
2. **MongoDB**: Use MongoDB Atlas em produção
3. **Emails**: Configure SMTP próprio em produção
4. **Backups**: Faça backup regular do banco
5. **Logs**: Configure logging em produção
6. **Rate Limiting**: Ajuste limits conforme necessário
7. **CORS**: Configure domínios permitidos

---

## 🆘 SUPORTE

- 📧 Email: backend@berilsonloneke.com
- 📚 Docs: https://docs.berilsonloneke.com
- 🐛 Issues: [GitHub Issues]

---

**🎉 Backend pronto para usar!**

*Desenvolvido com ❤️ por BerilsOn Loneke*
*Versão: 1.0.0*
