//creating an array
let fruits = ["apple", "banana", "watermelon", "guava" ];

//to preview
console.log(fruits);

//to print out an item in a position
console.log(fruits[2]);

//to change an item position
//change guava to agbalumo
fruits[3] = "agbalumo";

console.log(fruits);

//to count the total number of items in an array, we use length
console.log(fruits.length);

//to  add a new item to the end of the list, we use push
// fruits.push("");
//add tangarine to the fruits lists on top
fruits.push("tangerine");
console.log(fruits);

  //to delete the last item in an an array, we use pop
  //fruits.pop();
  //console.log(fruits);

  //to add an item at the beginning of an array, we use unshift
  //unshift("strawberry");
  //fruits.unshift("strawberry");
  //console.log(fruits);

   //to remove an item at the beginning of an array, we use shift
  //shift();
  //fruits.shift();
  //console.log(fruits);

  //to check if an item exist in an array, we use includes
  //console.log(fruits.includes("cherry"));


  //to find the position of an iten in an array, we use indexof
console.log(fruits.indexOf("banana"));
console.log(fruits);

//to print out selected positon,we use slice
console.log(fruits.slice(0,3));
console.log(fruits);

//to delete a specific item, we use splice
//E.g starting from index 1, cut out 2 items
fruits.splice(1, 2);
console.log(fruits);

// print out index 1 and 2
// console.log(fruits.splice(1, 2));

//to choose how the elements in am array be seperated, here we use hyphen, it can be comma or space
console.log(fruits.join("-"));
console.log(fruits);