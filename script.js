var object = {
  title: 'Ice Cream',
  flavors: [
    {
      name: 'chocolate',
      nutritionFacts: [
        {
          fat: 10,
          sugar: 50,
          protein: 9,
        },
      ],
    },
    {
      name: 'vanilla',
      nutritionFacts: [
        {
          fat: 40,
          sugar: 6,
          protein: 32,
        },
      ],
    },
    {
      name: 'caramel swirl',
      nutritionFacts: [
        {
          fat: 2,
          sugar: 10000,
          protein: 43,
        },
      ],
    },
  ],
};

// Remember to use back ticks with string interpolation
// The index [1] accesses vanilla since it is the 2nd item in the array. Indexes always start at 0
// The index [0] on nutritionFacts accesses the first and only item in the array which is an object, would not work if you didn't access the index
console.log(
  `Vanilla has ${object.flavors[1].nutritionFacts[0].sugar}g of sugar`
);
