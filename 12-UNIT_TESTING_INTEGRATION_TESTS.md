## Unit tests

- `Providers array`, is list of all the classes that are used in the application, and they are used to create instances of the classes that are used in the application by your DI container.
  Test_DI_Inner_Working.png
  <img src="./assets/screens/Test_DI_Inner_Working.png" alt="Test_DI_Inner_Working" style="height:550px;width:550px"/>

- The AuthService is created as a Provider by DI , but the dependency of AuthService is UserService , so we are creating a mock of UserService and providing it to the AuthService in the test file. This way we can test the AuthService without having to worry about the actual implementation of UserService. (see auth.service.spec.ts file for more details)

```ts
import { Test } from "@nestjs/testing";
import { AuthService } from "./auth.service";
import { UserService } from "./user.service";

it("create an instance of AuthService and its deps", async () => {
  const fakeUserService = {
    find: () => Promise.resolve([]),
    create: (email: string, password: string) =>
      Promise.resolve({ id: 1, email, password }),
  };

  const module = await Test.createTestingModule({
    providers: [
      AuthService,
      { provide: UserService, useValue: fakeUserService },
    ],
  }).compile();

  const service = module.get(AuthService);

  expect(service).toBeDefined();
});
```

## Integration tests
