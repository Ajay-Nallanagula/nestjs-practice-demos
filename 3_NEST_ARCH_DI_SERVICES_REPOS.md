## NEST Services and Repositories

- ### What are Providers in NestJS?
  - Providers are a core concept in Nest.
  - Any LOC used by controllers from external files are considered providers.
  - Many of the basic Nest classes, such as services, repositories, factories, and helpers, can be treated as providers.
  - The key idea behind a provider is that it can be `injected` as a `dependency`, allowing objects to form various `relationships` with each other.
  - The responsibility of `wiring up` these objects is largely handled by the Nest runtime system.
  - Controllers should handle HTTP requests and delegate more complex tasks to providers.
  - Providers are plain JavaScript classes declared as providers in a NestJS module
  - While using providers , its recommended to follow the `SOLID principles`.

  ```typescript
  import { Module } from "@nestjs/common";
  @Module({
    providers: [MyService, AnotherService],
  })
  export class MyModule {}
  ```

- ### Service Vs Repository
  - A `Service` is a `class` that encapsulates business logic and operations related to a specific domain or functionality within an application. Services are responsible for processing data, performing calculations, and coordinating interactions between different components of the application. `Services can use one or more repositories`
  - A `Repository`, on the other hand repository is also a `class`, `repositories are used to but storage-logic` . Repository is a design pattern that provides an abstraction layer for data access and persistence. Repositories are responsible for managing the retrieval, storage, and manipulation of data from various data sources, such as databases or external APIs. ` Usually repositories end up being a TypeORM entity or Mongoose Schema or similar`
  - In summary, services focus on business logic and operations, while repositories focus on data access and persistence.

  ```typescript
  // Example of a Service
  import { Injectable } from '@nestjs/common';

  @Injectable()
  export class UserService {
    constructor(private readonly userRepository: UserRepository) {}

    async getUserById(id: string) {
      return this.userRepository.findById(id);
    }
  ```

### Exception Filters

Docs: https://docs.nestjs.com/exception-filters

NestJs have few built-in exception filters like `HttpExceptionFilter` which handles all HTTP exceptions thrown in the application. You can also create custom exception filters by implementing the `ExceptionFilter` interface. Exception filters can be applied at different levels, such as globally, at the controller level, or at the method level, allowing for flexible error handling strategies.

## Dependency Injection in NestJS

