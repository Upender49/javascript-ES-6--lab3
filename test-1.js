// function mergeArrays(... rest){
//       // console.log(rest);
//        let arr = []
//        for(i in rest){
//              // console.log(rest[i])
//              for( j of rest[i]){
//                arr.push(j)
//              }
              
//        }
//        console.log(arr)
// }
// mergeArrays([1, 2], [3, 4], [5, 6])



//Question-2
 
// function sum(... rest){
//       // console.log(rest);
//       let ans =0;
//        for(let i in rest){
//               ans+=rest[i]
//        }
//        console.log(ans)
// }
// sum(10,20,30,40)


//Question - 3

// export function updateEmployeeDetails(obj,newrole){
       
//        const newobj = {...obj};
//        newobj.role = newrole;
//        return newobj;
       
// }


//Question - 4
// function mergeUserData(obj1,obj2,obj3){
//        return{
//               ...obj1,
//               ...obj2,
//               ...obj3
//        }
// }
// const userDetails = {name: 'CVR', age: 25}
// const userAddress = {address: 'Mangalpally', city: 'Hyderabad'}
// const userPreferences = {theme: 'Engineering Edu', language: 'EN'}
// console.log(mergeUserData(userDetails,userAddress,userPreferences));
//Question - 5
// export function updateProductInfo(obj,discount,instock){
//        const newobj = {...obj};
//        newobj.discount = discount;
//        newobj.instock = instock;
//        obj =  newobj
//        delete obj.price;
//        delete obj.category
//        return obj;
// }

//Question -6
// export function objectdestructiring({name,age,city,country}){
//    console.log('name '+name);
//    console.log('age '+age);
//    console.log('city '+city);
//    console.log('county '+country);

// }\
//7
// export function nestedobj({name ,address,age}){
//        const{street,city,zip} = address;
//        console.log(street);
//        console.log(city)
// }

//8
//  export function nestedarray([ele1 ,ele2,ele3,ele4]){
//        console.log(ele1+" "+ele2);
//        console.log(ele3+" "+ele4)
// }
// //9
//  export function nestedarray([ele1 ,ele2,ele3,ele4]){
//        let lastele = ele4;
//        console.log(lastele)
// }
//10 
// export function matrix([row1,row2,row3]){
//        const[one ,two] = row2;
//        const[three,four] = row3;
//        console.log(one);
//        console.log(three);
// }
//11
//
//13
// export function arrayobj([obj1,obj2]){
//        const{name:name1,age:age1} = obj1;
//         const{name:name2,age:age2} = obj2;
//         console.log(name1+" "+age1);
// }
//15

// export function arrayobj({name,age,intrests}){
//        const[primary,sec] = intrests;
//        return{
//               name,age,primary,sec
//        }
// }
export function sym(){
       const globalSym1 = Symbol.for('Hii');
       const globalSym2 = Symbol.for('Hii');
       console.log(globalSym1 === globalSym2)
       const app = {
       [globalSym1]: 'MyApp'
       };
       console.log(app[globalSym2])
}

export function customiter(arr){
       let index = arr.length  -1;
       return{
              next(){
                     if(index >= 0){
                            return {
                                   value : arr[index--],
                            done :  false
                          }
                     }
                     else{
                                   return{
                     done : true
                     }
                     }
                     
              }
       }
}