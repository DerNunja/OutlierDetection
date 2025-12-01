"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Event = void 0;
var Event = /** @class */ (function () {
    function Event(data) {
        data = data || {};
        this.name = data.name || "unknown Event";
        this.value = data.value || -1;
    }
    return Event;
}());
exports.Event = Event;