- ### Why is Dependency Injection important?

  `Inversion of Control (IoC) Principle` is a design principle in which the control of object creation and management is transferred from the application code to a framework or container. This allows for better separation of concerns, as objects do not need to be responsible for creating and managing their dependencies.
  - `Classes should not create their dependencies directly.` Instead, they should declare what dependencies they need, and the IoC container will provide them.`

  #### Diagrammatic Representation

  **Traditional Approach vs IoC Approach:**

  ```
  ┌─────────────────────────────────────────────────────────────────┐
  │                    WITHOUT IoC (Traditional)                     │
  ├─────────────────────────────────────────────────────────────────┤
  │                                                                   │
  │  ┌──────────────────────┐                                        │
  │  │  Application Code    │                                        │
  │  │  (Tight Coupling)    │                                        │
  │  └──────────┬───────────┘                                        │
  │             │ Creates & Manages                                  │
  │             ▼                                                     │
  │  ┌──────────────────────────────────────────┐                   │
  │  │  new UserService()                       │                   │
  │  │    ├─ new UserRepository()               │                   │
  │  │    │    └─ new Database()                │                   │
  │  │    └─ new Logger()                       │                   │
  │  │         └─ new FileWriter()              │                   │
  │  └──────────────────────────────────────────┘                   │
  │                                                                   │
  │  Problem: Tightly coupled, hard to test, manual wiring          │
  └─────────────────────────────────────────────────────────────────┘

  ┌─────────────────────────────────────────────────────────────────┐
  │              WITH IoC (NestJS/Framework Approach)                │
  ├─────────────────────────────────────────────────────────────────┤
  │                                                                   │
  │  ┌──────────────────────┐                                        │
  │  │  Application Code    │                                        │
  │  │  (Loose Coupling)    │                                        │
  │  └──────────┬───────────┘                                        │
  │             │ Requests Dependencies                              │
  │             ▼                                                     │
  │  ┌──────────────────────────────────────────┐                   │
  │  │    IoC Container / Framework             │                   │
  │  │  (NestJS Dependency Injection)           │                   │
  │  │                                          │                   │
  │  │  ┌────────────────────────────────────┐  │                   │
  │  │  │ Manages Object Creation:           │  │                   │
  │  │  │ • UserService                      │  │                   │
  │  │  │   └─ UserRepository                │  │                   │
  │  │  │       └─ Database                  │  │                   │
  │  │  │ • Logger                           │  │                   │
  │  │  │   └─ FileWriter                    │  │                   │
  │  │  └────────────────────────────────────┘  │                   │
  │  └──────────────────────────────────────────┘                   │
  │                                                                   │
  │  Benefit: Loose coupling, testable, automatic wiring             │
  └─────────────────────────────────────────────────────────────────┘
  ```

  **Dependency Flow in IoC:**

  ```
  ┌─────────────────────────────────────────────────────────────────┐
  │                   NestJS IoC Container                           │
  │                                                                   │
  │  ┌──────────────────────────────────────────────────────────┐   │
  │  │              Module Declaration                         │   │
  │  │  @Module({                                              │   │
  │  │    providers: [UserService, UserRepository, Logger]    │   │
  │  │  })                                                     │   │
  │  └──────────────────────────────────────────────────────────┘   │
  │                           │                                      │
  │                           ▼                                      │
  │  ┌──────────────────────────────────────────────────────────┐   │
  │  │           Dependency Registration                        │   │
  │  │   Container stores provider metadata & dependencies     │   │
  │  └──────────────────────────────────────────────────────────┘   │
  │                           │                                      │
  │                           ▼                                      │
  │  ┌──────────────────────────────────────────────────────────┐   │
  │  │         Dependency Resolution & Injection               │   │
  │  │   At runtime, container:                               │   │
  │  │   1. Detects UserService needs UserRepository          │   │
  │  │   2. Creates UserRepository instance                   │   │
  │  │   3. Injects it into UserService constructor           │   │
  │  │   4. Injects Logger into UserService                   │   │
  │  └──────────────────────────────────────────────────────────┘   │
  │                           │                                      │
  │                           ▼                                      │
  │  ┌──────────────────────────────────────────────────────────┐   │
  │  │    Application Gets Fully Constructed Objects           │   │
  │  │    All dependencies automatically wired                │   │
  │  └──────────────────────────────────────────────────────────┘   │
  └─────────────────────────────────────────────────────────────────┘
  ```

  **Code Example Comparison:**

  ```
  WITHOUT IoC:                          WITH IoC (NestJS):
  ─────────────────────────────────────────────────────────────

  // Manual management                 // Container manages
  const db = new Database();           @Injectable()
  const repo = new UserRepository(db); export class UserService {
  const logger = new Logger();            constructor(
  const userService =                     private repo: UserRepository,
    new UserService(repo, logger);        private logger: Logger
                                          ) {}
                                       }

  // Tight coupling                    // Loose coupling
  // Hard to test                      // Easy to mock & test
  // Manual dependency wiring          // Automatic wiring
  ```

  **IoC Benefits - Separation of Concerns:**

  ```
  ┌─────────────────────────────────────────────────────────────┐
  │         IoC Separates Concerns                              │
  ├─────────────────────────────────────────────────────────────┤
  │                                                              │
  │  APPLICATION CODE              IoC CONTAINER               │
  │  ┌──────────────────┐          ┌──────────────────┐        │
  │  │ Business Logic   │◄────────►│ Object Creation  │        │
  │  │ Controllers      │          │ Dependency       │        │
  │  │ Services         │          │ Resolution       │        │
  │  │ (What to do)     │          │ (How to do it)   │        │
  │  └──────────────────┘          └──────────────────┘        │
  │                                                              │
  │  ✓ Decoupled       ✓ Testable     ✓ Flexible               │
  │  ✓ Maintainable    ✓ Reusable     ✓ Scalable               │
  └─────────────────────────────────────────────────────────────┘
  ```

  The key insight is that **control of object creation is "inverted"** from application code to the framework, allowing your code to focus on business logic rather than wiring dependencies together.

### Issues in IoC

- Consider the scenario

```
const messageRepo = new MessageRepository();
 const messageService = new MessageService(messageRepo);
 const messageController = new MessageController(messageService);
