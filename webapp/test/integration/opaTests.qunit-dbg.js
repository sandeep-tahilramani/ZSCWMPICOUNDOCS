/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"COM/ZSCWM_PI_RECO_POST/test/integration/AllJourneys"
	], function () {
		QUnit.start();
	});
});