using { whirlpool } from '../db/invoice_shema';

service invoiceHandler  {

    entity invoice as projection on whirlpool.invoices{
        *,
        virtual isDelayed:Boolean
    }

}