```

So for every class we need to manually create and wire up the dependencies. This leads to clumssy code.

- If there are multiple dependencies, the constructor can become unwieldy.
- Testing becomes difficult as you have to manually create mock dependencies.

- **So to handle the complexity of managing dependencies, we use Dependency Injection (DI)(`@Injector`).**

## What is Dependency Injection?

Dependency Injection (DI) is a technique/pattern that deals with how components get hold of their dependencies. The `IoC container` is responsible for creating objects and managing their dependencies automatically at runtime.

### Key Concepts of Dependency Injection:

1. **Dependency**: An object that another object requires to function.
2. **Injection**: The process of providing (injecting) the required dependency from outside.
3. **Container**: A framework mechanism that manages the creation and injection of dependencies.

### Dependency Injection Pattern - How It Works:

```
┌───────────────────────────────────────────────────────────────────┐
│                 Dependency Injection Pattern                       │
├───────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Step 1: Declare Dependencies                                      │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │  @Injectable()                                             │   │
│  │  export class UserService {                               │   │
│  │    constructor(private repo: UserRepository) {}           │   │
│  │  }                                                         │   │
│  └────────────────────────────────────────────────────────────┘   │
│                         │                                          │
│  Step 2: Register in Module                                        │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │  @Module({                                                │   │
│  │    providers: [UserService, UserRepository]              │   │
│  │  })                                                       │   │
│  │  export class AppModule {}                               │   │
│  └────────────────────────────────────────────────────────────┘   │
│                         │                                          │
│  Step 3: Container Resolves & Injects                              │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │  NestJS IoC Container                                     │   │
│  │  • Creates UserRepository instance                        │   │
│  │  • Injects it into UserService constructor               │   │
│  │  • Provides UserService to controllers/services           │   │
│  └────────────────────────────────────────────────────────────┘   │
│                         │                                          │
│  Step 4: Use Injected Dependencies                                 │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │  @Controller('users')                                     │   │
│  │  export class UserController {                            │   │
│  │    constructor(private service: UserService) {}           │   │
│  │    // service.repo is automatically available!            │   │
│  │  }                                                        │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                     │
└───────────────────────────────────────────────────────────────────┘
```

### Dependency Injection Types:

**1. Constructor Injection (Most Common in NestJS):**

```typescript
@Injectable()
export class UserService {
  constructor(
    private userRepository: UserRepository,
    private logger: LoggerService,
  ) {}

  async getUser(id: string) {
    this.logger.log(`Fetching user: ${id}`);
    return this.userRepository.findById(id);
  }
}
```

**2. Property Injection:**

```typescript
@Injectable()
export class UserService {
  @Inject(UserRepository)
  private userRepository: UserRepository;

