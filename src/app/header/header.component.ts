import { Component, OnInit, AfterViewInit } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, AfterViewInit {

  imgBase = environment.imageBaseUrl;
  baseUrl = 'https://rgicdn.s3.ap-south-1.amazonaws.com/ghrpsn';

  /* ---------------- INIT ---------------- */
  ngOnInit(): void {
    this.handleAccordionBehavior();

    // HOVER DROPDOWN FOR DESKTOP
    // const navItems = document.querySelectorAll('.dropdown');

    // navItems.forEach((item) => {
    //   item.addEventListener('mouseenter', () => {
    //     if (window.innerWidth > 992) {
    //       item.classList.add('show');
    //       const menu = item.querySelector('.dropdown-menu');
    //       menu?.classList.add('show');
    //     }
    //   });

    //   item.addEventListener('mouseleave', () => {
    //     if (window.innerWidth > 992) {
    //       item.classList.remove('show');
    //       const menu = item.querySelector('.dropdown-menu');
    //       menu?.classList.remove('show');
    //     }
    //   });
    // });
  }

  /* ---------------- MOBILE ACCORDION ---------------- */
  handleAccordionBehavior() {
    if (window.innerWidth < 992) {

      document.querySelectorAll('.navbar .dropdown').forEach((dropdown) => {
        dropdown.addEventListener('hidden.bs.dropdown', () => {
          (dropdown as HTMLElement).querySelectorAll('.submenu').forEach((submenu: Element) => {
            (submenu as HTMLElement).style.display = 'none';
          });
        });
      });

      document.querySelectorAll('.dropdown-menu a').forEach((element) => {
        element.addEventListener('click', (e: Event) => {
          const nextEl = (element as HTMLElement).nextElementSibling as HTMLElement;

          if (nextEl && nextEl.classList.contains('submenu')) {
            e.preventDefault();
            e.stopPropagation();
            nextEl.style.display = nextEl.style.display === 'block' ? 'none' : 'block';
          }
        });
      });

      document.querySelectorAll('.submenu').forEach((submenu) => {
        submenu.addEventListener('click', (e: Event) => {
          e.stopPropagation();
        });
      });
    }
  }

  /* ---------------- MOBILE DROPDOWN CLICK ---------------- */
  ngAfterViewInit(): void {
    const dropdownToggles = document.querySelectorAll('[data-toggle-mobile]');

    dropdownToggles.forEach((toggle) => {
      toggle.addEventListener('click', (e) => {
        if (window.innerWidth < 992) {
          e.preventDefault();

          const currentMenu = toggle.nextElementSibling;

          // Close others
          document.querySelectorAll('.dropdown-menu.show').forEach((menu) => {
            if (menu !== currentMenu) {
              menu.classList.remove('show');
            }
          });

          // Toggle current
          if (currentMenu && currentMenu.classList.contains('dropdown-menu')) {
            currentMenu.classList.toggle('show');
          }
        }
      });
    });

    // Outside click close
    document.addEventListener('click', (e) => {
      if (window.innerWidth < 992) {
        const target = e.target as Element;
        if (!target.closest('.dropdown')) {
          document.querySelectorAll('.dropdown-menu.show').forEach((menu) => {
            menu.classList.remove('show');
          });
        }
      }
    });
  }

}
