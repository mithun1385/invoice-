namespace whirlpool;

using { cuid,managed } from '@sap/cds/common';

entity invoices : cuid ,managed{
    
    invoiceNumber: String(30);
    customerName:String(100);
    amount:Decimal(9,2);
    currency:String default 'INR';
    issueDate:Date;
    dueDate:Date;
    warningText:String default'DELAY !';

}
