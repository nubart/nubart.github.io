{{header_open}}
    <div class="nb-wrap nb-site-header__bar">
        <a href="{{root}}pl/" class="nb-site-header__brand"{{current_home}}><img src="{{root}}assets/img/brand/nubart-horizontal-white.svg" width="408" height="72" alt="Nubart – strona główna"></a>
        <button type="button" class="nb-menu-toggle" aria-controls="nb-site-nav" aria-expanded="false" aria-label="Menu główne" hidden>
            <svg class="nb-icon" data-menu-icon aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#list"/></svg><svg class="nb-icon" data-close-icon hidden aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#x-lg"/></svg>
        </button>
        <nav id="nb-site-nav" class="nb-site-nav" aria-label="Nawigacja główna">
            <ul class="nb-site-nav__links" role="list">
                <li>
                    <details name="nb-site-navigation">
                        <summary>Produkty <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}pl/audioprzewodnik/"{{current_guide}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#headphones"/></svg><span><strong>Nubart GUIDE</strong><small>Samodzielne wycieczki audio oparte na kodach QR (PWA)</small></span></a></li>
                            <li><a href="{{root}}pl/tour-guide-system/"{{current_live}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#headset"/></svg><span><strong>Nubart LIVE</strong><small>System przewodników turystycznych z tłumaczeniem na żywo przez sztuczną inteligencję</small></span></a></li>
                            <li><a href="{{root}}pl/tlumaczenie-symultaniczne-ai/"{{current_translate}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#translate"/></svg><span><strong>Nubart TRANSLATE</strong><small>Tłumaczenie symultaniczne AI w czasie rzeczywistym podczas wydarzeń</small></span></a></li>
                        </ul>
                    </details>
                </li>
                <li><a href="{{root}}pl/blog/"{{current_blog}}>Blog</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary>Kontakt <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}pl/o-nas.html"{{current_about}}>O nas</a></li>
                            <li><a href="{{root}}pl/kontakt.html"{{current_contact}}>{{contact_label}}</a></li>
                        </ul>
                    </details>
                </li>
                <li><a rel="nofollow noopener" target="_blank" href="https://www.nub.art/customer/login"><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#person-circle"/></svg>Login</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#globe"/></svg><span class="nb-visually-hidden">Języki</span><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}">English</a></li>
                            <li><a href="{{root}}es/">Español</a></li>
                            <li><a href="{{root}}de/">Deutsch</a></li>
                            <li><a href="{{root}}fr/">Français</a></li>
                            <li><a href="{{root}}pt-br/">Português</a></li>
                            <li><a href="{{root}}nl/">Nederlands</a></li>
                            <li><a href="{{root}}it/">Italiano</a></li>
                            <li><a href="{{root}}bg/">български</a></li>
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
