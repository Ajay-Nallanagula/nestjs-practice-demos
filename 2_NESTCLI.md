### Demos: 2-nest-cli-demo

[CLI Documentation](https://docs.nestjs.com/cli/overview#cli-command-syntax)

- Create a new NestJS project:
  `nest new <project-name> [options]`

  ```
  Example: nest new nest-cli-demo
  ```

- Generate files using nest-cli

```
   nest --help //Gives list of available commands

   # Generate a module
   nest generate module <module-name> [options]
              (OR)
   nest g mo <module-name> [options]

   Example:  nest g mo messages

   Result : import { Module } from '@nestjs/common';
            @Module({})
            export class MessagesModule {}

   # Generate a controller
   nest generate controller <controller-name> [options]
              (OR)
   nest g co <controller-name> [options]
   Example:  nest g co messages/messages
   Result : import { Controller } from '@nestjs/common';
            @Controller('messages')
            export class MessagesController {}

   # --flat will not create a separate folder for the controller.
   # messages/messages is the path where the controller has to be created.
   Example:  nest g co messages/messages --flat

   # Generate a service
   nest generate service <service-name>
              (OR)
   nest g s <service-name>
   Example:  nest g s messages/message --flat
   Result:
   import { Injectable } from '@nestjs/common';
    @Injectable()
    export class MessagesService {}

  # Generate a repository
   nest generate provider <provider-name> [options]
              (OR)
   nest g pr <provider-name> [options]
   Example:  nest g pr messages/message-repository --flat

```

# NestCLI Command for Generating Complete Resource

## Quick Command

```bash
nest generate resource <name>
```

or shorter:

```bash
nest g resource <name>
```

## Example

```bash
nest generate resource cats
```

This generates:

- ✅ `cats.module.ts` (Module)
- ✅ `cats.controller.ts` (Controller)
- ✅ `cats.service.ts` (Service/Provider)
- ✅ `entities/cat.entity.ts`
- ✅ `dto/create-cat.dto.ts`
- ✅ `dto/update-cat.dto.ts`

## Interactive Prompt

When you run the command, you'll be asked which components to generate:

```
? What transport layer do you use?
❯ REST API
  GraphQL (code first)
  GraphQL (schema first)
  Microservice (non-HTTP)
  WebSockets

? Would you like to generate CRUD entry points?
❯ Yes
  No
```

## Alternative: Without DTOs

If you only want the core files:

```bash
nest g resource posts --no-spec
```

## Fully Automated (All Options)

```bash
nest g resource products --dry-run
```

The `--dry-run` flag shows what will be generated without creating files.

---

This single command is the equivalent of running these individual commands:

```bash
nest g module cats
nest g controller cats
nest g service cats
```

### Validation Pipe Setup

Docs: [Validation Docs](https://docs.nestjs.com/techniques/validation)

Step 1: Import ValidationPipe from @nestjs/common in main.ts

```typescript
import { ValidationPipe } from "@nestjs/common";

//inside bootstrap function
app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
```

### Why do we use {whitelist: true}?

When `whitelist` is set to `true`, the ValidationPipe will automatically strip away any properties of the incoming request object that are not defined in the DTO (Data Transfer Object) class. This helps to ensure that only the expected and validated data is processed by your application, enhancing security and reducing the risk of unexpected behavior due to extraneous data.
`Example`: If your DTO class defines only `name` and `age` properties, and the incoming request contains an additional `role` property, the `role` property will be removed from the request object before it reaches your route handler.

Step 2: Create a DTO class for the request body .

```typescript
export class CreateMessageDto {
  content: string;
}
```

Step 3: Install class-validator and class-transformer packages, recommended for validation and transformation in NestJs.

```bash
npm install class-validator class-transformer
```

Step 4: Add validation decorators to the DTO class properties.

```typescript
import { IsString, IsNotEmpty } from "class-validator";
export class CreateMessageDto {
  @IsString()
  @IsNotEmpty()
  content: string;
}
```

Step 5: Use the DTO class in your controller method to validate incoming requests.

```typescript
import { Body, Controller, Post } from "@nestjs/common";
import { CreateMessageDto } from "./create-message.dto";

@Controller(routes.MESSAGE_ROOT)
export class MessagesController {
  @Post()
  createMessage(@Body() createMessageDto: CreateMessageDto) {
    // Your logic here
  }
}
```

`Note 1`: Since TypeScript does not store metadata about generics or interfaces, when you use them in your DTOs, ValidationPipe
may not be able to properly validate incoming data. For this reason, consider using concrete classes in your DTOs.

`Note 2`: When importing your DTOs, you can't use a type-only import as that would be erased at runtime, i.e. remember to `import { CreateUserDto }` instead of `import type { CreateUserDto }`.

`Note 3`: Typescript default behaviour is to convert TS to JS, TS doesn't remember any type information at runtime. So TS is able to do this using `emitDecoratorMetadata` flag in tsconfig.json file. In TS versions 5 and above this is enabled by default.
This flag tells Typescript to emit metadata for decorated declarations in source code. This metadata is then used by libraries like class-transformer and class-validator to perform validation and transformation based on the types defined in the DTOs.
