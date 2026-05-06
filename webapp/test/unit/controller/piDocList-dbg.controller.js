/*global QUnit*/

sap.ui.define([
	"COM/ZSCWM_PI_RECO_POST/controller/piDocList.controller"
], function (Controller) {
	"use strict";

	QUnit.module("piDocList Controller");

	QUnit.test("I should test the piDocList controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});