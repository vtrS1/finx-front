import { Directive, Input, TemplateRef, ViewContainerRef } from "@angular/core";
import { AuthService } from "../../core/services/auth.service";

@Directive({
  selector: "[canAccess]",
  standalone: true,
})
export class CanAccessDirective {
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {}

  @Input() set canAccess(authorities: string[] | string) {
    const roles = Array.isArray(authorities) ? authorities : [authorities];
    console.log("CanAccess directive - checking roles:", roles);
    console.log(
      "CanAccess directive - user info:",
      this.authService.getRawUserInfo()
    );

    const hasPermission = this.authService.hasAnyAuthority(...roles);
    console.log("CanAccess directive - has permission:", hasPermission);

    if (hasPermission && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!hasPermission && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}
