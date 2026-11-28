import express from 'express';

import invoiceRouter from './invoice.route.ts';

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

app.use(express.static('../web/dist'));

app.use((req, res) => {
  res.status(404).json({
    error: {
      status: 404,
      message: 'Recurso não encontrado.',
    },
  });
});

app.listen(process.env.PORT);
