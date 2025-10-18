const capitalizeFirstLetter = (string) => {
  if (!string) return "";
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
};

const lowerCaseFunc = (string) => {
  if (!string) return "";
  return string.toLowerCase();
};

export { capitalizeFirstLetter, lowerCaseFunc };
