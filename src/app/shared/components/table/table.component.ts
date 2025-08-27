import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { ButtonModule } from "primeng/button";
import { TableModule } from "primeng/table";
import { TooltipModule } from "primeng/tooltip";
import { InputSwitchModule } from "primeng/inputswitch";
import { FormsModule } from "@angular/forms";
import { AuthService } from "../../../core/services/auth.service";

export type ColumnType = "text" | "status" | "actions";

export interface ColumnAction {
  id?: string;
  icon: string;
  tooltip?: string;
  severity?:
    | "primary"
    | "secondary"
    | "success"
    | "info"
    | "warning"
    | "help"
    | "danger"
    | "contrast";
  onClick?: (row: any) => void;
  authority?: string | string[];
}

export interface ColumnDef {
  field: string;
  header: string;
  type?: ColumnType;
  width?: string;
  align?: "left" | "center" | "right";
  hidden?: boolean;
  actions?: ColumnAction[];
  interactive?: boolean;
  authority?: string | string[];
  onToggle?: (row: any, checked: boolean) => void;
}

@Component({
  selector: "app-table",
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    FormsModule,
    ButtonModule,
    TooltipModule,
    InputSwitchModule,
  ],
  templateUrl: "./table.component.html",
  styleUrl: "./table.component.scss",
})
export class TableComponent {
  @Input() data: any[] = [];
  @Input() columns: ColumnDef[] = [];
  @Input() showHeader = true;
  @Output() statusChange = new EventEmitter<{ checked: boolean; row: any }>();

  @Input() loading = false;
  @Input() tableMinWidth = "900px";

  @Input() scrollHeight = "flex";

  @Output() action = new EventEmitter<{ action: ColumnAction; row: any }>();
  @Output() rowClick = new EventEmitter<any>();

  constructor(private authService: AuthService) {}

  get visibleColumns(): ColumnDef[] {
    return (this.columns || []).filter((c) => !c.hidden);
  }

  hasStatusColumn(): boolean {
    return this.visibleColumns.some((col) => col.type === "status");
  }

  alignClass(align: ColumnDef["align"]) {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      default:
        return "text-left";
    }
  }

  isActive(row: any): boolean {
    const v = (row?.status ?? row?.Status ?? "").toString().toLowerCase();
    const isActiveResult =
      v === "ativo" || v === "active" || v === "true" || v === "1";

    return isActiveResult;
  }

  onActionClick(ev: MouseEvent, act: ColumnAction, row: any) {
    ev.stopPropagation();

    if (typeof act.onClick === "function") {
      act.onClick(row);
      return;
    }

    this.action.emit({ action: act, row });
  }

  onRow(row: any) {
    this.rowClick.emit(row);
  }

  handleStatusChange(checked: boolean, row: any, col: ColumnDef) {
    if (typeof col.onToggle === "function") {
      col.onToggle(row, checked);
    } else {
      this.statusChange.emit({ checked, row });
    }
  }

  hasPermission(authority?: string | string[]): boolean {
    if (!authority) {
      return true;
    }

    const roles = Array.isArray(authority) ? authority : [authority];
    return this.authService.hasAnyAuthority(...roles);
  }

  isStatusDisabled(col: ColumnDef): boolean {
    return !this.hasPermission(col.authority);
  }

  isActionDisabled(action: ColumnAction): boolean {
    return !this.hasPermission(action.authority);
  }
}
