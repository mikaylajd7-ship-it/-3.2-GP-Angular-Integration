# Angular Integration ToDo App

This is a rebuilt Angular 17 ToDo application with an Angular CLI-generated project layout. It uses the NgModule-based Angular structure (`--no-standalone`) and places application source under `src/`.

## Features

- Add a task using the Add button or Enter.
- Mark tasks complete or active.
- Edit a task and save or cancel the change.
- Delete tasks.
- Filter tasks by All, To Do, and Done.
- View the remaining task count.
- Clear completed tasks.
- Responsive layout and accessible labels.

## Requirements

- Node.js LTS (Node 18.13+ or 20.x recommended for Angular 17)
- npm
- Angular CLI 17 (optional globally; project scripts use the local CLI)

## Install and run

Open a terminal in this project folder and run:

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

You can also run:

```bash
npx ng serve
```

To create a production build:

```bash
npm run build
```

## Angular CLI structure

The application uses the standard Angular CLI layout:

```text
Angular-Integration-ToDo/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.css
│   └── app/
│       ├── app.module.ts
│       ├── app.component.ts
│       ├── app.component.html
│       ├── app.component.css
│       ├── item.ts
│       └── item/
│           ├── item.component.ts
│           ├── item.component.html
│           └── item.component.css
└── screenshots/
```

## Screenshots

The PNG files in `screenshots/` are **simulated visual mockups only**. They illustrate the intended appearance and example states. They are not screenshots of a running browser or proof of execution. For the course submission, run the app in your ECPI/VCASTLE environment and replace or supplement these mockups with genuine screenshots captured from your own running application.

Suggested actual capture sequence:
1. Starter app running.
2. Basic ToDo list with tasks displayed.
3. Styled ToDo list.
4. Completed app showing add, edit, complete, delete, and filter behavior.

## Important

This package is prepared as a clean replacement project. Before submitting, install dependencies, run the app in your assigned environment, test each feature, and capture genuine screenshots of the running application. Confirm that the assignment's Guided Practice instructions do not require additional Express/server integration or specific staged screenshots.