  async getUser(id: string) {
    return this.userRepository.findById(id);
  }
}
```

**3. Method Injection:**

```typescript
@Injectable()
export class UserService {
  async getUser(id: string, @Inject(UserRepository) repo: UserRepository) {
    return repo.findById(id);
  }
}
```

### Dependency Injection Flow Diagram:

- When the application starts, NestJS reads the module metadata to identify providers and their dependencies.
- The IoC container analyzes each provider's constructor parameters to build a dependency graph.
- It then resolves dependencies in a bottom-up manner, creating instances of the most basic dependencies first.
- Finally, it injects these instances into the dependent classes, ensuring all dependencies are satisfied before the application is ready to use.
- DI container will resolve the dependencies and give the instance to the class(`controller`) which needs

- At any given point , `DI Container` maintains two lists
- 1.  `Provider/Service Registry` - List of all providers(repos,services) classes and their metadata
- 2.  `Instance Cache` - List of already created instances to ensure `singleton behavior`

- **We need to explicitly mention if we want a different scope like `Transient` or `Request` scope otherwise by default all providers are `Singleton` scoped.**

`Transient Scope`: A new instance is created each time the provider is requested.
`Request Scope`: A new instance is created for each incoming request.
`Singleton Scope`: A single instance is shared across the entire application (default behavior).

- In nestjs we can give Transient scope like below

```typescript
@Inject
@Injectable({ scope: Scope.TRANSIENT })
export class MyTransientService {}
```

- In nestjs we can give Request scope like below
  ```typescript
  @Inject
  @Injectable({ scope: Scope.REQUEST })
  export class MyRequestService {}
  ```

### Dependency Injection Lifecycle:

```
┌──────────────────────────────────────────────────────────────────┐
│              Dependency Injection Lifecycle                       │
├──────────────────────────────────────────────────────────────────┤
│                                                                    │
│  Application Startup                                              │
│  │                                                                │
│  ├─► 1. NestJS Reads @Module decorators                         │
│  │       ├─ providers: [UserService, UserRepository]            │
│  │       └─ controllers: [UserController]                       │
│  │                                                               │
│  ├─► 2. IoC Container Instantiation                             │
│  │       ├─ Analyzes each provider                              │
│  │       ├─ Reads constructor parameters                        │
│  │       └─ Builds dependency graph                             │
│  │           UserController                                      │
│  │           └─► UserService                                    │
│  │               └─► UserRepository                             │
│  │                                                               │
│  ├─► 3. Dependency Resolution (Bottom-Up)                       │
│  │       ├─ Create UserRepository instance                      │
│  │       ├─ Create UserService(userRepository)                  │
│  │       └─ Create UserController(userService)                  │
│  │                                                               │
│  ├─► 4. Dependency Injection                                    │
│  │       ├─ UserRepository injected into UserService            │
│  │       └─ UserService injected into UserController            │
│  │                                                               │
│  └─► 5. Application Ready                                       │
│       All dependencies are wired and ready to use                │
│                                                                    │
└──────────────────────────────────────────────────────────────────┘
```

### DI Container Architecture:

```
┌───────────────────────────────────────────────────────┐
│           NestJS IoC Container                         │
├───────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────────────────────────────────────────┐ │
│  │ 1. Provider Registry                             │ │
│  │    ┌─────────────────────────────────────────┐  │ │
│  │    │ UserService    → @Injectable()          │  │ │
│  │    │ UserRepository → @Injectable()          │  │ │
│  │    │ LoggerService  → @Injectable()          │  │ │
│  │    └─────────────────────────────────────────┘  │ │
│  └──────────────────────────────────────────────────┘ │
│                       │                                │
│  ┌──────────────────────────────────────────────────┐ │
│  │ 2. Dependency Graph Builder                      │ │
│  │    Analyzes constructor parameters              │ │
│  │    Builds DAG (Directed Acyclic Graph)          │ │
│  └──────────────────────────────────────────────────┘ │
│                       │                                │
│  ┌──────────────────────────────────────────────────┐ │
│  │ 3. Instance Cache                                │ │
│  │    ┌─────────────────────────────────────────┐  │ │
│  │    │ userRepository: UserRepository {..}    │  │ │
│  │    │ userService: UserService {..}         │  │ │
│  │    │ loggerService: LoggerService {..}     │  │ │
│  │    └─────────────────────────────────────────┘  │ │
│  └──────────────────────────────────────────────────┘ │
│                       │                                │
│  ┌──────────────────────────────────────────────────┐ │
│  │ 4. Injector                                       │ │
│  │    Returns instances when requested               │ │
│  │    Handles singleton scope by default            │ │
│  └──────────────────────────────────────────────────┘ │
│                                                         │
└───────────────────────────────────────────────────────┘
```

### Benefits of Dependency Injection:

```
┌─────────────────────────────────────────────────────────┐
│          Benefits of DI in NestJS                        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ✓ Loose Coupling                                        │
│    Classes don't create their own dependencies           │
│    Easy to swap implementations                          │
│                                                           │
│  ✓ Testability                                           │
│    Inject mock objects in unit tests                     │
│    No need for complex setup                             │
│                                                           │
│  ✓ Flexibility                                           │
│    Change implementations without modifying code         │
│    Use different configs per environment                 │
│                                                           │
│  ✓ Maintainability                                       │
│    Clear dependency declarations                         │
│    Easier to understand code relationships               │
│                                                           │
│  ✓ Automatic Dependency Resolution                       │
│    Container handles object creation                     │
│    No manual wiring boilerplate                          │
│                                                           │
│  ✓ Singleton Pattern by Default                          │
│    Instances are reused across application               │
│    Memory efficient                                       │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

