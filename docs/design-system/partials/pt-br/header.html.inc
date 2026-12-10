{{header_open}}
    <div class="nb-wrap nb-site-header__bar">
        <a href="{{root}}pt-br/" class="nb-site-header__brand"{{current_home}}><img src="{{root}}assets/img/brand/nubart-horizontal-white.svg" width="408" height="72" alt="Nubart – início"></a>
        <button type="button" class="nb-menu-toggle" aria-controls="nb-site-nav" aria-expanded="false" aria-label="Menu principal" hidden>
            <svg class="nb-icon" data-menu-icon aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#list"/></svg><svg class="nb-icon" data-close-icon hidden aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#x-lg"/></svg>
        </button>
        <nav id="nb-site-nav" class="nb-site-nav" aria-label="Navegação principal">
            <ul class="nb-site-nav__links" role="list">
                <li>
                    <details name="nb-site-navigation">
                        <summary>Produtos <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}pt-br/audioguia/"{{current_guide}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#headphones"/></svg><span><strong>Nubart GUIDE</strong><small>Audioguia QR autoguiado (PWA)</small></span></a></li>
                            <li><a href="{{root}}pt-br/audioguia/veiculos-turisticos.html"{{current_motion}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#bus-front-fill"/></svg><span><strong>Nubart MOTION</strong><small>Sistema de comentários para veículos turísticos</small></span></a></li>
                            <li><a href="{{root}}pt-br/traducao-simultanea-ia/"{{current_translate}}><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#translate"/></svg><span><strong>Nubart TRANSLATE</strong><small>Tradução simultânea por IA para eventos</small></span></a></li>
                        </ul>
                    </details>
                </li>
                <li><a href="{{root}}pt-br/blog/"{{current_blog}}>Blog</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary>Contato <svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}pt-br/sobre-nos.html"{{current_about}}>Sobre nós</a></li>
                            <li><a href="{{root}}pt-br/contato.html"{{current_contact}}>{{contact_label}}</a></li>
                        </ul>
                    </details>
                </li>
                <li><a rel="nofollow noopener" target="_blank" href="https://www.nub.art/customer/login"><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#person-circle"/></svg>Login</a></li>
                <li>
                    <details name="nb-site-navigation">
                        <summary><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#globe"/></svg><span class="nb-visually-hidden">Idiomas</span><svg class="nb-icon" aria-hidden="true" focusable="false"><use href="{{root}}assets/img/icons/nubart-icons.svg#chevron-down"/></svg></summary>
                        <ul class="nb-site-nav__panel" role="list">
                            <li><a href="{{root}}">English</a></li>
                            <li><a href="{{root}}es/">Español</a></li>
                            <li><a href="{{root}}de/">Deutsch</a></li>
                            <li><a href="{{root}}fr/">Français</a></li>
                            <li><a href="{{root}}nl/">Nederlands</a></li>
                            <li><a href="{{root}}it/">Italiano</a></li>
                            <li><a href="{{root}}pl/">Polski</a></li>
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
