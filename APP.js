let object = {
    name: 'sara',
    age: 20,
    grade: 'A',
    city: 'Alex'
}
object.country = "EGYPT"
console.log(object.name);
console.log(object.age);
console.log(object.age = 21);
console.log(Object.keys(object));

const product = {
    name: "LapTop",
    price: 15000,
    color: "Black",
    brand: "HP"

}
const { name, price } = product
const { name: productname } = product;
console.log(name);
console.log(price);
console.log(productname);

const numbers = [5, 10, 15, 20, 25, 30]
console.log(numbers.map(num => num * 2));
console.log(numbers.filter(num => num > 15));
console.log(numbers.find(num => num > 20));
console.log(numbers.findIndex(num => num > 10));
console.log(numbers.includes(25));
for (let i = 1; i <= 20; i++) {

    console.log(i);
}


let user = {
    name: "AHMED",
    age: 20,
    isAdmine: true,
    adress: { 
        city :"Giza",
        contry :"Egypt"
    }
};
let copyy = structuredClone (user);// { ...user,adress:{...user.adress} }

copyy.name = "KENZY"
copyy.age =25
copyy.adress.city="ALEX"
console.log({user});
console.log({copyy});

let arr= [1, 2, 3, 4];
let copy =structuredClone(arr);
copy.push(33);
console.log(arr);
console.log(copy);

console.log('one');

setTimeout(()=> {
    console.log('two');
},2000);








