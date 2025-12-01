"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Preview = void 0;
var Preview = /** @class */ (function () {
    function Preview(data) {
        data = data || {};
        this.image = data.image;
        this.title = data.title || "technical System";
    }
    return Preview;
}());
exports.Preview = Preview;
