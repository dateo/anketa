import { ComplexFactory, User } from "../../"

describe('testing Fact', () => {
  test('constructor', () => {
    let userX = new User( {userid: "czeumer"})
    console.log(userX, userX.userid)
    let user = ComplexFactory.new<User>("User", {userid: "czeumer", firstname: "Carsten", "lastname": "Zeumer"})
    console.log(user, user.fullname)
    let ser = user.save()
    console.log("ser", ser)
  })
})
