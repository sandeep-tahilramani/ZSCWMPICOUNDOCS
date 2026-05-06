sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"COM/ZSCWM_PI_RECO_POST/model/models",
	"sap/m/MessageToast",
	"sap/m/MessageBox"
], function (Controller, JSONModel, models, ColumnListItem, Label, Token, MessageToast, MessageBox) {
	"use strict";

	return Controller.extend("COM.ZSCWM_PI_RECO_POST.controller.piDocList", {
		onInit: function () {

			var oModel = this.getOwnerComponent().getModel();
			//         read user defaults
			oModel.read("/piParamsSet", {
				success: function (oData) {},
				error: function (Error) {
					var disMsg = jQuery.parseJSON(Error.responseText).error.message.value;
					sap.m.MessageBox.error(disMsg);
				}

			});
		},

		/**
		 * Navigates back in the browser history, if the entry was created by this app.
		 * If not, it navigates to the Fiori Launchpad home page.
		 * Untested - needs to be tested in FLP
		 */
		onNavBack: function () {
			var oHistory = sap.ui.core.routing.History.getInstance(),
				sPreviousHash = oHistory.getPreviousHash(),
				oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");

			if (!!sPreviousHash && sPreviousHash !== "Header") {
				// The history contains a previous entry
				history.go(-1);
			} else {
				// Navigate back to FLP home
				oCrossAppNavigator.toExternal({
					target: {
						shellHash: "#"
					}
				});
			}
		},
		/* 
		 Recount documents  batch mode
		*/
		onRecountPress: function (oEvent) {
			var selItems = this.getView().byId("piDocList.pidocs").getSelectedContexts();
			var oModel = this.getView().getModel();
			oModel.setUseBatch(true);
			//Define group ID
			oModel.setDeferredGroups(["piRecountGroup"]);
			for (var i = 0; i < selItems.length; i++) {
				var vDocNum = oModel.getProperty(selItems[i].sPath).DocNumber;
				var vItemno = oModel.getProperty(selItems[i].sPath).Item_no;
				var vYear = oModel.getProperty(selItems[i].sPath).Doc_Year;
				oModel.callFunction("/RecounPiDoc", {
					method: "POST",
					groupId: "piRecountGroup",
					changeSetId: i,
					urlParameters: {
						"DocNumber": vDocNum,
						"Item_No": vItemno,
						"Doc_Year": vYear
					}
				});

			}
			//if(vDocNum || vItemno || vYear) {
			oModel.submitChanges({
				groupId: "piRecountGroup",
				success: function (oData, response) {
					var res = response.body;
					if (res.indexOf("400") != -1) {
						var errorText = res.substring(res.indexOf("value") + 8, res.indexOf("}") - 1);
						sap.m.MessageBox.error(errorText);
					} else {
						oModel.refresh(true);
						this.getView().byId("piDocList.pidocs").rebindTable();
					}
				}.bind(this),
				error: function (oError) {
					sap.m.MessageBox.error("Error Saving Entries!");
				}
			});
			//}	

		},
		/* 
		 Post the PI Document in batch mode
		*/
		onPostPress: function (oEvent) {
			var selItems = this.getView().byId("piDocList.pidocs").getSelectedContexts();
			var oModel = this.getView().getModel();
			oModel.setUseBatch(true);
			//Define group ID
			oModel.setDeferredGroups(["piPostGroup"]);

			for (var i = 0; i < selItems.length; i++) {
				var vDocNum = oModel.getProperty(selItems[i].sPath).DocNumber;
				var vItemno = oModel.getProperty(selItems[i].sPath).Item_no;
				var vYear = oModel.getProperty(selItems[i].sPath).Doc_Year;

				oModel.callFunction("/PostPiDoc", {
					method: "POST",
					groupId: "piPostGroup",
					changeSetId: i,
					urlParameters: {
						"DocNumber": vDocNum,
						"Item_No": vItemno,
						"Doc_Year": vYear
					}

				});

			}

			oModel.submitChanges({
				groupId: "piPostGroup",
				success: function (oData, response) {
					var res = response.body;
					if (res.indexOf("400") != -1) {
						var errorText = res.substring(res.indexOf("value") + 8, res.indexOf("}") - 1);
						sap.m.MessageBox.error(errorText);
					} else {
						oModel.refresh(true);
						this.getView().byId("piDocList.pidocs").rebindTable();
					}

				}.bind(this),
				error: function (oError) {
					sap.m.MessageBox.error("Error Saving Entries!");
				}
			});

		}
	});
});