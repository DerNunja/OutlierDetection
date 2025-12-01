"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Measure = void 0;
var Measure = /** @class */ (function () {
    function Measure(data) {
        data = data || {};
        this.name = data.name || "unknown Measure";
        this.min = data.min || 0;
        this.max = data.max || 100;
        this.unit = data.unit || "";
    }
    return Measure;
}());
exports.Measure = Measure;
