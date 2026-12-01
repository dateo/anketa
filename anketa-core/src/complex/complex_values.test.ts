import { ComplexFactory } from '../base/complex/complex_factory';
import { Fact } from '../base/fact';
import { User } from './user';

describe('testing Fact', () => {
  test('constructor', () => {
    ComplexFactory.registerClass({
      name: 'User',
      Constructor: User as new (init?: any) => User,
      form: User.getForm,
    });
    const userX = new User({ userid: 'czeumer' });
    console.log(userX, userX.userid);
    const user = ComplexFactory.new<User>('User', {
      userid: 'czeumer',
      firstname: 'Carsten',
      lastname: 'Zeumer',
    });
    console.log(user, user.fullname);
    const ser = user.save();
    console.log('ser', ser);
  });

  test('complex serialization', () => {
    const fact = new Fact(new User({ userid: 'czeumer' }));
    const obj = fact.save();
    const read = new Fact();
    read.read(obj);
    expect(read).toEqual(fact);
  });
});
