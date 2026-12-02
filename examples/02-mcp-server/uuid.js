async function uuid() {
  return {
    output: crypto.randomUUID(),
  };
}

export default uuid;
