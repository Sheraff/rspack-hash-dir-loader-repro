// Lives outside C#/. Pitches, and builds the module again through
// this.importModule('!!' + this[options.field]), field = 'resourcePath' or 'resource'.
module.exports = function () {}
module.exports.pitch = function () {
  const request = '!!' + this[this.getOptions().field]
  const callback = this.async()
  this.importModule(request, {}, (error, exports) => {
    if (error || !exports) return callback(error ?? new Error(`importModule(${JSON.stringify(request)}) returned nothing`))
    callback(null, `export default ${JSON.stringify(exports.default)}`)
  })
}
