sap.ui.define([
	"sap/ui/model/json/JSONModel",
	"sap/ui/Device"
], function (JSONModel, Device) {
	"use strict";

	return {

		createDeviceModel: function () {
			var oModel = new JSONModel(Device);
			oModel.setDefaultBindingMode("OneWay");
			return oModel;
		},


		fnScrnModel: function () {
			var scrnValidation =  {
				"enableSearch": false
			};
			var oModel = new JSONModel();
			oModel.setData( scrnValidation );
			return  oModel;
		}
	};
});