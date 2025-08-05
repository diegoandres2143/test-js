const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

  // Prueba funcion remove 
test('remove user to userController', () => {    
    let user = new User(1524,"Fabian", "Fabian@generation.org");   
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });
  
// unitarias findByEmail
test("encontrar por email", () => {
  let diana = new User(2020, "Diana", "Diana@gmail.com");
  userController.add(diana);
  const resultado = userController.findByEmail("Diana@gmail.com");
  expect(resultado).toBe(diana);
});
test("encontrar por email", () => {
  let armando = new User(1012, "Armando", "Armando@gmail.com");
  userController.add(armando);
  const resultado = userController.findByEmail("Diana@gmail.com");
  expect(resultado).not.toBe(armando);
});

// pruebas unitarias finById
test("encontrar por ID", () => {
  let valentina= new User(12,"Valentina","Valentina@gmail.com")
  userController.add(valentina)
  const resultado = userController.findById(12)
  expect(resultado).toBe(valentina)
})
test("encontrar por ID", () => {
  let juan= new User(22,"juan", "Juan@gmail.com");
  userController.add(juan);
  const resultado = userController.findById(1012)
  expect(resultado).not.toBe(juan);
})