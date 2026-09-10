"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.useragent = void 0;
const bowser_1 = __importDefault(require("bowser"));
const fallback = {
    browser: {
        family: "Other",
        version: "0",
    },
    device: {
        family: "Other",
        version: "0",
    },
    os: {
        family: "Other",
        version: "0",
    },
};
exports.useragent = function (next) {
    const userAgent = this.req.headers["user-agent"];
    if (!userAgent) {
        next(null, {
            useragent: fallback,
        });
        return;
    }
    const parser = bowser_1.default.getParser(userAgent);
    const result = parser.getResult();
    next(null, {
        useragent: {
            browser: {
                family: result.browser.name || fallback.browser.family,
                version: result.browser.version || fallback.browser.version,
            },
            device: {
                family: result.platform.type || fallback.device.family,
                version: result.platform.model || fallback.device.version,
            },
            os: {
                family: result.os.name || fallback.os.family,
                version: result.os.versionName || fallback.os.version,
            },
        },
    });
};
//# sourceMappingURL=useragent.js.map