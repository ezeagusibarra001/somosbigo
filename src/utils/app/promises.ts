export const fakePromise = async () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isSuccess = Math.random() > 0.5;
      if (isSuccess) {
        resolve("Promise resolved successfully!");
      } else {
        reject("Promise rejected.");
      }
    }, 2000);
  });
};
