import { UAParser } from "ua-parser-js";
import { FingerprintResultComponent, FingerprintParameter } from "../types";

interface Useragent extends FingerprintResultComponent {
  useragent: {
    browser: {
      family: string;
      version: string;
    };
    device: {
      family: string;
      version: string;
    };
    os: {
      family: string;
      version: string;
    };
  };
}

export const useragent: FingerprintParameter<Useragent> = function (next) {
  const agent = UAParser(this.req.headers["user-agent"]);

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
