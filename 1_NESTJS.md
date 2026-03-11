# NESTJS NOTES

## Introduction
- Nest (NestJS) is a framework for building efficient, scalable Node.js server-side applications. 
- Combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and [FRP (Functional Reactive Programming)](https://www.freecodecamp.org/news/functional-reactive-programming-frp-imperative-vs-declarative-vs-reactive-style-84878272c77f/).
- Nest makes use of robust HTTP Server frameworks like Express (the default) and optionally can be configured to use Fastify as well!
- Nest provides a level of abstraction above these common Node.js frameworks (Express/Fastify), but also exposes their APIs directly to the developer.

## What Problem is NestJs Solving?
- While plenty of superb libraries, helpers, and tools exist for Node (and server-side JavaScript), none of them effectively `solve the main problem of architecture`.
- Nest provides an out-of-the-box application architecture which allows developers and teams to create highly testable, scalable, loosely coupled, and easily maintainable applications. The architecture is heavily inspired by Angular.
- Express+Nodejs have `un-opinionated` ways of doing things, but they don't enforce any structure or architecture. 
    - Express.js is considered an "unopinionated" framework. This means it provides minimal structure and does not enforce any specific way to organize your code. Developers are free to structure their applications as they see fit, which offers flexibility but can lead to inconsistent or messy codebases, especially in larger projects.
    - This can lead to unmaintainable codebases as applications grow in size and complexity. NestJs addresses this by providing a structured framework that encourages best practices and design patterns, inspired by Angular.
    - As apps grow in size , having a well-defined architecture becomes crucial for maintainability and scalability. NestJs solves this using `Dependency Injection`.
    - NestJs out-of the box supports TypeScript, which enhances developer productivity and code quality through static typing and modern JavaScript features.
    - NestJs is built with TypeScript (but still allows developers to code in pure JavaScript) and takes advantage of its features like decorators, interfaces, and types.
    - Implementing features like validation, authentication, and testing often requires manual setup and boilerplate code. 
      NestJS Solution: It comes with built-in support for decorators, middleware, guards, interceptors, and easy integration with libraries like TypeORM, Mongoose, and GraphQL.
    - NestJS Solution: Its architecture and dependency injection make unit and integration testing straightforward.







