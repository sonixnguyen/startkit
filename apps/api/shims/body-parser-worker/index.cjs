'use strict'

function noop() {
  return function (_req, _res, next) {
    next()
  }
}

function bodyParser() {}

bodyParser.json = noop
bodyParser.raw = noop
bodyParser.text = noop
bodyParser.urlencoded = noop

module.exports = bodyParser
