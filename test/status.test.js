import assert from "node:assert/strict";
import { getServiceStatus } from "../src/status.js";

assert.equal(getServiceStatus(), "ready");
console.log("status test passed");
