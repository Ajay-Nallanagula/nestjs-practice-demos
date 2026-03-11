# Authentication From Scratch

### Auth Flow diagram

<img src="./assets/screens/Authentication_Flow_Diagram.png" alt="Authentication Flow Diagram" style="height:550px;width:550px"/>

## Hashing

- even a small change will result in a completely different hash
- it is a one way function, you cannot reverse it to get the original value.
- it is deterministic, the same input will always produce the same output.

Example of a hashing algorithm: `bcrypt` is a popular password hashing function that incorporates a salt to protect against rainbow table attacks. It is designed to be computationally expensive, making it more resistant to brute-force attacks.

Example of using bcrypt in Node.js:

```javascript
const bcrypt = require("bcrypt");
const saltRounds = 10;
const password = "myPlainPassword";
bcrypt.hash(password, saltRounds, function (err, hash) {
  // Store hash in your password DB.
  console.log(hash);
});
```

`Rainbow Table Attack`: A precomputed table for reversing cryptographic hash functions, primarily used for cracking password hashes. It is a large database of hash values for common passwords and their corresponding plaintext values. Attackers can use this table to quickly look up the hash of a password and find the original password without having to compute the hash for each guess.

### Salting

- A salt is a random value that is added to the password before hashing it. This makes it much harder for attackers to use precomputed tables (like rainbow tables) to crack passwords, as they would need to compute the hash for each possible salt value as well.
- Salting also helps to protect against brute-force attacks, as it increases the number of possible hash values for a given password, making it more time-consuming for attackers to guess the correct password.

During Signup:

1. Generate a random salt value.
2. Combine the salt with the user's password.
3. Hash the combined value (salt + password) --> hash the password.
4. Store the salt and the hashed value in the database. Ex: passwordHash.salt

During Login:

1. Retrieve the salt and the hashed value from the database for the given username.
2. Combine the retrieved salt with the password entered by the user.
3. Hash the combined value (salt + entered password).
4. Compare the newly hashed value with the stored hashed value. If they match, the authentication is successful; otherwise, it fails.

`Cookie-Session (Npm package)`: A middleware for Express that simplifies the management of user sessions using cookies. It allows you to store session data on the client side within a cookie, which is sent back and forth between the client and server with each request. This can be used to maintain user authentication state across multiple requests without needing to store session data on the server.
npm i cookie-session

Need to configure the cookie-session middleware in the main.ts file of the NestJS application to use it for managing user sessions. This typically involves setting up the middleware with a secret key and other options to ensure secure handling of session data.

For example, in the main.ts file, you would import the cookie-session middleware and configure it like this:

```typescript
import * as cookieSession from "cookie-session";
app.use(
  cookieSession({
    keys: ["your-secret-key"], // Replace with your own secret key
    maxAge: 24 * 60 * 60 * 1000, // Session duration (e.g., 24 hours)
  }),
);
```

- `Guards` : In NestJS, guards are a powerful mechanism for implementing authentication and authorization logic.
  They are used to determine whether a request should be allowed to proceed based on certain conditions, such as whether the user is authenticated or has the necessary permissions.
- Guards can be applied to routes or controllers to protect them from unauthorized access.
- They work by implementing the `CanActivate` interface, which requires the implementation of a `canActivate` method that contains the logic for determining whether the request should be allowed or denied.
- Guards can be used to check for `authentication`, `roles`, `permissions`, or any other custom logic that you want to enforce before allowing access to a route or controller. They are an essential part of building secure applications in NestJS.
- guards can be at app-level, controller-level or route-level.
  Example of a simple AuthGuard that checks if a user is authenticated:

```typescript
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    return request.session && request.session.userId; // Check if user is authenticated
  }
}

//Usage in Controller
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
@Controller('some-route')
@UseGuards(AuthGuard) // Apply the AuthGuard to this controller
export class SomeController {
  // Your controller methods here
  @Get()
  @UseGuards(AuthGuard) // Apply the AuthGuard to this specific route
  someProtectedRoute() {
    return "This route is protected and requires authentication.";
}

//Response when not SignedIn and accessing a resource
{
  "message": "Forbidden resource",
  "error": "Forbidden",
  "statusCode": 403
}
```

### How do you automatically tell who is signed in for a request?

- For this we use a combination of `Decorator + Interceptor`
- A decorator cannot be handled by DI framework, where as Interceptor can be handled by DI framework. So incase if we want to have access to other services in our decorator, we can use interceptor to call the service and get the data and then pass it to the decorator. This way we can have access to other services in our decorator indirectly through the interceptor.
