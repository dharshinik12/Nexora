import { Directive, Input, TemplateRef, ViewContainerRef, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectUserRole } from '../../store/auth/auth.selectors';
import { RoleName } from '../models';

@Directive({
    selector: '[appHasRole]',
    standalone: true,
})
export class HasRoleDirective implements OnInit {
    @Input('appHasRole') roles: RoleName[] = [];
    private hasView = false;

    constructor(
        private templateRef: TemplateRef<any>,
        private viewContainer: ViewContainerRef,
        private store: Store
    ) { }

    ngOnInit(): void {
        this.store.select(selectUserRole).subscribe((role) => {
            const shouldShow = role ? this.roles.includes(role) : false;
            if (shouldShow && !this.hasView) {
                this.viewContainer.createEmbeddedView(this.templateRef);
                this.hasView = true;
            } else if (!shouldShow && this.hasView) {
                this.viewContainer.clear();
                this.hasView = false;
            }
        });
    }
}
