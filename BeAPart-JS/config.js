"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Config = void 0;
var fs = require("fs");
var preview_1 = require("./preview");
var measure_1 = require("./measure");
var event_1 = require("./event");
var Config = /** @class */ (function () {
    function Config(data) {
        var _this = this;
        if (data === void 0) { data = {}; }
        this.measures = [];
        this.events = [];
        this.rate = data.rate || 500;
        this.noise = data.noise || 0;
        this.httpPort = data.httpPort || 8080;
        this.preview = new preview_1.Preview(data.preview);
        if (data.measures != null)
            data.measures.map(function (m) { return _this.measures.push(new measure_1.Measure(m)); });
        if (data.events != null)
            data.events.map(function (e) { return _this.events.push(new event_1.Event(e)); });
    }
    Config.prototype.Info = function () {
        return "Webserver listening on http://localhost:" + this.httpPort;
    };
    Config.Load = function (filename) {
        console.log("loading " + filename);
        var data = {};
        try {
            var raw = fs.readFileSync(filename);
            data = JSON.parse(raw);
        }
        catch (_a) {
        }
        return new Config(data);
    };
    return Config;
}());
exports.Config = Config;
