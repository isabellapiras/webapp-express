function isStringValid(value) {
  return typeof value === "string" && value.trim() !== "";
}
export default isStringValid;
