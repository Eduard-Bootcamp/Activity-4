sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], 

    /**
     * 
     * @param {typeof sap.ui.core.mvc.Controller} Controller 
     */


    (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("com.training.exer1obrence.controller.MainView", {
        onInit() {
        },

        onAddItem: function (){
                var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
                var sMsg = oTextBundle.getText("addButtonMsg");
                this.fnDisplayMsg(sMsg);
            },


        onChangeMOP: function (oEvent) {
                var sSelectedKey = oEvent.getParameter("selectedItem").getProperty("key");
                var oMobileLabel = this.getView().byId("idLblPhone");
                var oMobileInput = this.getView().byId("idInputPhone");
                var oCCLabel     = this.getView().byId("idLblCC");
                var oCCinput     = this.getView().byId("idInputCC");

                if (sSelectedKey === "GCASH"){
                    // show the mobile field
                    oMobileLabel.setVisible(true);
                    oMobileInput.setVisible(true);
                    oCCLabel.setVisible(false);
                    oCCinput.setVisible(false);
                    MessageToast.show("GCASH")

                } else if (sSelectedKey === "CC"){
                    // show the CC field
                    oCCLabel.setVisible(true);
                    oCCinput.setVisible(true);
                    oMobileLabel.setVisible(false);
                    oMobileInput.setVisible(false);
                    MessageToast.show("Credit Card")

                } else {
                    oMobileLabel.setVisible(false);
                    oMobileInput.setVisible(false);
                    oCCLabel.setVisible(false);
                    oCCinput.setVisible(false);
                    MessageToast.show("Cash on Delivery")
                }
            },
        
        onPressCheckout: function (){
                var oInputFNameValue = this.getView().byId("idInptFName").getValue()
                var oInputLNameValue = this.getView().byId("idInptLName").getValue()

                // Check if first name is blank
                if (oInputFNameValue === "" || oInputLNameValue === "" ){
                    sap.m.MessageToast.show("Required Field is blank"); 
                }
            },
    });
});