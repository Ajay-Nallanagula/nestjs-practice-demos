## My Car Valuation is a sample practice project

Path: " See examples in 4-my-car-valuation"
The requirement is as follows : <br>
<img src="./assets/screens/my-car-valuation.png" alt="My Car Valuation App" style="height:500px,width:500px"/>

- High Level Design Diagram : <br>
  <img src="./assets/screens/my-car-valuation-hld.png" alt="My Car Valuation HLD" style="height:500px,width:500px"/>

- Module Design Diagram : <br>
  <img src="./assets/screens/my-car-valuation-module-design.png" alt="My Car Valuation Modules" style="height:500px,width:500px"/>

  ## TypeORM Integration:
  - [TypeORM Docs](https://typeorm.io/docs/getting-started).
  - Data Persistence is done using TypeORM and Sqlite database.
  - [TypeORM Integration](https://docs.nestjs.com/techniques/database#typeorm-integration)

  ```bash
     npm install --save @nestjs/typeorm typeorm sqlite3
  ```

  - TypeORM and Sqlite setup in AppModule : <br>
    <img src="./assets/screens/TypeOrm_Sqlite_setup.png" alt="My Car Valuation Modules" style="height:500px,width:500px"/>

  - To setup TypeOrm
    <img src="./assets/screens/Nest_TypeOrm_Integration.png" alt="My Car Valuation Modules" style="height:500px,width:500px"/>

  - Entity Creation : <br>
    - Create an entity and decorate with decorators provided by TypeORM <br>
    - Once the Entity is create it can be imported in the respective module using TypeOrmModule.forFeature([EntityName])
      example : User entity <br>

    ```typescript
    import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
    @Entity()
    export class User {
      @PrimaryGeneratedColumn()
      id: number;
      @Column()
      password: string;
      @Column()
      email: string;
    }

    //Inside User Module
    import { TypeOrmModule } from "@nestjs/typeorm";
    import { User } from "./user.entity";
    @Module({
      imports: [TypeOrmModule.forFeature([User])],
      controllers: [UserController],
      providers: [UserService],
    })
    export class UsersModule {}

    //Inside app.module.ts
    import { TypeOrmModule } from "@nestjs/typeorm";
    @Module({
      imports: [
        TypeOrmModule.forRoot({
          type: "sqlite",
          database: "database.sqlite",
          entities: [User], // Add all entities here**
          synchronize: true,
        }),
      ],
    })
    export class AppModule {}
    ```

### What is Migration in ORM?

Migrations in ORM are version-controlled database schema changes that allow you to modify your database structure over time in a controlled, reversible manner. They act as a history of all schema modifications, enabling teams to collaborate safely and maintain database consistency across different environments (development, staging, production).

**Key Characteristics:**

- **Versioning**: Each migration is timestamped and numbered, creating a sequential history
- **Reversibility**: Migrations can be rolled back (undo) if something goes wrong
- **Team Collaboration**: All team members see the same database schema evolution
- **Consistency**: Ensures all environments (dev, test, production) have the same schema

**Example - Using Microsoft Entity Framework Core (.NET):**

1. **Create an entity:**

```csharp
// User.cs
using System.ComponentModel.DataAnnotations;

public class User
{
    [Key]
    public int Id { get; set; }

    [Required]
    [EmailAddress]
    public string Email { get; set; }

    [Required]
    public string Password { get; set; }
}
```

2. **Create DbContext:**

```csharp
// ApplicationDbContext.cs
using Microsoft.EntityFrameworkCore;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options) { }

    public DbSet<User> Users { get; set; }
}
```

3. **Generate initial migration:**

```bash
dotnet ef migrations add CreateUserTable
```

4. **Generated migration file (20240121120000_CreateUserTable.cs):**

```csharp
using Microsoft.EntityFrameworkCore.Migrations;

namespace MyApp.Migrations
{
    public partial class CreateUserTable : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    Password = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(name: "Users");
        }
    }
}
```

5. **Apply migration to database:**

```bash
dotnet ef database update
```

6. **Add new column - modify entity and generate migration:**

```csharp
// User.cs - Updated
public class User
{
    public int Id { get; set; }
    public string Email { get; set; }
    public string Password { get; set; }
    public string PhoneNumber { get; set; }  // New field
}
```

```bash
dotnet ef migrations add AddPhoneNumberToUser
```

7. **New migration file auto-generated:**

```csharp
protected override void Up(MigrationBuilder migrationBuilder)
{
    migrationBuilder.AddColumn<string>(
        name: "PhoneNumber",
        table: "Users",
        type: "TEXT",
        nullable: true);
}

protected override void Down(MigrationBuilder migrationBuilder)
{
    migrationBuilder.DropColumn(name: "PhoneNumber", table: "Users");
}
```

8. **Apply the new migration:**

```bash
dotnet ef database update
```

**Rollback example:**

```bash
# Rollback to previous migration
dotnet ef database update CreateUserTable

# Remove the migration entirely
dotnet ef migrations remove AddPhoneNumberToUser
```

### What is Migration Script?

A Migration Script in Entity Framework Core is an auto-generated C# code file that contains SQL-equivalent database operations written in code form. It describes the exact changes to be made to the database schema, with two methods: `Up()` (to apply changes) and `Down()` (to revert changes).

**Characteristics of EF Core Migration Scripts:**

- **Auto-Generated**: Created automatically when you run `dotnet ef migrations add`
- **Versioned**: Named with timestamps (e.g., `20240121120000_CreateUserTable.cs`)
- **Reversible**: Contains both `Up()` and `Down()` methods for undo capability
- **Stored in Migrations folder**: All migration files are tracked in the `Migrations/` directory
- **Incremental**: Each migration builds on the previous one, creating a chain

**Structure of a Migration Script:**

```csharp
using Microsoft.EntityFrameworkCore.Migrations;

namespace MyApp.Migrations
{
    public partial class CreateUserTable : Migration
    {
        // Applies the schema change
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Email = table.Column<string>(type: "TEXT", nullable: false),
                    Password = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });
        }

        // Reverts the schema change
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(name: "Users");
        }
    }
}
```

**Real-World Workflow Example:**

1. **Modify Entity:**

```csharp
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; }
    public decimal Price { get; set; }
    public int StockQuantity { get; set; }  // New column
}
```

2. **Generate Migration Script:**

```bash
dotnet ef migrations add AddStockQuantityToProduct
```

3. **Generated Script (20240121150000_AddStockQuantityToProduct.cs):**

```csharp
protected override void Up(MigrationBuilder migrationBuilder)
{
    migrationBuilder.AddColumn<int>(
        name: "StockQuantity",
        table: "Products",
        type: "INTEGER",
        nullable: false,
        defaultValue: 0);
}

protected override void Down(MigrationBuilder migrationBuilder)
{
    migrationBuilder.DropColumn(name: "StockQuantity", table: "Products");
}
```

4. **Apply the Script:**

```bash
dotnet ef database update
```

**Benefits of Migration Scripts:**

- **Database Independence**: Works with SQL Server, PostgreSQL, SQLite, MySQL, etc.
- **Code as Documentation**: Scripts serve as a history of schema changes
- **Team Collaboration**: All changes are tracked in version control
- **Deployment Automation**: Scripts can be applied during CI/CD pipelines
- **Audit Trail**: Each migration is timestamped for clear tracking

**Checking Migration History:**

```bash
# See all migrations applied
dotnet ef migrations list

# See the SQL that will be executed
dotnet ef migrations script
```

### What is synchronize: true w.r.t TypeORM?

`NOTE`: this option should be used only during `development` and `never in production`.

The `synchronize: true` option in TypeORM automatically synchronizes the database schema with your entity definitions every time the application starts. It compares your entity decorators with the current database schema and auto-creates or modifies tables to match without requiring manual migration files.

**Syntax:**

```typescript
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./user.entity";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "sqlite",
      database: "database.sqlite",
      entities: [User, Product, Order], // Add all entities
      synchronize: true, // Enable auto-synchronization
    }),
  ],
})
export class AppModule {}
```

**How It Works:**

1. **Development Start**: When the app starts, TypeORM reads all entities
2. **Schema Comparison**: Compares entities with the current database schema
3. **Auto-Sync**: Automatically creates or alters tables to match entities
4. **No Migration Files**: Changes are applied directly without migration scripts

**Example Scenario:**

```typescript
// Initial entity
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  password: string;
}
// Table is created on first run

// Later, you add a new column
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column()
  phoneNumber: string; // New column added
}
// On next app start, phoneNumber column is automatically added
```

**Advantages:**

- **Development Speed**: Fast prototyping without writing migrations
- **Simplicity**: No migration files to manage
- **Automatic**: Zero manual intervention needed

**Disadvantages:**

- **Production Risk**: Can cause data loss if not careful (dropping columns, etc.)
- **No Audit Trail**: No version history of schema changes
- **Race Conditions**: Multiple instances can cause conflicts
- **Irreversible**: No automatic rollback mechanism
- **Not Suitable for Teams**: Hard to track who changed what and when

**When to Use `synchronize: true`:**

- ✅ Development environments only
- ✅ Early-stage prototyping
- ✅ Learning/practice projects
- ❌ NOT for production
- ❌ NOT for shared databases
- ❌ NOT for critical applications

**Production Best Practice:**

```typescript
// Development
TypeOrmModule.forRoot({
  type: "sqlite",
  database: "database.sqlite",
  entities: [User, Product],
  synchronize: true, // Only in development
  logging: true,
});

// Production - Use migrations instead
TypeOrmModule.forRoot({
  type: "sqlite",
  database: "database.sqlite",
  entities: [User, Product],
  synchronize: false, // Disabled in production
  migrations: ["src/migrations/*.ts"],
  migrationsRun: true, // Run migrations on startup
});
```

**Creating Migrations with TypeORM:**

```bash
# Generate migration from entities
typeorm migration:generate -n CreateUserTable

# Run all pending migrations
typeorm migration:run

# Revert last migration
typeorm migration:revert
```

**Summary:**

| Feature            | `synchronize: true` | Migrations   |
| ------------------ | ------------------- | ------------ |
| Setup Time         | Fast                | Slower       |
| Suitable for Dev   | ✅ Yes              | ✅ Yes       |
| Suitable for Prod  | ❌ No               | ✅ Yes       |
| Version Control    | ❌ No               | ✅ Yes       |
| Rollback Support   | ❌ No               | ✅ Yes       |
| Data Safety        | ❌ Risky            | ✅ Safe      |
| Team Collaboration | ❌ Poor             | ✅ Excellent |

### TypeORM can we do manual migrations?

**Yes, TypeORM fully supports manual migrations.** You can create, write, and manage migrations manually with complete control over database operations. Manual migrations are useful when you need fine-grained control over schema changes or have complex custom operations that auto-generation doesn't handle.

**Two Approaches in TypeORM:**

**1. Auto-Generated Migrations** (Recommended for most cases)

```bash
typeorm migration:generate -n AddPhoneToUser
```

- TypeORM analyzes entity changes
- Generates migration file automatically
- Still manually editable if needed

**2. Manual Migrations** (Full control)

```bash
typeorm migration:create -n AddPhoneToUser
```

- Creates empty migration template
- You write all the code yourself
- Complete flexibility

**Manual Migration Example:**

1. **Create an empty migration:**

```bash
typeorm migration:create -n CreatePhoneIndexOnUser
```

2. **Generated template file (1704067200000-CreatePhoneIndexOnUser.ts):**

```typescript
import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePhoneIndexOnUser1704067200000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Write your custom SQL here
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Write rollback logic here
  }
}
```

3. **Write custom migration logic:**

```typescript
import { MigrationInterface, QueryRunner, TableIndex } from "typeorm";

export class CreatePhoneIndexOnUser1704067200000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add a new column
    await queryRunner.query(
      "ALTER TABLE user ADD COLUMN phoneNumber VARCHAR(20)",
    );

    // Create an index on the new column
    await queryRunner.createIndex(
      "user",
      new TableIndex({
        name: "IDX_phone",
        columnNames: ["phoneNumber"],
      }),
    );

    // Add a unique constraint
    await queryRunner.query(
      "ALTER TABLE user ADD CONSTRAINT UQ_phone UNIQUE (phoneNumber)",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop the constraint
    await queryRunner.query("ALTER TABLE user DROP CONSTRAINT UQ_phone");

    // Drop the index
    await queryRunner.dropIndex("user", "IDX_phone");

    // Drop the column
    await queryRunner.query("ALTER TABLE user DROP COLUMN phoneNumber");
  }
}
```

**Advanced Manual Migration Examples:**

**Example 1: Complex data transformation**

```typescript
export class MigrateUserData1704067200000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add new column
    await queryRunner.query(
      "ALTER TABLE user ADD COLUMN fullName VARCHAR(255)",
    );

    // Migrate data: combine firstName + lastName into fullName
    await queryRunner.query(
      "UPDATE user SET fullName = CONCAT(firstName, ' ', lastName)",
    );

    // Drop old columns
    await queryRunner.query("ALTER TABLE user DROP COLUMN firstName");
    await queryRunner.query("ALTER TABLE user DROP COLUMN lastName");
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Reverse transformation
    await queryRunner.query(
      "ALTER TABLE user ADD COLUMN firstName VARCHAR(100)",
    );
    await queryRunner.query(
      "ALTER TABLE user ADD COLUMN lastName VARCHAR(100)",
    );
    await queryRunner.query(
      "UPDATE user SET firstName = SUBSTRING_INDEX(fullName, ' ', 1), lastName = SUBSTRING_INDEX(fullName, ' ', -1)",
    );
    await queryRunner.query("ALTER TABLE user DROP COLUMN fullName");
  }
}
```

**Example 2: Creating stored procedures**

```typescript
export class CreateUserStoredProcedure1704067200000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE PROCEDURE GetActiveUsers()
      BEGIN
        SELECT id, email, createdAt FROM user WHERE isActive = true;
      END
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP PROCEDURE GetActiveUsers");
  }
}
```

**Example 3: Seeding data**

```typescript
export class SeedInitialRoles1704067200000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO role (name, description) VALUES 
       ('admin', 'Administrator'),
       ('user', 'Regular User'),
       ('moderator', 'Moderator')`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM role WHERE name IN ('admin', 'user', 'moderator')`,
    );
  }
}
```

**QueryRunner API Methods:**

```typescript
// Table operations
await queryRunner.createTable(table);
await queryRunner.dropTable(tableName);
await queryRunner.renameTable(oldName, newName);

// Column operations
await queryRunner.addColumn(tableName, column);
await queryRunner.dropColumn(tableName, columnName);
await queryRunner.changeColumn(tableName, oldColumn, newColumn);
await queryRunner.renameColumn(tableName, oldName, newName);

// Index operations
await queryRunner.createIndex(tableName, index);
await queryRunner.dropIndex(tableName, indexName);

// Raw SQL
await queryRunner.query(sql);

// Transactions
await queryRunner.startTransaction();
try {
  // perform operations
  await queryRunner.commitTransaction();
} catch (err) {
  await queryRunner.rollbackTransaction();
}
```

**Running Manual Migrations:**

```bash
# Run all pending migrations
typeorm migration:run

# Revert last migration
typeorm migration:revert

# Show migration status
typeorm migration:show

# Undo specific number of migrations
typeorm migration:revert -t 1704067200000

# Run migrations programmatically
const migration = await connection.runMigrations();
```

**When to Use Manual Migrations:**

✅ **Use Manual Migrations When:**

- Complex data transformations needed
- Creating triggers, stored procedures, or functions
- Custom database-specific operations
- Seeding initial data
- Performing conditional logic based on existing data
- Need to maintain specific naming conventions

✅ **Use Auto-Generated Migrations When:**

- Simple CRUD table changes (add/remove columns)
- Modifying indexes and constraints
- Standard entity modifications
- Fast prototyping

**Best Practices for Manual Migrations:**

1. **Always provide rollback logic:**

```typescript
public async up(queryRunner: QueryRunner): Promise<void> {
  // New changes
}

public async down(queryRunner: QueryRunner): Promise<void> {
  // ALWAYS reverse the changes exactly
}
```

2. **Use transactions for safety:**

```typescript
public async up(queryRunner: QueryRunner): Promise<void> {
  await queryRunner.startTransaction();
  try {
    // Multiple operations
    await queryRunner.query(...);
    await queryRunner.query(...);
    await queryRunner.commitTransaction();
  } catch (err) {
    await queryRunner.rollbackTransaction();
    throw err;
  }
}
```

3. **Handle database-specific syntax:**

```typescript
// Different syntax for different databases
const isMySQL = queryRunner.connection.options.type === "mysql";
if (isMySQL) {
  await queryRunner.query("ALTER TABLE user ADD COLUMN age INT DEFAULT 0");
} else {
  await queryRunner.query("ALTER TABLE user ADD COLUMN age INTEGER DEFAULT 0");
}
```

4. **Test migrations thoroughly:**

```bash
# Test up migration
typeorm migration:run

# Test down migration
typeorm migration:revert

# Test up migration again
typeorm migration:run
```

**Combining Auto-Generated and Manual Migrations:**

You can mix both approaches in your project:

```bash
# Start with auto-generated
typeorm migration:generate -n AddUserTable

# Later, add manual migration for complex operation
typeorm migration:create -n MigrateUserData

# Run both together
typeorm migration:run
```

**Summary:**

TypeORM allows complete manual control over migrations, giving you the flexibility to handle any scenario from simple schema changes to complex data transformations. Use auto-generation for routine changes and manual migrations for sophisticated operations.

### [OPTIONAL] How is Migration different in TypeOrm?

TypeORM migrations differ from Entity Framework (EF) Core migrations in several key ways related to language, approach, tooling, and flexibility. Here's a comprehensive comparison:

**1. Language & Syntax**

**TypeORM (JavaScript/TypeScript):**

```typescript
import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUserTable1704067200000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "users",
        columns: [
          { name: "id", type: "integer", isPrimary: true },
          { name: "email", type: "varchar" },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("users");
  }
}
```

**Entity Framework (C#):**

```csharp
public partial class CreateUserTable : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Users",
            columns: table => new
            {
                Id = table.Column<int>(nullable: false),
                Email = table.Column<string>(nullable: false)
            });
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(name: "Users");
    }
}
```

**2. Migration Generation Approach**

**TypeORM:**

- Uses `typeorm migration:generate` command
- Can auto-generate from entity differences
- Supports manual migration creation
- Creates QueryRunner API-based migrations (code-first)

```bash
typeorm migration:generate -n CreateUserTable
```

**Entity Framework:**

- Uses `dotnet ef migrations add` command
- Auto-generates from DbContext and entities
- Creates code snapshots of model state
- More intelligent change detection

```bash
dotnet ef migrations add CreateUserTable
```

**3. Database Abstraction**

**TypeORM:**

- **Direct SQL with QueryRunner**: Migrations write raw SQL operations via QueryRunner API
- Low-level control over database operations
- Must handle database-specific syntax manually
- Example:

```typescript
await queryRunner.query("ALTER TABLE users ADD COLUMN phone VARCHAR(20)");
```

**Entity Framework:**

- **Higher-level abstraction**: Uses MigrationBuilder for database-agnostic operations
- Automatically translates to correct SQL dialect
- Database provider handles syntax differences
- Example:

```csharp
migrationBuilder.AddColumn<string>(
    name: "Phone",
    table: "Users",
    type: "varchar(20)");
```

**4. Auto-Synchronization Feature**

**TypeORM:**

- Has `synchronize: true` option for development
- ✅ Convenient for rapid prototyping
- ⚠️ NOT recommended for production
- Schema auto-updates on app startup

```typescript
TypeOrmModule.forRoot({
  synchronize: true, // Unique to TypeORM
});
```

**Entity Framework:**

- No auto-sync feature
- Requires explicit `dotnet ef database update` command
- Better control and safety
- No automatic schema changes

**5. Migration File Structure**

**TypeORM:**

- Files implement `MigrationInterface`
- Async/await based (Promise-oriented)
- Timestamp-based naming: `1704067200000-CreateUserTable.ts`
- Simple, explicit implementations

**Entity Framework:**

- Files inherit from `Migration` base class
- Synchronous by default (not async)
- Semantic naming: `20240102120000_CreateUserTable.cs`
- Auto-generates metadata and snapshots

**6. Database Support & Portability**

**TypeORM:**
| Database | Support | Notes |
|----------|---------|-------|
| SQLite | ✅ Full | Native support |
| PostgreSQL | ✅ Full | Native support |
| MySQL | ✅ Full | Native support |
| SQL Server | ✅ Full | Native support |
| Oracle | ✅ Full | Native support |
| Migrations | Manual SQL | Must write database-specific code |

**Entity Framework:**
| Database | Support | Notes |
|----------|---------|-------|
| SQL Server | ✅ Native | Built-in provider |
| PostgreSQL | ✅ Via NuGet | Npgsql.EntityFrameworkCore.PostgreSQL |
| MySQL | ✅ Via NuGet | Pomelo.EntityFrameworkCore.MySql |
| SQLite | ✅ Via NuGet | Microsoft.EntityFrameworkCore.Sqlite |
| Migrations | Auto-generated | Works across all providers |

**7. Migration Control & Flexibility**

**TypeORM:**

- More control but more responsibility
- Must write migrations manually for complex changes
- Supports raw SQL when needed
- Better for custom database operations

```typescript
// Can execute raw SQL
await queryRunner.query("CREATE INDEX idx_email ON users(email)");
```

**Entity Framework:**

- Less manual work, more abstraction
- Auto-generates most common operations
- Can customize migrations after generation
- Better for standard CRUD operations

```csharp
// Auto-generated for common operations
migrationBuilder.CreateIndex(
    name: "IX_Email",
    table: "Users",
    column: "Email");
```

**8. Comparison Table**

| Aspect                 | TypeORM                      | Entity Framework                |
| ---------------------- | ---------------------------- | ------------------------------- |
| Language               | TypeScript/JavaScript        | C#                              |
| Migration Abstraction  | Lower-level (QueryRunner)    | Higher-level (MigrationBuilder) |
| Auto-Sync              | ✅ Yes (`synchronize: true`) | ❌ No                           |
| Auto-Generation        | Partial                      | Excellent                       |
| Database-Specific Code | Often required               | Usually not needed              |
| Async Support          | ✅ Native                    | ❌ Synchronous                  |
| Code Control           | High (manual)                | Medium (generated)              |
| Learning Curve         | Steeper                      | Gentler                         |
| Team Friendly          | Medium                       | High                            |
| Production Ready       | ✅ Yes                       | ✅ Yes                          |

**9. Real-World Workflow Comparison**

**TypeORM Workflow:**

```bash
# 1. Define/modify entity
# 2. Generate migration
typeorm migration:generate -n AddPhoneToUser

# 3. Review generated migration (may need edits)
# 4. Run migration
typeorm migration:run

# 5. Rollback if needed
typeorm migration:revert
```

**Entity Framework Workflow:**

```bash
# 1. Define/modify entity
# 2. Generate migration (usually complete)
dotnet ef migrations add AddPhoneToUser

# 3. Review generated migration (rarely needs edits)
# 4. Apply migration
dotnet ef database update

# 5. Rollback if needed
dotnet ef database update PreviousMigration
```

**10. When to Choose Each**

**Choose TypeORM if:**

- ✅ Using Node.js/NestJS stack
- ✅ Need fine-grained database control
- ✅ Working with non-standard database operations
- ✅ Prefer synchronize mode for development

**Choose Entity Framework if:**

- ✅ Using .NET/C# stack
- ✅ Want automatic migration generation
- ✅ Prefer abstraction over raw SQL
- ✅ Need production-ready solution with no sync mode

**Key Takeaway:**

TypeORM provides **lower-level control with more flexibility but more responsibility**, while Entity Framework provides **higher-level abstraction with better automation but less control**. TypeORM's `synchronize: true` feature is unique and convenient for development, but EF's more intelligent auto-generation makes migrations safer in production environments.

Refere Example for below: `4-my-car-valuation\src\users\user.service.ts`
`Q) How is the Repository<User> being injected into the constructor?`
The Repository is a generic class supplied by TypeORM that provides
methods to interact with the database for a specific entity,
in this case, the User entity.

`Q) What is the purpose of the @InjectRepository(User) decorator?`
The @InjectRepository(User) decorator is used to tell NestJS to inject an instance of
Repository<User> into the constructor because DI doesn't work well with generics.
This allows us to use the repository to perform database operations related to the
User entity without having to manually create an instance of it.

`Q) Why is DI not working well with generics, and how does @InjectRepository help with this issue?`
Dependency Injection (DI) in NestJS relies on the type(Class Types DTO's or others)
information to resolve dependencies. When using generics, the type information can be ost
at runtime, making it difficult for the DI system to determine which specific instance to inject.
The @InjectRepository decorator helps with this issue by explicitly specifying the entity
(User) for which the repository should be injected,
allowing NestJS to correctly resolve and inject the appropriate Repository<User> instance.

`What does the create Vs save methods do in TypeORM's Repository?`
The create method in TypeORM's Repository is used to create a new instance of an entity
with the provided data.
This way if we have any validation checks at the entity level,
it will be triggered when we call create.
For example "@IsEmail", to check email format, password length etc.

       The save method is used to persist the entity instance to the database.
       It can be used for both creating new records and updating existing ones.
       When you call save, TypeORM will check if the entity has an ID.
       If it does, it will perform an update; if not, it will perform an insert.

       Another reason  is TypeOrm gives hooks like @BeforeInsert, @AfterInsert, @BeforeUpdate, @AfterUpdate etc. These will not beexecuted if we directly call save without create. So create is used to trigger those hooks and then save is used to persist the data.
       Example: 4-my-car-valuation\src\users\user.entity.ts

       same also holds with remove() and delete() methods. remove() will trigger hooks and delete() will not trigger hooks.

### Exception Handling in NestJS

- [Exception Handling](https://docs.nestjs.com/exception-filters)

<img src="./assets/screens/exception-handling.png" alt="Exception Handling in NestJS" style="height:500px,width:500px"/>

### Nest Request Life Cycle:

### Custom Data Serialization

- https://docs.nestjs.com/faq/request-lifecycle

- With the use of middleware, pipes, guards, and interceptors, it can be challenging to track down where a particular piece of code executes during the request lifecycle, especially as global, controller level, and route level components come into play. In general, a request flows through middleware to guards, then to interceptors, then to pipes and finally back to interceptors on the return path (as the response is generated).

- `request` --> `middleware` --> `guards` --> `interceptors` --> `pipes` --> `controller` --> `service` --> `controller` --> `interceptors` --> `response`

- `Middleware` :
  - Nest runs globally bound middleware (such as middleware bound with app.use) and then it runs module bound middleware
  - Middleware are run sequentially in the order they are bound, similar to the way middleware in Express works.
  - if middleware is in another module, first the global module is run and then nest will run the module specific middleware in the order they are created.

- `Guards`:
  - Guards are executed after all middleware, but before any interceptor or pipe.
  - Guards have the ability to stop the request from reaching the route handler by returning false or throwing an exception. If a guard returns false, Nest will respond with a 403 Forbidden status code.
  - If a guard throws an exception, Nest will handle it according to the exception filters defined in the application.
  - Guards are run sequentially
  - `global-Guards` --> `controller-Guards` --> `route-Guards`

- `Interceptors`:
  - Interceptors are executed after guards and before any pipe or route handler.
  - Interceptors can transform the incoming request before it reaches the route handler, and they can also transform the outgoing response before it is sent back to the client.
  - Interceptors execute similar to guards, but as they return `RxJs Observables` the observables will be resolved in a first in last out manner, meaning that the last interceptor to be executed before the route handler will be the first one to process the response after the route handler has finished executing.
  - So inbound requests will go through the standard global, controller, route level resolution, but the response side of the request (i.e., after returning from the controller method handler) will be resolved from route to controller to global.
  - `global-Interceptors` --> `controller-Interceptors` --> `route-Interceptors` --> `controller` --> `route-Interceptors` --> `controller-Interceptors` --> `global-Interceptors`
  - `Pipes`:
    - Pipes are executed after interceptors and before the route handler.
    - Pipes can transform the incoming request data before it reaches the route handler, and they can also validate the data and throw exceptions if the data is invalid.
    - Pipes are run sequentially
    - `global-Pipes` --> `controller-Pipes` --> `route-Pipes`

  - `Filters`:
    - Filters are the only component that do not resolve global first. Instead, filters resolve from the lowest level possible, meaning execution starts with any route bound filters and proceeding next to controller level, and finally to global filters
    - Exceptions cannot be passed from filter to filter; if a route level filter catches the exception, a controller or global level filter cannot catch the same exception. The only way to achieve an effect like this is to use inheritance between the filters.
    - Filters are only executed if any uncaught exception occurs during the request process. Caught exceptions, such as those caught with a try/catch will not trigger Exception Filters to fire. As soon as an uncaught exception is encountered, the rest of the lifecycle is ignored and the request skips straight to the filter.

- [Interceptors](https://docs.nestjs.com/faq/request-lifecycle) in NestJS can be used for custom data serialization.

 <img src="./assets/screens/Request_Response_Flow.png" alt="Request Response Flow" style="height:300px,width:500px"/>

#### Interceptor Scenario Example:

`Scenario`: We want to exclude the password field from the response when fetching user data. Password is a sensitive field and should not be exposed in API responses.

```typescript
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
@Injectable()
export class ExcludePasswordInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (Array.isArray(data)) {
          // If data is an array of users
          return data.map((user) => {
            const { password, ...result } = user; // Exclude password
            return result;
          });
        } else {
          // If data is a single user object
          const { password, ...result } = data; // Exclude password
          return result;
        }
      }),
    );
  }
}
```

## Association using Nest and TypeORM:

- What is an Association?
  Association in TypeORM refers to the relationship between two or more entities in a database. It defines how entities are connected to each other and how they interact. Associations can be of different types, such as one-to-one, one-to-many, many-to-one, and many-to-many.

- Types of Association:
  - `one-to-one` :
    <img src="./assets/screens/one-to-one.png" alt="One-to-One Association" style="height:300px,width:500px"/>
    - In a one-to-one association, each record in one entity is associated with exactly one record in another entity. For example, a User entity might have a one-to-one relationship with a Profile entity, where each user has one profile and each profile belongs to one user.

  - `one-to-many`
  - `many-to-one`:
    <img src="./assets/screens/one-to-many_or_many-to-one.png" alt="one-to-many_or_many-to-one.png" style="height:300px,width:500px"/>
    - In a one-to-many association, a record in one entity can be associated with multiple records in another entity. For example, a User entity might have a one-to-many relationship with a Post entity, where each user can have multiple posts, but each post belongs to only one user.

  - `many-to-many`
    <img src="./assets/screens/many-to-many.png" alt="Many-to-Many Association" style="height:300px,width:500px"/>
    - In a many-to-many association, records in one entity can be associated with multiple records in another entity, and vice versa. For example, a Student entity might have a many-to-many relationship with a Course entity, where each student can enroll in multiple courses, and each course can have multiple students enrolled.

    ` NOTE: When using Asscociation records are not automatically fetched in Many-to-one or One-to-Many or Many-to-Many relationships. We need to use eager loading or lazy loading to fetch the related records.`

#### OneToMany(() => Report, (report) => report.user)

- What are these arguments in the OneToMany decorator?
  - The first argument `() => Report` is a function that returns the target entity of the relationship, which is the Report entity in this case. This tells TypeORM that the User entity has a one-to-many relationship with the Report entity.
  - If we aren't using the argument and and directly referencing the Report entity in User and User entity in Report, it will cause `circular dependency issues`. `So we use a function to defer the resolution of the Report entity until it's needed`, allowing TypeORM to properly resolve the relationship without `running into circular dependency problems`.
  - The second argument `(report) => report.user` is a function that defines the inverse side of the relationship. It specifies how to access the User entity from the Report entity. In this case, it indicates that each Report has a property called user that references the User it belongs to.

### Has-a Relationship Vs Is-a Relationship:

**"Is-a" Relationship (Inheritance):**

An "is-a" relationship represents **inheritance** where one entity is a subtype or specialized version of another entity. It implies that the child entity inherits all properties and behaviors of the parent entity through class hierarchy.

**Example: Vehicle Hierarchy**

```typescript
// Parent Entity - Base class
@Entity()
export class Vehicle {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  make: string;

  @Column()
  model: string;

  @Column()
  year: number;

  @Column()
  type: string; // 'car', 'truck', 'motorcycle'
}

// Child Entity - Inherits from Vehicle (Car is a Vehicle)
export class Car extends Vehicle {
  @Column()
  numberOfDoors: number;

  @Column()
  fuelType: string; // 'petrol', 'diesel', 'electric'
}

// Child Entity - Inherits from Vehicle (Truck is a Vehicle)
export class Truck extends Vehicle {
  @Column()
  cargoCapacity: number;

  @Column()
  numberOfAxles: number;
}
```

**TypeORM Single Table Inheritance:**

```typescript
@Entity()
@TableInheritance({ pattern: "STI", column: { name: "type", type: "varchar" } })
@ChildEntity("car")
export class Car extends Vehicle {
  @Column()
  numberOfDoors: number;
}

@ChildEntity("truck")
export class Truck extends Vehicle {
  @Column()
  cargoCapacity: number;
}
```

**Key Characteristics of "Is-a":**

- ✅ Specialized version of parent entity
- ✅ Inherits all parent properties and methods
- ✅ Represents a subtype relationship
- ✅ Code reusability through inheritance
- ✅ Single database table (with STI pattern) or multiple tables

---

**"Has-a" Relationship (Composition/Association):**

A "has-a" relationship represents **composition or association** where one entity contains or owns another entity. It implies that one entity is made up of other entities.

**Example: Car with Engine**

```typescript
// Engine Entity - Standalone entity
@Entity()
export class Engine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  horsepower: number;

  @Column()
  engineType: string; // 'V4', 'V6', 'V8'

  @Column()
  displacement: number; // in cc
}

// Car Entity - Contains/owns an Engine (Car has an Engine)
@Entity()
export class Car {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  make: string;

  @Column()
  model: string;

  @Column()
  year: number;

  // One-to-One: Each car has exactly one engine
  @OneToOne(() => Engine, { cascade: true })
  @JoinColumn()
  engine: Engine;
}

// Another Example: One-to-Many
@Entity()
export class Manufacturer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // One-to-Many: A manufacturer has many cars
  @OneToMany(() => Car, (car) => car.manufacturer)
  cars: Car[];
}

@Entity()
export class Car {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  make: string;

  // Many-to-One: Each car belongs to one manufacturer
  @ManyToOne(() => Manufacturer, (manufacturer) => manufacturer.cars)
  manufacturer: Manufacturer;
}
```

**Key Characteristics of "Has-a":**

- ✅ One entity contains/owns another entity
- ✅ Separate, independent entities related through associations
- ✅ Represented through foreign keys in database
- ✅ Can be one-to-one, one-to-many, or many-to-many
- ✅ More flexible than inheritance
- ✅ Multiple related database tables

---

**Comparison Table:**

| Aspect                | Is-a (Inheritance)                   | Has-a (Composition)         |
| --------------------- | ------------------------------------ | --------------------------- |
| **Meaning**           | "Car **is a** Vehicle"               | "Car **has an** Engine"     |
| **Relationship Type** | Inheritance                          | Association                 |
| **Code Reuse**        | Through class inheritance            | Through composition         |
| **Database**          | Single table (STI) or multiple (JTI) | Foreign keys between tables |
| **Flexibility**       | Less flexible                        | More flexible               |
| **Example**           | Car extends Vehicle                  | Car contains Engine         |
| **When to Use**       | Specialization/subtyping             | Ownership/containment       |

---

**Practical Example: Complete User & Profile Scenario**

```typescript
// Is-a Example: Different User Types
@Entity()
@TableInheritance({ pattern: "STI", column: { name: "role", type: "varchar" } })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  password: string;
}

@ChildEntity("admin")
export class AdminUser extends User {
  @Column()
  adminLevel: number;

  @Column()
  permissions: string;
}

@ChildEntity("customer")
export class CustomerUser extends User {
  @Column()
  loyaltyPoints: number;
}

// Has-a Example: User Has a Profile
@Entity()
export class UserProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  phoneNumber: string;

  @Column()
  address: string;
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  password: string;

  // User has one profile
  @OneToOne(() => UserProfile, { cascade: true })
  @JoinColumn()
  profile: UserProfile;
}
```

**When to Choose:**

- **Use "Is-a" when:** You have specialized versions of the same entity (Admin, Customer, Guest users)
- **Use "Has-a" when:** You have separate entities with ownership/composition relationships (User has Profile, Car has Engine)


### TypeORM CreateQueryBuilder:
- TypeORM offers create, find, findOne, save etc. methods for basic CRUD operations, but for more complex queries, TypeORM provides the `CreateQueryBuilder` API.
- TypeORM's `CreateQueryBuilder` is a powerful tool for building complex SQL queries in a programmatic way. It allows you to construct queries using a fluent API, making it easier to read and maintain compared to raw SQL strings.
- example of using `CreateQueryBuilder` to fetch users with their profiles:
- Docs: https://typeorm.io/docs/query-builder/select-query-builder/ 

```typescript
const usersWithProfiles = await getRepository(User)
  .createQueryBuilder("user")
  .leftJoinAndSelect("user.profile", "profile")
  .where("user.email LIKE :email", { email: "%@example.com" })
  .orderBy("user.createdAt", "DESC")
  .getMany();