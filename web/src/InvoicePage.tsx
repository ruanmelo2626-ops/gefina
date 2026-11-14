import { Invoice } from './invoicetype'
import InvoiceTable from "./InvoiceTable";

export default function InvoicePage() {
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
                id: 1,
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

    return (
        <>
            <h1>Faturas</h1>

            <main>
                <InvoiceTable datas={invoices} />
            </main>
        </>
    );
}