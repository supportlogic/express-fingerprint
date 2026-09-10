import Bowser from "bowser";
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

export const useragent: FingerprintParameter<Useragent> = function (next) {
  const userAgent = this.req.headers["user-agent"];
  if (!userAgent) {
    next(null, {
      useragent: fallback,
    });
    return;
  }

  const parser = Bowser.getParser(userAgent);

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
