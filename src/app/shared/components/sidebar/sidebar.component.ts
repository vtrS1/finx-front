import { Component } from "@angular/core";
import { SideMenuItem } from "../../../core/models/SideMenu";
import { SideMenuService } from "../../../core/services/sidemenu.service";
import { CommonModule } from "@angular/common";
import { ButtonModule } from "primeng/button";
import { BehaviorSubject } from "rxjs";
import { SidebarService } from "../../../core/services/sidebar.service";
import { NavigationEnd, Router, RouterModule } from "@angular/router";
import { CanAccessDirective } from "../../directives/can-access.directive";

@Component({
  selector: "app-sidebar",
  standalone: true,
  imports: [CommonModule, ButtonModule, RouterModule, CanAccessDirective],
  templateUrl: "./sidebar.component.html",
  styleUrl: "./sidebar.component.scss",
})
export class SidebarComponent {
  menuItems: SideMenuItem[] = [];
  expandedItems = new Set<SideMenuItem>();
  selectedItem: SideMenuItem | null = null; // Para guardar o item selecionado

  constructor(
    private menuService: SideMenuService,
    public sidebarService: SidebarService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.menuItems = this.menuService.getMenu();
    this.expandParentOfActiveRoute();

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.restoreSidebarState();
        this.expandParentOfActiveRoute();
      }
    });
  }

  private expandParentOfActiveRoute() {
    const currentRoute = this.router.url;
    const activeItem = this.findItemByRoute(currentRoute, this.menuItems);
    if (activeItem) {
      this.ensureParentIsExpanded(activeItem);
    }
  }

  private findItemByRoute(
    route: string,
    items: SideMenuItem[]
  ): SideMenuItem | null {
    for (const item of items) {
      if (item.route === route) {
        return item;
      }
      if (item.children) {
        const foundInChildren = this.findItemByRoute(route, item.children);
        if (foundInChildren) {
          return foundInChildren;
        }
      }
    }
    return null;
  }

  toggleItem(item: SideMenuItem) {
    if (!this.selectedItem || this.selectedItem !== item) {
      this.expandedItems.has(item)
        ? this.expandedItems.delete(item)
        : this.expandedItems.add(item);
    }
  }

  isExpanded(item: SideMenuItem): boolean {
    return this.expandedItems.has(item);
  }

  selectItem(item: SideMenuItem) {
    this.selectedItem = item;

    if (item.route && !item.children) {
      this.ensureParentIsExpanded(item);
    } else {
      this.toggleItem(item);
    }
  }

  private ensureParentIsExpanded(childItem: SideMenuItem) {
    const parent = this.findParentItem(childItem, this.menuItems);
    if (parent) {
      this.expandedItems.add(parent);
      this.ensureParentIsExpanded(parent);
    }
  }

  private findParentItem(
    childItem: SideMenuItem,
    items: SideMenuItem[]
  ): SideMenuItem | null {
    for (const item of items) {
      if (item.children) {
        if (item.children.includes(childItem)) {
          return item;
        }
        const foundInDeeper = this.findParentItem(childItem, item.children);
        if (foundInDeeper) {
          return foundInDeeper;
        }
      }
    }
    return null;
  }

  closeCallback() {
    this.sidebarService.hide();
  }

  saveSidebarState() {
    const expandedItemsState = Array.from(this.expandedItems);
    this.sidebarService.setExpandedItems(expandedItemsState);
  }

  restoreSidebarState() {
    const savedExpandedItems = this.sidebarService.getExpandedItems();
    if (savedExpandedItems) {
      this.expandedItems = new Set<SideMenuItem>(savedExpandedItems);
    }
  }

  ngOnDestroy() {
    this.saveSidebarState();
  }
}
