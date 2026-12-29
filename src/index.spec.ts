import { describe, expect, it } from "vitest";

import { falseFunc, trueFunc } from "./index.js";

describe("boolbase", () => {
    it("trueFunc should return true", () => {
        expect(trueFunc()).toBe(true);
    });

    it("falseFunc should return false", () => {
        expect(falseFunc()).toBe(false);
    });
});
