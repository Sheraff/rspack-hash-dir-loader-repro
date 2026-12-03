// Builds the module again from `this.resource`, as CssExtractRspackPlugin does for CSS.
module.exports = function () {}

module.exports.pitch = function () {
  const callback = this.async()
  this.importModule('!!' + this.resource, {}, (error, exports) => {
    if (error) {
      return callback(error)
    }
    callback(null, `export default ${JSON.stringify(exports?.default)}`)
  })
}
