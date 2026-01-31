// ═══════════════════════════════════════════════════════
// SERVER.JS - BerilsOn Loneke Backend
// Servidor principal da aplicação
// ═══════════════════════════════════════════════════════

const express = require('express');
const dotenv = require('dotenv');
const colors = require('colors');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/error');

// Carregar variáveis de ambiente
dotenv.config();

// Conectar ao banco de dados
connectDB();

// Criar app Express
const app = express();

// ═══════════════════════════════════════════════════════
// MIDDLEWARE DE SEGURANÇA
// ═══════════════════════════════════════════════════════

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Cookie parser
app.use(cookieParser());

// Helmet - Security headers
app.use(helmet());

// CORS
const corsOptions = {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Sanitize data (prevenir NoSQL injection)
app.use(mongoSanitize());

// Prevenir XSS attacks
app.use(xss());

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutos
    max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
    message: 'Muitas requisições deste IP, tente novamente mais tarde.'
});
app.use('/api', limiter);

// Prevenir HTTP Parameter Pollution
app.use(hpp());

// Compression
app.use(compression());

// Morgan - Logger (apenas em desenvolvimento)
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// ═══════════════════════════════════════════════════════
// ROTAS
// ═══════════════════════════════════════════════════════

// Rota de teste
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'BerilsOn Loneke API',
        version: process.env.API_VERSION || 'v1',
        environment: process.env.NODE_ENV
    });
});

// Rotas da API
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/users', require('./routes/users'));
app.use('/api/v1/courses', require('./routes/courses'));
app.use('/api/v1/posts', require('./routes/posts'));
app.use('/api/v1/enrollments', require('./routes/enrollments'));
app.use('/api/v1/payments', require('./routes/payments'));
app.use('/api/v1/contact', require('./routes/contact'));

// ═══════════════════════════════════════════════════════
// ERROR HANDLER
// ═══════════════════════════════════════════════════════

app.use(errorHandler);

// ═══════════════════════════════════════════════════════
// SERVIDOR
// ═══════════════════════════════════════════════════════

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(
        `\n${'═'.repeat(60)}`.cyan
    );
    console.log(
        `🚀 Servidor rodando em modo ${process.env.NODE_ENV}`.green.bold
    );
    console.log(
        `📡 Porta: ${PORT}`.yellow
    );
    console.log(
        `🌐 URL: http://localhost:${PORT}`.blue
    );
    console.log(
        `${'═'.repeat(60)}\n`.cyan
    );
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`❌ Error: ${err.message}`.red.bold);
    // Fechar servidor & sair do processo
    server.close(() => process.exit(1));
});

// Handle SIGTERM
process.on('SIGTERM', () => {
    console.log('👋 SIGTERM recebido. Fechando servidor graciosamente...'.yellow);
    server.close(() => {
        console.log('✅ Servidor fechado.'.green);
    });
});

module.exports = app;
