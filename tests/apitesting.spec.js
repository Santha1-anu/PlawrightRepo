import{test,expect}from '@playwright/test'
import { request } from 'node:http'
test('API testing Get Request',async({request})=>//request fixture used in plri8 for api testing
{
const response=await request.get('https://jsonplaceholder.typicode.com/users')
expect (response.ok()).toBeTruthy()
const body=await response.json()
console.log(body)
expect (body.length).toBeGreaterThan(0)//verify the response is empty

}
)
//*********** Post ************/

test('API testing POST Request',async({request})=>
{
    const response2=await request.post('https://jsonplaceholder.typicode.com/users',{
        data:{
            name:'Anitha',
            id:'anu123@gmail.com'
        }
    })
        expect (response2.status()).toBe(201)
        const responseBody=await response2.json()
        console.log(responseBody)

        //body validation
    expect(responseBody.name).toBe('Anitha')
}
)

/*************Patch is partial update************ */
test('API testing PATCH request',async({request})=>
{
    const response3=await request.patch('https://jsonplaceholder.typicode.com/users/11',{
data:{
    name:'cat'
}
    })
  expect(response3.status()).toBe(200)
}
)

test('API Testing with PUT request',async({request})=>
{
    const response4=await request.put('https://jsonplaceholder.typicode.com/users/10',{

    
data:{
   "id": 11,
  "name": "Clementina DuBuque1",
  "username": "Moriah.Stantony",
  "email": "Rey.Padberg@karina.bizu",
  "address": {
    "street": "Kattie Turnpikec1",
    "suite": "Suite 1981s",
    "city": "Lebsackbury9e",
    "zipcode": "31428-22614",
    "geo": {
      "lat": "-38.23861g",
      "lng": "57.2232809"
    }
  },
  "phone": "024-648-3804280",
  "website": "ambrose.net9",
  "company": {
    "name": "Hoeger LLCz",
    "catchPhrase": "Centralized empowering task-forcen0",
    "bs": "target end-to-end modelsc"
  }  
}
}
)
expect(response4.status()).toBe(200)
})
//*************Delete*****************

test.only('API testing with DELETE request',async({request})=>
{
    const response5=await request.delete('https://jsonplaceholder.typicode.com/users/10',
        {

        }
    )
    expect(response5.status()).toBe(200)
}
)