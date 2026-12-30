// const cook = (food: string, done: (meal: string) => void) => {
//   setTimeout(() => done(`Cooked ${food}`), 1000);
// };

// cook("rice", (rice) => {
//   console.log(rice);
//   cook("beans", (beans) => {
//     console.log(beans);
//     cook("chicken", (chicken) => {
//       console.log(chicken);
//       cook("fish", (fish) => {
//         console.log(fish);
//       });
//     });
//   });
// });

const cookedAsync = (food: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (food === "") {
        reject(new Error("Food not found"));
        return;
      }
      resolve(`Cooked ${food}`);
    }, 1000);
  });
};

// cookedAsync("rice")
//   .then((rice) => {
//     console.log(rice);
//     return cookedAsync("beans");
//   })
//   .then((beans) => {
//     console.log(beans);
//     return cookedAsync("chicken");
//   })
//   .then((chicken) => {
//     console.log(chicken);
//     return cookedAsync("fish");
//   })
//   .catch((error) => {
//     console.error(error);
//   });
// cookedAsync("")
//   .then((rice) => {
//     console.log(rice);
//   })
//   .catch((error) => {
//     console.error(error);
//   });

const makeRead = async () => {
  try {
    const rice = await cookedAsync("rice");
    console.log(rice);
  } catch (error) {
    console.log(error);
  }
};
makeRead();
