"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var config_1 = require("./config");
var express = require("express");
var helmet = require("helmet");
var csp = require("helmet-csp");
var cors = require("cors");
var fs = require("fs");
var net = require("net");
var bodyParser = require("body-parser");
var client = null;
var cfg = new config_1.Config();
var buffer = Buffer.alloc(2048);
// Protcol Specification
// Protocol     := EID NumEvents NumMeasures Timestamp Events Measures
// EID          := String
// Timestamp    := Long
// NumEvents    := Integer
// NumMeasures  := Integer
// Events       := Event Events
// Events       := nil
// Measures     := Measure Measures
// Measures     := nil
// Event        := Long Integer
// Measure      := String Integer
// String       := Integer CharSeq
// CharSeq      := Byte CharSeq
// CharSeq      := nil
function SendData(data) {
    if (!isConnected())
        return;
    var eid = data.preview.title;
    var offset = 0;
    offset = buffer.writeInt8(eid.length);
    offset += buffer.write(eid, offset, eid.length, 'utf-8');
    offset = buffer.writeInt32LE(data.events.length, offset);
    offset = buffer.writeInt32LE(data.measures.length, offset);
    offset = buffer.writeBigUInt64LE(BigInt(Date.now()), offset);
    data.events.map(function (e) {
        var val = 0;
        if (e.active)
            val = e.value;
        offset = buffer.writeInt32LE(val, offset);
    });
    data.measures.map(function (m) {
        var name = m.name;
        offset = buffer.writeInt8(name.length, offset);
        offset += buffer.write(name, offset, name.length, 'utf-8');
        offset = buffer.writeInt32LE(m.value, offset);
    });
    var sendBuffer = new Buffer(offset);
    buffer.copy(sendBuffer, 0, 0, offset);
    client.write(sendBuffer);
}
function isConnected() {
    return client != null;
}
function ConnectTCP(port) {
    DisconnectTCP();
    client = new net.Socket();
    client.connect(port, '127.0.0.1', function () { console.log('Connected'); });
    client.on('data', function (data) {
        console.log('Received: ' + data + " but don't know why!");
        //client.destroy(); // kill client after server's response
    });
    client.on('close', function () {
        console.log('Connection closed');
        client = null;
    });
}
function DisconnectTCP() {
    (client == null) || client.destroy();
}
function startFileServer(cfg) {
    if (!fs.existsSync("./client"))
        console.log("Warning: Cannot locate client");
    var app = express();
    app.use(cors());
    //app.use(helmet());
    app.use(bodyParser.json());
    app.use(express.static("./client"));
    app.use(express.static("./data"));
    app.post("/", function (req, res, next) {
        //  console.log(req.body);
        switch (req.body.type) {
            case 'connect':
                ConnectTCP(req.body.port);
                break;
            case 'disconnect':
                DisconnectTCP();
                break;
            case 'send':
                SendData(req.body.data);
                break;
        }
        res.json(true);
    });
    app.listen(cfg.httpPort, function () {
        console.log("active");
    });
}
function main() {
    cfg = config_1.Config.Load("./data/config.json");
    if (process.argv.length > 2) {
        cfg.httpPort = +process.argv[2];
    }
    console.log(cfg.Info());
    startFileServer(cfg);
}
main();
