sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/invoiceList",
	"project1/test/integration/pages/invoiceObjectPage"
], function (JourneyRunner, invoiceList, invoiceObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onTheinvoiceList: invoiceList,
			onTheinvoiceObjectPage: invoiceObjectPage
        },
        async: true
    });

    return runner;
});

