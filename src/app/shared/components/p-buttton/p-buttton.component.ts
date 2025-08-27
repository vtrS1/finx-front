import { Component, EventEmitter, Input, Output } from "@angular/core";
import { ButtonModule } from "primeng/button";

@Component({
  selector: "app-p-buttton",
  standalone: true,
  imports: [ButtonModule],
  templateUrl: "./p-buttton.component.html",
  styleUrl: "./p-buttton.component.scss",
})
export class PButttonComponent {
  @Input() label?: string;
  @Input() icon?: string;
  @Input() iconPos: "left" | "right" = "left";
  @Input() size: "small" | "medium" | "large" = "medium";
  @Input() variant?: "raised" | "outlined" | "text" | "rounded" | "plain";
  @Input() styleClass: string = "";
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;

  @Output() click = new EventEmitter<MouseEvent>();

  get heightClass(): string {
    switch (this.size) {
      case "small":
        return "h-[36px]";
      case "large":
        return "h-[52px]";
      default:
        return "h-[44px]";
    }
  }

  get variantClass(): string {
    return this.variant ? `p-button-${this.variant}` : "";
  }

  get computedClass(): string {
    const underlineClass = this.variant === "outlined" ? "underline" : "";
    return `p-button ${this.variantClass} ${this.styleClass} ${this.heightClass} ${underlineClass} px-4 text-sm flex items-center justify-center gap-2`.trim();
  }

  handleClick(event: MouseEvent) {
    if (!this.disabled && !this.loading) {
      this.click.emit(event);
    }
  }
}
