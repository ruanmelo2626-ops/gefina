import { Router } from 'express';

import { findInvoiceById, findManyInvoices } from '../services/invoice.service.ts';

const router = Router();

router.get('/', (req, res) => {
  const invoices = findManyInvoices();

  res.status(200).json(invoices);
});

router.get('/:id', (req: { params: { id: any; }; }, res) => {
  const id = Number(req.params.id);

  const check = !id || id < 1 || !Number.isInteger(id);

  if (check) {
    return res.status(400).json({
      error: {
        status: 400,
        message: 'Identificador inválido.',
      },
    });
  }

  const invoice = findInvoiceById(id);

  return res.status(200).json(invoice);
});

export default router;