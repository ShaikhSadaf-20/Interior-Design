import { Routes } from '@angular/router';
import { GuestlayoutComponent } from './layout/guestlayout/guestlayout.component';
import { HomeComponent } from './home/home.component';
import { ExploreComponent } from './guest/explore/explore.component';
import { FeedbackComponent } from './guest/feedback/feedback.component';
import { LoginComponent } from './guest/login/login.component';
import { StyleComponent } from './guest/style/style.component';
import { UserlayoutComponent } from './layout/userlayout/userlayout.component';
import { AdminComponent } from './user/admin/admin.component';
import { BrowsedesignComponent } from './user/browsedesign/browsedesign.component';
import { LogoutComponent } from './admin/logout/logout.component';
import { MyprofileComponent } from './user/myprofile/myprofile.component';
import { uhomeComponent } from './user/uhome/uhome.component';
import { SearchComponent } from './user/search/search.component';
import { AdminlayoutComponent } from './layout/adminlayout/adminlayout.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { AdminprofileComponent } from './admin/adminprofile/adminprofile.component';
import { ManageinterordesignComponent } from './admin/manageinteriordesign/manageinterordesign.component';
import { ManageuserComponent } from './admin/manageuser/manageuser.component';
import { ContactusComponent } from './user/contactus/contactus.component';
import { AdminFeedbackComponent } from './admin/adminfeedback/adminfeedback.component';

export const routes: Routes = [
  {
    path: "",
    component: GuestlayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'explore', component: ExploreComponent },
      { path: 'feedback', component: FeedbackComponent },
      { path: 'login', component: LoginComponent },
      { path: 'style', component: StyleComponent },

    ]
  },
  {
    path: "user",
    component: UserlayoutComponent,
    children: [
      { path: '', component: uhomeComponent },
      { path: 'admin', component: AdminComponent },
      { path: 'browsedesign', component: BrowsedesignComponent },
      { path: 'logout', component: LogoutComponent },
      { path: 'myprofile', component: MyprofileComponent },
      { path: 'feedback', component: FeedbackComponent },
      { path: 'search', component: SearchComponent },
      { path: 'contactus', component: ContactusComponent },
    ]


  },

  {
    path: "admin",
    component: AdminlayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      { path: 'dashboard', component: DashboardComponent },

      { path: 'adminprofile', component: AdminprofileComponent },

      { path: 'adminfeedback',component:AdminFeedbackComponent},
      { path: 'logout', component: LogoutComponent },

      { path: 'manageinteriordesing', component: ManageinterordesignComponent },

      { path: 'manageuser', component: ManageuserComponent },
    ]
  }

];

