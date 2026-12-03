// Lives under C#/. Appends the options it received.
module.exports = function (source) {
  return `${source}\nexport const options = ${JSON.stringify(this.getOptions())}\n`
}
