const EventEmitter = require("events");

// One shared emitter: controllers emit events, the socket layer listens.
class FocusEmitter extends EventEmitter {}

module.exports = new FocusEmitter();
