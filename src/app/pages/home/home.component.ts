import { Component, Input, ViewChild } from "@angular/core";
import { ButtonModule } from "primeng/button";
import { SideMenuItem } from "../../core/models/SideMenu";
import { SidebarComponent } from "../../shared/components/sidebar/sidebar.component";
import { TopbarComponent } from "../../shared/components/topbar/topbar.component";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [ButtonModule, SidebarComponent, TopbarComponent],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.scss",
})
export class HomeComponent {
  @Input() items: SideMenuItem[] = [];
  expandedItem: SideMenuItem | null = null;

  toggleItem(item: SideMenuItem) {
    this.expandedItem = this.expandedItem === item ? null : item;
  }

  isExpanded(item: SideMenuItem): boolean {
    return this.expandedItem === item;
  }
}
