import { ComplexFactory, User } from "./"

describe('testing Fact', () => {
  test('constructor', () => {
    let userX = new User( {id: "czeumer"})
    console.log(userX, userX.id)
    let user = ComplexFactory.new<User>("User", {id: "czeumer", firstname: "Carsten", "lastname": "Zeumer"})
    console.log(user, user.fullname)
    let ser = user.save()
    console.log("ser", ser)
  })
})  
