sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], function (
    Controller,
    Filter,
    FilterOperator,
    JSONModel,
    MessageBox
) {
    "use strict";

    return Controller.extend(
        "com.sap.rapt004v2.rapt004v2.controller.main",
        {

            onInit: function () {
                const oResultModel = new JSONModel({
                    results: []
                });

                this.getView().setModel(oResultModel, "result");
            },

            onSmartFilterBarSearch: function () {

                const oODataModel =
                    this.getOwnerComponent().getModel();

                const oResultModel =
                    this.getView().getModel("result");

                const oSmartFilterBar =
                    this.byId("idSalesOrderSmartFilterBar");

                const aFilters =
                    oSmartFilterBar.getFilters();

                this.getView().setBusy(true);

                oODataModel.read("/SalesOrderDelivery", {

                    filters: aFilters,

                    success: function (oData) {

                        oResultModel.setProperty(
                            "/results",
                            oData.results
                        );

                        this.getView().setBusy(false);

                    }.bind(this),

                    error: function (oError) {

                        this.getView().setBusy(false);

                        MessageBox.error(
                            "查询失败，请确认后台 OData Service。"
                        );

                        console.error(oError);

                    }.bind(this)

                });
            },
        }
    );
});