const cds = require('@sap/cds')
const { to } = require('@sap/cds/lib/srv/cds-connect')

module.exports = class invoiceHandler extends cds.ApplicationService {
  init() {

    const { invoice } = cds.entities('invoiceHandler')


    this.after('READ', invoice, async (invoice) => {

      const today = new Date().toISOString().split(0, 10)
      console.log(today);

      for (const invoices of invoice) {
        invoices.isDelayed = invoices.dueDate < today
      }
    })

    return super.init()
  }
}
