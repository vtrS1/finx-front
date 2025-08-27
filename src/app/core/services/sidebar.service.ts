import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { SideMenuItem } from "../models/SideMenu";

@Injectable({ providedIn: "root" })
export class SidebarService {
  private visibleSubject = new BehaviorSubject<boolean>(true);
  private expandedItems: Set<SideMenuItem> = new Set<SideMenuItem>();
  visible$ = this.visibleSubject.asObservable();

  show() {
    this.visibleSubject.next(true);
  }

  hide() {
    this.visibleSubject.next(false);
  }

  toggle() {
    this.visibleSubject.next(!this.visibleSubject.value);
  }

  isVisible(): boolean {
    return this.visibleSubject.value;
  }

  setExpandedItems(items: SideMenuItem[]) {
    this.expandedItems = new Set<SideMenuItem>(items);
  }

  getExpandedItems(): SideMenuItem[] {
    return Array.from(this.expandedItems);
  }
}
