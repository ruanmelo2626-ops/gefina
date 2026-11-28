type InvoiceStatus = 'paid' | 'pending';

interface Customer {
  name: string;
  email: string;
}

interface Invoice {
  id: number;
  amount: number;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  customer: {
    id: number;
    name: string;
    email: string;
  };
}

const invoices: Invoice[] = [
  {
    id: 1,
    amount: 989289,
    status: 'pending',
    issueDate: '2026-09-01',
    dueDate: '2026-10-31',
    customer: {
      id: 1,
      name: 'Construtora Meridiano',
      email: 'contato@comercial.meridiano.com.br'
    },
  },
  {
    id: 2,
    amount: 343453,
    status: 'paid',
    issueDate: '2026-10-01',
    dueDate: '2026-10-31',
    customer: {
      id: 2,
      name: 'Gráfica nova vida',
      email: 'contato@graficavida.com.br'
    },
  },
  {
    id: 3,
    amount: 858925,
    status: 'pending',
    issueDate: '2026-10-12',
    dueDate: '2026-11-17',
    customer: {
      id: 3,
      name: 'Tendi tudo',
      email: 'contato@tenditudo.com.br'
    },
  },
];

export function findManyInvoices(): Invoice[] {
  return invoices;
}

export function findInvoiceById(id: number): Invoice | undefined {
  return invoices.find((invoice) => invoice.id === id);
}
