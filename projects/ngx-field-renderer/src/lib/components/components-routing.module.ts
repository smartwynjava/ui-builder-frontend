import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
// import { LeftSidebarThemeComponent } from "./sidebar/left-sidebar-theme/left-sidebar-theme.component";

const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: "full" },
  // { path: "screen", component: LeftSidebarThemeComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ComponentsRoutingModule {}
