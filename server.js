// server.js - Proxy simple para Odoo
import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de Odoo
const ODOO_URL = 'https://odoo-crm-jpawaj-odoo.essftr.easypanel.host/jsonrpc';

// Middleware
app.use(cors({
    origin: [
        'https://hosting-web-autonoma-odoo-n.essftr.easypanel.host',
        'http://localhost:5173', // Para desarrollo local
    ],
    credentials: true
}));
app.use(express.json());

// Endpoint de proxy
app.post('/odoo-api', async (req, res) => {
    try {
        console.log('📨 Proxy recibiendo petición:', req.body);
        
        const response = await axios.post(ODOO_URL, req.body, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        
        console.log('✅ Respuesta de Odoo recibida');
        res.json(response.data);
        
    } catch (error) {
        console.error('❌ Error en proxy:', error.message);
        res.status(500).json({ 
            error: 'Error al conectar con Odoo',
            details: error.message 
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', odooUrl: ODOO_URL });
});

app.listen(PORT, () => {
    console.log(`🚀 Proxy corriendo en puerto ${PORT}`);
    console.log(`🔗 Conectando a Odoo: ${ODOO_URL}`);
});