### Real-World Example in NestJS:

```typescript
// 1. Define a service (provider)
@Injectable()
export class MessageService {
  constructor(private messageRepository: MessageRepository) {}

  async getAllMessages() {
    return this.messageRepository.findAll();
  }

  async createMessage(content: string) {
    return this.messageRepository.create({ content });
  }
}

// 2. Define a repository (data access provider)
@Injectable()
export class MessageRepository {
  async findAll() {
    // Database query
  }

  async create(message: any) {
    // Database insert
  }
}

// 3. Register in module
@Module({
  providers: [MessageService, MessageRepository],
  controllers: [MessageController],
})
export class MessageModule {}

// 4. Inject into controller
@Controller("messages")
export class MessageController {
  // DI: MessageService is automatically injected
  constructor(private messageService: MessageService) {}

  @Get()
  async getMessages() {
    return this.messageService.getAllMessages();
  }

  @Post()
  async createMessage(@Body() body: CreateMessageDto) {
    return this.messageService.createMessage(body.content);
  }
}
```

### Comparison: Before vs After DI:

```
BEFORE (Manual Wiring):
─────────────────────
const repo = new MessageRepository();
const service = new MessageService(repo);
const controller = new MessageController(service);

// Problems:
// - Boilerplate code
// - Hard to test (can't easily mock dependencies)
// - Tightly coupled
// - Difficult to change implementations


AFTER (Dependency Injection):
─────────────────────────────
// Just declare what you need:
constructor(private messageService: MessageService) {}

// Benefits:
// - Clean and readable
// - Easy to test (inject mocks)
// - Loosely coupled
// - Change implementations in module config
```

### How do you share services and repositories within module in NestJS?

- You can share services and repositories within a module by simply including them in the `providers` array of the module's `@Module` decorator. Any provider declared in this array can be injected into other providers or controllers within the same module.
- Using @Injectable() decorator to define services and repositories makes them available for dependency injection within the module.

### How do you share services and repositories across modules in NestJS?

- To share services and repositories across modules in NestJS, you can use the `exports` property of the `@Module` decorator. By exporting a provider from one module, you make it available for injection in other modules that `imports` that module.

```
import { Module } from '@nestjs/common';
import { PowerService } from './power.service';

@Module({
  providers: [PowerService],
  exports: [PowerService], //Share the PowerService with external modules
})
export class PowerSupplyModule {}

// PowerSupplyModule is used in CpuModule
import { Module } from '@nestjs/common';
import { CpuService } from './cpu.service';
import { PowerSupplyModule } from '../power-supply/power-supply.module';

@Module({
  providers: [CpuService], //Share the Cpuservice within the module
  imports: [PowerSupplyModule], //Import the PowerSupplyModule to use PowerService
  exports: [CpuService], //Share the Cpuservice with external modules
})
export class CpuModule {}

# You can use in CPU-Module files  like below
import { Injectable } from '@nestjs/common';
import { PowerService } from '../power-supply/power.service'; //SEE HERE

@Injectable()
export class CpuService {

    constructor(private powerService: PowerService) {}

    compute(a:number,b:number): string {
        this.powerService.supplyPower(95);
        console.log('CPU is performing computations.'+ (a+b));
        return 'CPU is performing computations.'+ (a+b);
    }
}


```

- In the above example, `PowerService` is defined in `PowerSupplyModule` and exported. The `CpuModule` imports `PowerSupplyModule`, allowing it to inject `PowerService` into its own providers like `CpuService`. Similarly, `CpuService` can be exported for use in other modules.
- Below Image explains how DI works across modules in NestJS<br>
  <img src="./assets/screens/DI_Container_Inside.png" alt="DI across modules in NestJS" style="height:550px,width:550px"/>
