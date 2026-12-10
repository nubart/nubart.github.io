{{header_open}}
    <div class="nb-wrap nb-site-header__bar">
        <a href="{{root}}bg/" class="nb-site-header__brand"{{current_home}}><img src="{{root}}assets/img/brand/nubart-horizontal-white.svg" width="408" height="72" alt="Nubart – начална страница"></a>
        <button type="button" class="nb-menu-toggle" aria-controls="nb-site-nav" aria-expanded="false" aria-label="Главно меню" hidden>
            <svg class="nb-icon" data-menu-icon aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#list"/></svg><svg class="nb-icon" data-close-icon hidden aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#x-lg"/></svg>
        </button>
        <nav id="nb-site-nav" class="nb-site-nav" aria-label="Основна навигация">
            <ul class="nb-site-nav__links" role="list">
                <li><a href="{{root}}bg/"{{current_guide}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#headphones"/></svg>Nubart GUIDE</a></li>
                <li><a href="{{root}}bg/faq.html">ЧЗВ</a></li>
                <li><a href="{{root}}bg/kontakt.html"{{current_contact}}>{{contact_label}}</a></li>
                <li><a rel="nofollow noopener" target="_blank" href="https://www.nub.art/customer/login"><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#person-circle"/></svg>Login</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#globe"/></svg><span class="nb-visually-hidden">Езици</span><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}">English</a></li>
                            <li><a href="{{root}}de/">Deutsch</a></li>
                            <li><a href="{{root}}fr/">Français</a></li>
                            <li><a href="{{root}}pt-br/">Português</a></li>
                            <li><a href="{{root}}nl/">Nederlands</a></li>
                            <li><a href="{{root}}it/">Italiano</a></li>
                            <li><a href="{{root}}pl/">Polski</a></li>
                            <li><a href="{{root}}es/">Español</a></li>
                            <li><a href="{{root}}he/">עִברִית</a></li>
                            <li><a href="{{root}}ja/">日本語</a></li>
                        </ul>
                    </details>
                </li>
{{mobile_items}}
            </ul>
        </nav>
    </div>
{{header_close}}
