sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (
    Controller
) {
    "use strict";

    return Controller.extend(
        "com.sap.rapt004v2.rapt004v2.controller.main",
        {

            onInit: function () {

                const oODataModel =
                    this.getOwnerComponent().getModel();

                // 同一个 OData V2 Model 再取一个 result 别名
                // 这样 XML 里现有的 result>xxx 不需要全部重写
                this.getView().setModel(
                    oODataModel,
                    "result"
                );
            },

            onSmartFilterBarSearch: function () {

                const oSmartFilterBar =
                    this.byId("idSalesOrderSmartFilterBar");

                const oTable =
                    this.byId("idSalesOrderTable");

                const aFilters =
                    oSmartFilterBar.getFilters();

                const oBinding =
                    oTable.getBinding("rows");

                if (oBinding) {
                    oBinding.filter(aFilters);
                }
            }

        }
    );
});