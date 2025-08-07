function mergeArrays(arr1, arr2) {
  let merged = [...arr1];
  for (let item of arr2) {
    if (!merged.includes(item)) {
      merged.push(item);
    }
  }
  return merged;
}
