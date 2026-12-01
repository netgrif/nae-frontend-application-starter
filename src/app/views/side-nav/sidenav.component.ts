import {AfterViewInit, Component} from '@angular/core';
import {NAE_VIEW_ID_SEGMENT, UserService, ViewIdService} from '@netgrif/components-core';

@Component({
    selector: 'app-sidenav',
    templateUrl: './sidenav.component.html',
    styleUrls: ['./sidenav.component.scss'],
    providers: [
        {
            provide: NAE_VIEW_ID_SEGMENT,
            useValue: 'side-nav'
        },
        ViewIdService,
    ]
})
export class SidenavComponent implements AfterViewInit {

    fixed: boolean;
    shouldShowHiddenMenu: boolean;

    constructor(private _userService: UserService) {
        this.fixed = true;
        this.shouldShowHiddenMenu = false;
    }

    ngAfterViewInit(): any {
        this.shouldShowHiddenMenu = this._userService.hasAuthority('ADMIN');
    }

    openStatusChanged($event) {
        console.log('Drawer status:');
        console.log($event);
    }
}
