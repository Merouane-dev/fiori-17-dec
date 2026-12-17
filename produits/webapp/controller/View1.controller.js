sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("estiam.produits.controller.View1", {
        onInit: function () {
        },

        onSearch: function (oEvent) {
            const sQuery = oEvent.getParameter("query");
            const aFilters = [];
            if (sQuery && sQuery.length > 0) {
                aFilters.push(new Filter("ProductName", FilterOperator.Contains, sQuery));
            }
            const oTable = this.byId("tableProduits");
            oTable.getBinding("items").filter(aFilters);
        }
    });
});
