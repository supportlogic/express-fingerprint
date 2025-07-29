"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useragent = void 0;
const ua_parser_js_1 = require("ua-parser-js");
exports.useragent = function (next) {
    const agent = ua_parser_js_1.UAParser(this.req.headers["user-agent"]);
    const osVersion = agent.os.version || "0.0.0";
    next(null, {
        useragent: {
            browser: {
                family: agent.browser.name || "Other",
                version: agent.browser.major || "0",
            },
            device: {
                family: agent.device.vendor || "Other",
                version: agent.device.model || "0",
            },
            os: {
                family: agent.os.name || "Other",
                version: osVersion.split(".")[0],
            },
        },
    });
};
//# sourceMappingURL=useragent.js.map