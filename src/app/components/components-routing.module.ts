import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { DesignComponent } from "./design/design.component";
import { PreviewComponent } from './preview/preview.component';
import { LeftSidebarThemeComponent } from "./sidebar/left-sidebar-theme/left-sidebar-theme.component";

const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: 'full'},
  { path: "home", component: HomeComponent },
  { path: "preview", component: PreviewComponent },
  { path: "screen", component: LeftSidebarThemeComponent },
  { path: "design/:id", component: DesignComponent },
  { path: 'preview/:pageId/:deviceType/:projectId', component: PreviewComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ComponentsRoutingModule {}
