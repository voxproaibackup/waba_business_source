const isJsonString = (input) => {
  if (typeof input === "string") {
    try {
      JSON.parse(input);
      return true;
    } catch (error) {
      return false;
    }
  }
  return false;
};

export { isJsonString };
