module.exports = function (source) {
  const { greeting } = this.getOptions()
  return source.replace('GREETING', JSON.stringify(greeting))
}
