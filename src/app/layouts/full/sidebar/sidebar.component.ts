import { Component, OnInit } from '@angular/core';
import { navItems } from './sidebar-data';
import { NavService } from '../../../services/nav.service';
import {NavItem} from "./nav-item/nav-item";

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent implements OnInit {
  navItems: NavItem[] = [];

  constructor(public navService: NavService) {}

  ngOnInit(): void {
    this.navItems = navItems();
  }
}
