'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	checkHipassUnpaid: { path: "/rest/hipass_unpaid", method: "POST" },
};

/** 하이패스 미납 여부 조회 */
function checkHipassUnpaid(input, options) {
	return request(OPS.checkHipassUnpaid, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		checkHipassUnpaid: bind(checkHipassUnpaid),
	};
}

module.exports = checkHipassUnpaid;
module.exports.default = checkHipassUnpaid;
Object.assign(module.exports, { checkHipassUnpaid, createClient, ApickError });
