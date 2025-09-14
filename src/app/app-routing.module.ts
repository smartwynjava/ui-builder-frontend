import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from './guard/auth.guard';
import { LandingGuard } from './guard/landing.guard';
import { LocationStrategy, HashLocationStrategy } from "@angular/common";

const routes: Routes = [
  // { path: "", redirectTo: "login", pathMatch: "full" },
  {
    path: "",
    loadChildren: () =>
      import("./landing/landing.module").then(m => m.LandingModule),
    data: {
      from: 'beforeLogin'
    },
    canActivate: [LandingGuard]
  },
  {
    path: "uibuilder",
    loadChildren: () =>
      import("./components/components.module").then(m => m.ComponentsModule),
    data: {
      from: 'afterLogin'
    },
    canActivate: [AuthGuard]
  },
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  providers: [{provide: LocationStrategy, useClass: HashLocationStrategy}],
  exports: [RouterModule]
})
export class AppRoutingModule {}
