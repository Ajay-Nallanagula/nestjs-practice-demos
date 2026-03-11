
- Docs: https://docs.nestjs.com/ 
- Picked dependencies in package.json from https://github.com/nestjs/typescript-starter.git, mentioned in docs 

 "dependencies": {
    "@nestjs/common": "^11.0.17",
    "@nestjs/core": "^11.0.1",
    "@nestjs/platform-express": "^11.0.1",
    "reflect-metadata": "^0.2.2"
  },

"devDependencies": {
    "typescript": "^5.1.6"
  },

 - API References for package can be found here [NestJs API](https://api-references-nestjs.netlify.app/api)

- Key packages one-liners: <br/>
  <image src="./assets/key_packages_oneliners.png" alt="key packages oneliners" style="width: 550px;"/> <br/>

- Architecture overview: <br/>
  <image src="./assets/nest_server_arch.png" alt="nest server architecture" style="width: 550px;"/> <br/>

  ### Key building blocks of Nest:
  - `Controllers`: Handle incoming requests and return responses to the client.
  - `Services`: Handle business logic and data access.
  - `Modules`: Group related controllers and services together.
  - `Pipes`: Transform and validate incoming data.
  - `Guards`: Handle authentication and authorization.
  - `Interceptors`: Add extra logic to incoming requests and responses.
  - `Filters`: Handle exceptions and errors.
  - `Repositories`: Handle data stored in DB.