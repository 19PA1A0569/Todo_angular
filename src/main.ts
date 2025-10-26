import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

import { PostDeleteComponent } from "./app/post-delete/post-delete.component";



bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
