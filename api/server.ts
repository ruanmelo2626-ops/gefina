import path from 'node:path';
import express from 'express';
import invoiceRouter from './routes/invoice.route.ts';

const app = express();

app.get('/api/health', (req, res) => {
  res.status(200).json({
    sucess: {
      status: 200,
      message: 'Servidor em execução.',
    },
  });
});

app.use('/api/invoices', invoiceRouter);

const webDistPath = path.resolve(import.meta.dirname, '../web/dist');

app.use(express.static(webDistPath));

app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(webDistPath, 'index.html'));
});

app.use((req, res) => {
  res.status(404).json({
    error: {
      status: 404,
      message: 'Recurso não encontrado.',
    },
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
