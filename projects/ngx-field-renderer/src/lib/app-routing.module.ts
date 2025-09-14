import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { ComponentsModule } from "./components/components.module";

const routes: Routes = [
  {
    path: "uibuilder",
    component:ComponentsModule,
    data: {
      from: 'afterLogin'
    },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
